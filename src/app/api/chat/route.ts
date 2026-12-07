import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import {
  buildChatContext,
  getFallbackAnswer,
  isProjectEnquiry,
  type ChatContext,
  type ChatTurn,
  type KnowledgeSource,
} from "@/lib/chatbot/knowledge";
import { companyProfile } from "@/data/companyProfile";
import { INDIA_OFFICE, USA_OFFICE } from "@/data/offices";

export const runtime = "nodejs";

type IncomingMessage = {
  role: "user" | "assistant";
  content: string;
};

type ChatApiResponse = {
  reply: string;
  sources: KnowledgeSource[];
  mode: "ai" | "fallback";
  knowledgeVersion?: string;
};

const MODEL_CANDIDATES = [
  "gemini-3.5-flash-lite",
  "gemini-2.5-flash",
] as const;

const MAX_HISTORY_MESSAGES = 16;
const MAX_MESSAGE_CHARS = 1500;
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 20;

const ipBuckets = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const bucket = ipBuckets.get(ip);

  if (!bucket || now > bucket.resetAt) {
    ipBuckets.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  if (bucket.count >= RATE_LIMIT_MAX_REQUESTS) {
    return true;
  }

  bucket.count += 1;
  return false;
}

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return req.headers.get("x-real-ip") || "unknown";
}

function normalizeAlternatingContents(messages: IncomingMessage[]) {
  const contents: Array<{ role: "user" | "model"; parts: Array<{ text: string }> }> = [];

  for (const m of messages) {
    const mappedRole: "user" | "model" = m.role === "assistant" ? "model" : "user";
    const last = contents[contents.length - 1];

    // Skip leading model messages if any
    if (contents.length === 0 && mappedRole === "model") continue;

    // Collapse consecutive same-role messages so Gemini always receives alternating turns
    if (last && last.role === mappedRole) {
      last.parts[0].text = `${last.parts[0].text}\n\n${m.content}`;
    } else {
      contents.push({
        role: mappedRole,
        parts: [{ text: m.content }],
      });
    }
  }

  return contents;
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * The model sometimes names an item, describes it, then appends a redundant
 * "available at [Same Name](url)" clause. Move the link onto the first mention
 * and drop the trailing clause so answers stay clean and non-repetitive.
 */
function dedupeTrailingLinks(text: string): string {
  const linkPattern = /\[([^\]]+)\]\(([^)\s]+)\)/g;

  return text
    .split("\n")
    .map((rawLine) => {
      let result = rawLine.trimEnd();
      if (!result.includes("](")) return result;

      // Pattern A: "**Project** — [Project](url) is …" → "**[Project](url)** is …"
      const leading = result.match(
        /^(\s*(?:\d+[.)]\s*|[-*•]\s*)?)\*\*([^*]+)\*\*\s*[—–:-]\s*\[([^\]]+)\]\(([^)\s]+)\)/i
      );
      if (leading) {
        const itemName = leading[2].replace(/[*_`]/g, "").trim();
        const linkLabel = leading[3].replace(/[*_`]/g, "").trim();
        const sameName =
          itemName.toLowerCase() === linkLabel.toLowerCase() ||
          linkLabel.startsWith("/");
        if (sameName) {
          result =
            `${leading[1]}**[${itemName}](${leading[4]})**` +
            result.slice(leading[0].length);
        }
      }

      // Pattern B: a trailing link that repeats the item name already in the
      // line ("… available at [Name](url)."). Move the link to the first
      // mention and drop the redundant clause.
      const links = [...result.matchAll(linkPattern)];
      for (let i = links.length - 1; i >= 0; i -= 1) {
        const link = links[i];
        const current = link.index ?? -1;
        if (current === -1) continue;

        const after = result.slice(current + link[0].length);
        if (!/^[.\s]*$/.test(after)) continue;

        const before = result.slice(0, current);
        const linkLabel = link[1].replace(/[*_`]/g, "").trim();
        const isPathLabel = linkLabel.startsWith("/");

        const bold = before.match(/\*\*([^*]+)\*\*/);
        const boldName = bold?.[1]?.replace(/[*_`]/g, "").trim() ?? null;

        const displayLabel = isPathLabel ? boldName : linkLabel;
        if (!displayLabel) continue;

        const escaped = escapeRegExp(displayLabel);
        const boldMatch =
          bold && boldName?.toLowerCase() === displayLabel.toLowerCase() ? bold : null;
        const plainMatch = before.match(
          new RegExp(`(^|[\\s—:-])${escaped}(?=[\\s—:.,]|$)`, "i")
        );
        if (!boldMatch && !plainMatch) continue;

        const trimmedBefore = before.replace(
          /[\s,;:-]*(?:(?:available|featured|detailed|described|listed|found|learn more|see|visit|read more|explore)\s+)?(?:(?:at|on|via|from|through|in)\s+)?$/i,
          ""
        );
        const suffix = after.replace(/^[.\s]*/, "");

        if (boldMatch && boldMatch.index !== undefined) {
          const start = boldMatch.index;
          const end = start + boldMatch[0].length;
          result =
            trimmedBefore.slice(0, start) +
            `**[${displayLabel}](${link[2]})**` +
            trimmedBefore.slice(end) +
            suffix;
        } else if (plainMatch && plainMatch.index !== undefined) {
          const start = plainMatch.index + (plainMatch[1]?.length ?? 0);
          const end = start + displayLabel.length;
          result =
            trimmedBefore.slice(0, start) +
            `[${displayLabel}](${link[2]})` +
            trimmedBefore.slice(end) +
            suffix;
        }
      }

      const trimmed = result.trimEnd();
      if (trimmed && !/[.!?:)]$/.test(trimmed)) return `${trimmed}.`;
      return trimmed;
    })
    .join("\n");
}

function sanitizeReply(text: string): string {
  const cleaned = text
    .replace(/\r\n?/g, "\n")
    .replace(/```[a-zA-Z]*\n?/g, "")
    .replace(/<\/?[a-zA-Z][^>]*>/g, "")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

  return dedupeTrailingLinks(cleaned);
}

function isPricingQuestion(query: string): boolean {
  return /\b(price|pricing|cost|costs|budget|quote|quotation|estimate|how much|charges|fees|rate|rates)\b/i.test(
    query
  );
}

function getPricingFallback(context: ChatContext): string {
  const service = context.docs.find((doc) => doc.type === "service");
  const subject = service ? `[${service.title}](${service.url})` : "your project";
  return `The website doesn't list a fixed price for ${subject}. The estimate depends on scope, features, platforms, integrations, content, timeline, and ongoing support. Share your requirements on the [Contact page](/contact) to request a tailored estimate.`;
}

function getGroundedFallback(context: ChatContext): string {
  return isPricingQuestion(context.query)
    ? getPricingFallback(context)
    : getFallbackAnswer(context);
}

function addProjectContactDetails(reply: string, context: ChatContext): string {
  if (!isProjectEnquiry(context.query)) return reply;

  const details: string[] = [];
  if (!reply.includes(companyProfile.email)) {
    details.push(
      `email [${companyProfile.email}](mailto:${companyProfile.email})`
    );
  }
  if (
    !reply.includes(INDIA_OFFICE.phoneDisplay) &&
    !reply.includes(USA_OFFICE.phoneDisplay)
  ) {
    details.push(
      `call India ${INDIA_OFFICE.phoneDisplay} or the USA ${USA_OFFICE.phoneDisplay}`
    );
  }
  if (!/\]\(\/contact(?:[?#][^)]*)?\)/i.test(reply)) {
    details.push("visit [Contact Us](/contact)");
  }

  if (details.length === 0) return reply;
  return `${reply}\n\nFor a project discussion, ${details.join(", or ")}.`;
}

function ensureServicePageLink(reply: string, context: ChatContext): string {
  if (
    context.intent !== "services" ||
    /\]\(\/services(?:\/[^)]*)?\)/i.test(reply)
  ) {
    return reply;
  }

  return `${reply}\n\nExplore Panacea's [service pages](/services).`;
}

function fallbackResponse(
  context: ChatContext,
  extra: Record<string, unknown> = {}
): NextResponse<ChatApiResponse & Record<string, unknown>> {
  return NextResponse.json({
    reply: ensureServicePageLink(
      addProjectContactDetails(getGroundedFallback(context), context),
      context
    ),
    sources: context.sources,
    mode: "fallback",
    knowledgeVersion: context.knowledgeVersion,
    ...extra,
  });
}

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req);
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many messages right now. Please wait a moment and try again." },
        { status: 429 }
      );
    }

    const body = (await req.json().catch(() => null)) as {
      messages?: unknown;
    } | null;

    if (!body || !Array.isArray(body.messages) || body.messages.length === 0) {
      return NextResponse.json(
        { error: "Please enter a message before sending." },
        { status: 400 }
      );
    }

    const sanitized: IncomingMessage[] = body.messages
      .filter(
        (m): m is IncomingMessage =>
          Boolean(m) &&
          typeof m === "object" &&
          "role" in m &&
          (m.role === "user" || m.role === "assistant") &&
          "content" in m &&
          typeof m.content === "string" &&
          m.content.trim().length > 0
      )
      .slice(-MAX_HISTORY_MESSAGES)
      .map((m) => ({
        role: m.role,
        content: m.content.trim().slice(0, MAX_MESSAGE_CHARS),
      }));

    const contents = normalizeAlternatingContents(sanitized);

    if (contents.length === 0 || contents[contents.length - 1]?.role !== "user") {
      return NextResponse.json(
        { error: "Invalid message format. Please try sending your question again." },
        { status: 400 }
      );
    }

    // Build the company-specific context from the website's own data modules.
    // The same modules power the rendered pages, so content edits stay in sync.
    const chatContext = await buildChatContext(sanitized as ChatTurn[]);

    if (process.env.NODE_ENV !== "production") {
      console.log(
        `[api/chat] intent=${chatContext.intent} version=${chatContext.knowledgeVersion} rag=${chatContext.rag.matches.length} docs=${chatContext.docs
          .map((doc) => doc.id)
          .join(",")}`
      );
    }

    const apiKey = process.env.GEMINI_API_KEY?.trim();

    // Without an API key we can still answer accurately from the retrieved
    // website content instead of failing the conversation.
    if (!apiKey) {
      return fallbackResponse(chatContext);
    }

    const ai = new GoogleGenAI({ apiKey });

    let lastError: unknown = null;

    for (const model of MODEL_CANDIDATES) {
      try {
        const response = await ai.models.generateContent({
          model,
          contents,
          config: {
            systemInstruction: chatContext.systemInstruction,
            temperature: 0.5,
            maxOutputTokens: 900,
            abortSignal: AbortSignal.timeout(20_000),
          },
        });

        const reply = response.text ? sanitizeReply(response.text) : undefined;
        if (reply) {
          if (
            isPricingQuestion(chatContext.query) &&
            (!/\b(scope|feature|platform|integration|timeline|estimate|budget|requirement|support)\b/i.test(
              reply
            ) ||
              /(?:\$|€|£|₹)\s*\d/.test(reply))
          ) {
            return fallbackResponse(chatContext);
          }

          return NextResponse.json({
            reply: ensureServicePageLink(
              addProjectContactDetails(reply, chatContext),
              chatContext
            ),
            sources: chatContext.sources,
            mode: "ai",
            knowledgeVersion: chatContext.knowledgeVersion,
          });
        }
      } catch (err) {
        lastError = err;
        const msg = err instanceof Error ? err.message : String(err);
        console.error(`[api/chat] Model "${model}" failed:`, msg);

        // If the API key itself is invalid, stop immediately instead of retrying other models
        if (/API_KEY_INVALID|API key not valid|PERMISSION_DENIED/i.test(msg)) {
          break;
        }
      }
    }

    // The AI service is unavailable, but retrieval still has verified website
    // content. Return a grounded answer rather than a generic error.
    const rawMsg = lastError instanceof Error ? lastError.message : String(lastError ?? "");
    console.error("[api/chat] Falling back to retrieval-only answer:", rawMsg.slice(0, 220));
    return fallbackResponse(chatContext);
  } catch (err) {
    console.error("[api/chat] Unexpected error:", err);
    return NextResponse.json(
      {
        error:
          "Something went wrong while connecting to Panacea AI Assistant. Please try again or reach out via our Contact page.",
      },
      { status: 500 }
    );
  }
}
