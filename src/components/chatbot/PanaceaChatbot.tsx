"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bot,
  MessageCircle,
  RotateCcw,
  Send,
  Sparkles,
  X,
  AlertCircle,
  ArrowUpRight,
} from "lucide-react";
import ChatMarkdown from "./ChatMarkdown";
import CustomerEnquiryForm, {
  type EnquiryCaptureContext,
  type EnquiryContactDetails,
} from "./CustomerEnquiryForm";

type ChatSource = {
  title: string;
  url: string;
  type: string;
};

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  sources?: ChatSource[];
};

function getProjectRequirements(messages: ChatMessage[]): string {
  const projectSignal =
    /\b(i|we)\s+(?:need|want|am looking for|are looking for|plan to|would like|am building|are building|am interested in|are interested in|need help with)\b|\b(?:interested in|looking into|looking for)\b|\b(?:my|our) project\b|\b(?:it'?s|this is)\s+for\b|\b(?:can|could|would)\s+(?:you|panacea|your team)\s+(?:please\s+)?(?:build|create|develop|design|make|launch)\b|^(?:please\s+)?(?:build|create|develop|design|make|launch)\b/i;
  const projectTopic =
    /\b(website|web app|web|site|mobile app|mobile|app|application|software|system|platform|portal|booking|appointment|clinic|business|customer|order|workflow|product|seo|marketing|digital marketing|social|cloud|ai|ml|salesforce|design|automation|search|development|crm|erp|integration|consulting|branding|ads|devops|api)\b/i;
  const userMessages = messages.filter((message) => message.role === "user");
  const startIndex = userMessages.findIndex(
    (message) => projectSignal.test(message.content) && projectTopic.test(message.content)
  );
  if (startIndex < 0) return "";

  return userMessages
    .slice(startIndex)
    .map((message) => message.content.trim())
    .filter(
      (content) =>
        !CONTACT_REQUEST_PATTERN.test(content) && !AFFIRMATIVE_PATTERN.test(content)
    )
    .join("\n")
    .slice(0, 4_000);
}

function getRelevantServiceSource(
  messages: ChatMessage[],
  projectRequirements: string
): ChatSource | undefined {
  const serviceCandidates = [...messages]
    .reverse()
    .flatMap((message) =>
      (message.sources ?? [])
        .filter((source) => source.type === "service")
        .map((source) => ({ source, content: message.content }))
    );
  const requirements = projectRequirements.toLowerCase();
  const genericServiceTerms = new Set([
    "consulting",
    "development",
    "it",
    "panacea",
    "service",
    "services",
    "software",
    "solutions",
  ]);
  const rankedCandidates = serviceCandidates
    .map(({ source, content }, order) => {
      const positions = source.title
        .toLowerCase()
        .split(/[^a-z0-9]+/)
        .filter((term) => term && !genericServiceTerms.has(term))
        .map((term) => requirements.search(new RegExp(`\\b${term}\\b`)))
        .filter((position) => position >= 0);

      return {
        source,
        content,
        order,
        requirementPosition: positions.length ? Math.min(...positions) : Infinity,
      };
    })
    .filter((candidate) => Number.isFinite(candidate.requirementPosition))
    .sort(
      (left, right) =>
        left.requirementPosition - right.requirementPosition || left.order - right.order
    );

  return (
    rankedCandidates[0]?.source ??
    serviceCandidates.find(({ source, content }) =>
      content.toLowerCase().includes(source.title.toLowerCase())
    )?.source ??
    serviceCandidates[0]?.source
  );
}

function getEnquiryCaptureContext(messages: ChatMessage[]): EnquiryCaptureContext {
  const userMessages = messages
    .filter((message) => message.role === "user")
    .map((message) => message.content.trim())
    .filter(Boolean);
  const projectRequirements =
    getProjectRequirements(messages) ||
    userMessages.slice(-6).join("\n").slice(0, 4_000) ||
    "Service requirements to be discussed with the customer.";
  const serviceSource = getRelevantServiceSource(messages, projectRequirements);
  const conversationSummary = messages
    .filter((message) => message.id !== "welcome")
    .slice(-12)
    .map((message) => `${message.role === "user" ? "Customer" : "Panacea"}: ${message.content}`)
    .join("\n")
    .slice(0, 8_000);

  return {
    serviceName: serviceSource?.title ?? "General service enquiry",
    projectRequirements,
    conversationSummary:
      conversationSummary || "The customer requested a follow-up through the Panacea chatbot.",
  };
}

function getEnquiryPrefill(messages: ChatMessage[]): EnquiryContactDetails {
  const userMessages = messages.filter((message) => message.role === "user");
  let customerName = "";
  let phoneNumber = "";
  let email = "";

  for (const message of userMessages) {
    const explicitName = message.content.match(
      /\b(?:my name is|i am|i'm)\s+([a-z][a-z .'-]{1,80})/i
    );
    if (explicitName && !customerName) customerName = explicitName[1].trim();

    const emailMatch = message.content.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);
    if (emailMatch) email = emailMatch[0];
  }

  for (let index = 0; index < messages.length; index += 1) {
    const message = messages[index];
    if (message.role !== "user" || customerName) continue;
    const previousAssistant = messages
      .slice(0, index)
      .reverse()
      .find((entry) => entry.role === "assistant");
    if (!previousAssistant || !/\bname\b/i.test(previousAssistant.content)) continue;
    if (message.content.length <= 120 && !message.content.includes("@")) {
      customerName = message.content.trim();
    }
  }

  for (const message of [...userMessages].reverse()) {
    const candidates = message.content.match(/\+?\d[\d\s().-]{5,}\d/g) ?? [];
    const candidate = candidates.find((value) => {
      const count = value.replace(/\D/g, "").length;
      return count >= 7 && count <= 15;
    });
    if (candidate) {
      phoneNumber = candidate.trim();
      break;
    }
  }

  return { customerName, phoneNumber, email };
}

const CONTACT_REQUEST_PATTERN =
  /\b(request|requesting|get|need|want)\s+(?:a\s+)?(?:quote|quotation|estimate)\b|\b(?:contact|call|email)\s+me\b|\b(?:talk|speak|discuss)\s+(?:to|with)\s+(?:the\s+)?(?:team|specialist|someone)\b|\bconnect me\b|\bhave (?:the|your) team (?:contact|call|reach out)\b|\b(?:hire|engage)\s+(?:panacea|you|your team)\b|\b(?:start|begin) (?:the )?project\b|\blet'?s get started\b/i;
const AFFIRMATIVE_PATTERN =
  /^(?:yes|yeah|yep|sure|please|yes please|that sounds good|sounds good|go ahead|do it|okay|ok)[.! ]*$/i;
const ASSISTANT_CONTACT_OFFER =
  /\b(?:would you like|shall we|do you want|should we|can we)\b.{0,90}\b(?:contact|call|email|reach out|follow up|team)\b|\b(?:team|specialist|someone)\b.{0,40}\b(?:contact|call|reach out|follow up)\b/i;

function shouldOpenEnquiryForm(userText: string, history: ChatMessage[]): boolean {
  const conversation = [
    ...history,
    { id: "pending-user-message", role: "user" as const, content: userText },
  ];
  const hasServiceInterest =
    Boolean(getProjectRequirements(conversation)) ||
    history.some((message) =>
      message.sources?.some((source) => source.type === "service")
    );
  if (!hasServiceInterest) return false;

  const explicitlyRequestsContact = CONTACT_REQUEST_PATTERN.test(userText);
  const agreesToContact =
    AFFIRMATIVE_PATTERN.test(userText) &&
    [...history]
      .reverse()
      .find((message) => message.role === "assistant")?.content
      .match(ASSISTANT_CONTACT_OFFER);
  const directlyRequestsAProject =
    Boolean(
      getProjectRequirements([
        { id: "pending-user-message", role: "user", content: userText },
      ])
    );
  return explicitlyRequestsContact || Boolean(agreesToContact) || directlyRequestsAProject;
}

const STORAGE_KEY = "panacea_ai_chat_session_v1";

const WELCOME_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "assistant",
  content: "Hi! I’m Panacea’s AI assistant. What are you looking to build?",
};

const SERVICE_SUGGESTIONS = [
  "I want to develop a website.",
  "I need a mobile application.",
  "I need custom software.",
  "I want an AI solution.",
];

const DISCOVERY_SUGGESTIONS = [
  "Explore previous projects.",
  "Tell me about your products.",
  "Are you hiring?",
  "Contact Panacea.",
];

export default function PanaceaChatbot() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [lastFailedInput, setLastFailedInput] = useState<string | null>(null);
  const [isEnquiryFormOpen, setIsEnquiryFormOpen] = useState(false);
  const [enquiryContext, setEnquiryContext] = useState<EnquiryCaptureContext | null>(null);
  const [enquiryInitialValues, setEnquiryInitialValues] =
    useState<EnquiryContactDetails>({ customerName: "", phoneNumber: "", email: "" });
  const [enquirySubmissionKey, setEnquirySubmissionKey] = useState("");
  const [isEnquirySubmitting, setIsEnquirySubmitting] = useState(false);
  const [enquiryError, setEnquiryError] = useState<string | null>(null);

  const messagesContainerRef = useRef<HTMLDivElement | null>(null);
  const latestAssistantMessageRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const hydratedRef = useRef(false);
  const msgCounterRef = useRef(1);

  // Restore conversation context for the current browser session
  useEffect(() => {
    let active = true;
    Promise.resolve().then(() => {
      if (!active) return;
      try {
        const saved = window.sessionStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved) as ChatMessage[];
          if (Array.isArray(parsed) && parsed.length > 0) {
            msgCounterRef.current = parsed.length + 1;
            setMessages(parsed);
          }
        }
      } catch {
        // Ignore storage read errors
      } finally {
        hydratedRef.current = true;
      }
    });
    return () => {
      active = false;
    };
  }, []);

  // Persist conversation context during the current session
  useEffect(() => {
    if (!hydratedRef.current) return;
    if (isEnquiryFormOpen) return;
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } catch {
      // Ignore storage write errors
    }
  }, [messages, isEnquiryFormOpen]);

  // Keep the new user message visible while waiting, then show replies from their start.
  useEffect(() => {
    if (!isOpen) return;
    const latestMessage = messages[messages.length - 1];
    if (messages.length === 1 && latestMessage?.id === "welcome") return;
    const container = messagesContainerRef.current;
    if (!container) return;
    if (latestMessage?.role === "assistant" && latestMessage.id !== "welcome") {
      const assistantMessage = latestAssistantMessageRef.current;
      if (assistantMessage) {
        const containerTop =
          container.getBoundingClientRect().top + container.clientTop;
        const messageTop =
          container.scrollTop +
          assistantMessage.getBoundingClientRect().top -
          containerTop;
        container.scrollTo({ top: messageTop, behavior: "smooth" });
      }
      return;
    }
    container.scrollTo({ top: container.scrollHeight, behavior: "smooth" });
  }, [messages, isLoading, errorMsg, isOpen]);

  // Focus input when opened
  useEffect(() => {
    if (!isOpen) return;
    const id = window.setTimeout(() => inputRef.current?.focus(), 180);
    return () => window.clearTimeout(id);
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  // Keep admin workspace uncluttered
  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const sendMessage = async (rawText: string, baseHistory?: ChatMessage[]) => {
    const trimmed = rawText.trim();
    if (!trimmed || isLoading) return;

    setErrorMsg(null);
    setLastFailedInput(null);

    const userMsg: ChatMessage = {
      id: `u-${msgCounterRef.current++}`,
      role: "user",
      content: trimmed,
    };

    const startingHistory = baseHistory ?? messages;
    const nextMessages = [...startingHistory, userMsg];
    setMessages(nextMessages);
    setInput("");
    setIsLoading(true);

    try {
      // Exclude the static welcome message when building model history
      const payloadMessages = nextMessages
        .filter((m) => m.id !== "welcome")
        .map((m) => ({ role: m.role, content: m.content }));

      const controller = new AbortController();
      const timeoutId = window.setTimeout(() => controller.abort(), 45_000);

      let res: Response;
      try {
        res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: payloadMessages }),
          signal: controller.signal,
        });
      } finally {
        window.clearTimeout(timeoutId);
      }

      const data = (await res.json().catch(() => null)) as {
        reply?: string;
        error?: string;
        detail?: string;
        sources?: ChatSource[];
        mode?: "ai" | "fallback";
      } | null;

      if (!res.ok || !data?.reply) {
        const msg =
          data?.error ||
          "Unable to reach Panacea AI Assistant right now. Please try again or contact our team.";
        throw new Error(data?.detail ? `${msg} (${data.detail})` : msg);
      }

      const assistantMessage: ChatMessage = {
        id: `a-${msgCounterRef.current++}`,
        role: "assistant",
        content: data.reply,
        ...(Array.isArray(data.sources) && data.sources.length > 0
          ? { sources: data.sources }
          : {}),
      };
      setMessages((prev) => [...prev, assistantMessage]);
      if (shouldOpenEnquiryForm(trimmed, startingHistory)) {
        openEnquiryForm([...nextMessages, assistantMessage], true);
      }
    } catch (err) {
      const aborted =
        err instanceof DOMException && err.name === "AbortError";
      const friendly = aborted
        ? "That took longer than expected. Please try again in a moment."
        : err instanceof Error
          ? err.message
          : "Something went wrong. Please try again in a moment.";
      setErrorMsg(friendly);
      setLastFailedInput(trimmed);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleRetry = () => {
    if (!lastFailedInput || isLoading) return;
    const last = messages[messages.length - 1];
    const trimmedHistory =
      last?.role === "user" && last.content === lastFailedInput
        ? messages.slice(0, -1)
        : messages;
    const toRetry = lastFailedInput;
    setErrorMsg(null);
    setLastFailedInput(null);
    void sendMessage(toRetry, trimmedHistory);
  };

  const handleReset = () => {
    if (isEnquirySubmitting) return;
    setMessages([WELCOME_MESSAGE]);
    setErrorMsg(null);
    setLastFailedInput(null);
    setInput("");
    setIsEnquiryFormOpen(false);
    setEnquiryContext(null);
    setEnquiryError(null);
    setEnquiryInitialValues({ customerName: "", phoneNumber: "", email: "" });
    setEnquirySubmissionKey("");
    try {
      window.sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  const showSuggestions = messages.length === 1 && !isLoading && !isEnquiryFormOpen;

  const addAssistantMessage = (content: string) => {
    setMessages((prev) => [
      ...prev,
      { id: `a-${msgCounterRef.current++}`, role: "assistant", content },
    ]);
  };

  const openEnquiryForm = (history: ChatMessage[] = messages, afterHandoff = false) => {
    if (isEnquirySubmitting || isEnquiryFormOpen) return;
    setEnquiryContext(getEnquiryCaptureContext(history));
    setEnquiryInitialValues(getEnquiryPrefill(history));
    setEnquirySubmissionKey(window.crypto.randomUUID());
    setEnquiryError(null);
    setIsEnquiryFormOpen(true);
    if (!afterHandoff) {
      addAssistantMessage(
        "I can send your service enquiry to the Panacea team. I’ve included what you’ve shared so far; complete the contact fields below if you’d like them to follow up."
      );
    }
  };

  const submitCustomerEnquiry = async (details: EnquiryContactDetails) => {
    if (!enquiryContext || !enquirySubmissionKey || isEnquirySubmitting) return;
    setIsEnquirySubmitting(true);
    setEnquiryError(null);

    try {
      const response = await fetch("/api/customer-enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...details,
          ...enquiryContext,
          idempotencyKey: enquirySubmissionKey,
        }),
      });
      const data = (await response.json().catch(() => null)) as
        | { ok?: boolean; error?: string }
        | null;
      if (!response.ok || !data?.ok) {
        throw new Error(data?.error || "Your enquiry could not be submitted. Please try again.");
      }

      setIsEnquiryFormOpen(false);
      setEnquiryContext(null);
      setEnquirySubmissionKey("");
      setEnquiryError(null);
      msgCounterRef.current = 3;
      setMessages([
        WELCOME_MESSAGE,
        {
          id: "enquiry-submitted",
          role: "assistant",
          content:
            "Thank you! Your enquiry has been successfully submitted. Our team will review your requirements and contact you using the details provided.",
        },
      ]);
      try {
        window.sessionStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignore storage errors; submission has already succeeded.
      }
    } catch (error) {
      setEnquiryError(
        error instanceof Error
          ? error.message
          : "Your enquiry could not be confirmed. Please try again."
      );
    } finally {
      setIsEnquirySubmitting(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-[120] flex flex-col items-end font-sans">
      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.section
            role="dialog"
            aria-label="Panacea AI Assistant"
            initial={{ opacity: 0, y: 18, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.95 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mb-3 flex h-[min(calc(100vh-9.5rem),520px)] w-[calc(100vw-2rem)] sm:w-[390px] flex-col overflow-hidden rounded-2xl border border-blue-200/80 bg-white shadow-[0_24px_60px_-14px_rgba(11,34,83,0.34)]"
          >
            {/* Header — Panacea Navy Blue */}
            <header className="flex items-center justify-between gap-3 bg-gradient-to-r from-[#0B2253] via-[#102A56] to-[#163B7A] px-4 py-3.5 text-white">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563EB] to-[#0EA5E9] shadow-md">
                  <Bot size={19} className="text-white" />
                  <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#0B2253] bg-emerald-400" />
                </span>
                <div className="min-w-0">
                  <h2 className="truncate text-sm font-bold tracking-tight text-white">
                    Panacea AI Assistant
                  </h2>
                  <p className="truncate text-[11px] font-medium text-blue-200">
                    Online · Ask about services &amp; products
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                {messages.length > 1 && (
                  <button
                    type="button"
                    onClick={handleReset}
                    title="Reset conversation"
                    aria-label="Reset conversation"
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-blue-200 transition hover:bg-white/10 hover:text-white cursor-pointer"
                  >
                    <RotateCcw size={15} />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close chat"
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-blue-200 transition hover:bg-white/10 hover:text-white cursor-pointer"
                >
                  <X size={17} />
                </button>
              </div>
            </header>

            {/* Messages Area */}
            <div
              ref={messagesContainerRef}
              className="flex-1 overflow-y-auto bg-[#F8FAFD] px-4 py-4 space-y-2.5"
            >
              {messages.map((msg) => {
                const isUser = msg.role === "user";
                const isWelcome = msg.id === "welcome";
                return (
                  <div
                    key={msg.id}
                    ref={
                      msg.role === "assistant" && msg.id === messages[messages.length - 1]?.id
                        ? latestAssistantMessageRef
                        : undefined
                    }
                    className={`flex items-end gap-2 ${
                      isUser ? "justify-end" : "justify-start"
                    }`}
                  >
                    {!isUser && (
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0B2253] text-white shadow-xs">
                        <Sparkles size={13} className="text-sky-300" />
                      </span>
                    )}
                    <div className="max-w-[82%] space-y-1.5">
                      <div
                        className={`rounded-2xl ${
                          isWelcome
                            ? "px-3 py-2 text-xs leading-snug"
                            : "px-3.5 py-3 text-[13px] leading-relaxed"
                        } break-words ${
                          isUser
                            ? "whitespace-pre-wrap rounded-br-md bg-gradient-to-r from-[#2563EB] to-[#0EA5E9] font-medium text-white shadow-sm"
                            : "rounded-bl-md border border-blue-100 bg-white font-medium text-slate-700 shadow-[0_4px_14px_-6px_rgba(11,34,83,0.1)]"
                        }`}
                      >
                        {isUser ? (
                          msg.content
                        ) : (
                          <ChatMarkdown
                            content={msg.content}
                            onNavigate={() => setIsOpen(false)}
                          />
                        )}
                      </div>
                      {!isUser && msg.sources && msg.sources.length > 0 && (
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                            From the website
                          </span>
                          {msg.sources.map((source) => (
                            <Link
                              key={`${msg.id}-${source.url}`}
                              href={source.url}
                              onClick={() => setIsOpen(false)}
                              title={source.title}
                              className="inline-flex max-w-[190px] items-center gap-1 rounded-lg border border-blue-200/80 bg-white px-2 py-1 text-[10.5px] font-semibold text-[#2563EB] transition hover:border-[#2563EB] hover:bg-blue-50"
                            >
                              <span className="truncate">{source.title}</span>
                              <ArrowUpRight size={11} className="shrink-0" />
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}

              {isEnquiryFormOpen && enquiryContext ? (
                <div className="flex items-end gap-2 justify-start">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0B2253] text-white shadow-xs">
                    <Sparkles size={13} className="text-sky-300" />
                  </span>
                  <CustomerEnquiryForm
                    key={enquirySubmissionKey}
                    context={enquiryContext}
                    initialValues={enquiryInitialValues}
                    isSubmitting={isEnquirySubmitting}
                    error={enquiryError}
                    onSubmit={(details) => void submitCustomerEnquiry(details)}
                    onCancel={() => {
                      setIsEnquiryFormOpen(false);
                      setEnquiryContext(null);
                      setEnquiryError(null);
                    }}
                  />
                </div>
              ) : null}

              {/* Welcome suggestions */}
              {showSuggestions && (
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => openEnquiryForm()}
                    disabled={isLoading || isEnquirySubmitting}
                    className="mb-1.5 flex w-full items-center justify-between gap-3 rounded-lg bg-gradient-to-r from-[#0B2253] to-[#2563EB] px-2.5 py-1.5 text-left text-white shadow-sm transition hover:from-[#102A56] hover:to-[#1D4ED8] disabled:opacity-50"
                  >
                    <span className="text-[10px] font-bold">Request a Project Quote</span>
                    <ArrowUpRight size={13} className="shrink-0" />
                  </button>

                  <p className="mb-1 text-[9px] font-bold uppercase tracking-wider text-slate-400">
                    What can we help you build?
                  </p>
                  <div className="grid grid-cols-2 gap-1">
                    {SERVICE_SUGGESTIONS.map((suggestion) => (
                      <button
                        key={suggestion}
                        type="button"
                        onClick={() => void sendMessage(suggestion)}
                        className="rounded-md border border-blue-200/80 bg-white px-1.5 py-1 text-left text-[9.5px] font-semibold leading-tight text-[#102A56] shadow-2xs transition-all hover:border-[#2563EB] hover:bg-[#EFF6FF] hover:text-[#2563EB] cursor-pointer"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>

                  <p className="mb-1 mt-2 text-[9px] font-bold uppercase tracking-wider text-slate-400">
                    Explore Panacea
                  </p>
                  <div className="grid grid-cols-2 gap-1">
                    {DISCOVERY_SUGGESTIONS.map((suggestion) => (
                      <button
                        key={suggestion}
                        type="button"
                        onClick={() => void sendMessage(suggestion)}
                        className="rounded-md border border-blue-200/80 bg-white px-1.5 py-1 text-left text-[9px] font-semibold leading-tight text-[#102A56] shadow-2xs transition-all hover:border-[#2563EB] hover:bg-[#EFF6FF] hover:text-[#2563EB] cursor-pointer"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Loading Indicator */}
              {isLoading && (
                <div className="flex items-end gap-2 justify-start" aria-live="polite">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0B2253] text-white shadow-xs">
                    <Sparkles size={13} className="text-sky-300" />
                  </span>
                  <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-md border border-blue-100 bg-white px-4 py-3 shadow-2xs">
                    <span className="h-2 w-2 animate-bounce rounded-full bg-[#2563EB] [animation-delay:-0.25s]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-[#3B82F6] [animation-delay:-0.12s]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-[#0EA5E9]" />
                    <span className="sr-only">Panacea AI Assistant is typing</span>
                  </div>
                </div>
              )}

              {/* Friendly Error State */}
              {errorMsg && (
                <div
                  role="alert"
                  className="rounded-xl border border-rose-200 bg-rose-50/90 p-3 text-xs text-rose-800"
                >
                  <div className="flex items-start gap-2">
                    <AlertCircle size={15} className="mt-0.5 shrink-0 text-rose-600" />
                    <div className="space-y-2">
                      <p className="font-medium leading-relaxed">{errorMsg}</p>
                      <div className="flex flex-wrap items-center gap-2">
                        {lastFailedInput && (
                          <button
                            type="button"
                            onClick={handleRetry}
                            className="rounded-lg bg-rose-600 px-2.5 py-1 text-[11px] font-bold text-white transition hover:bg-rose-700 cursor-pointer"
                          >
                            Try Again
                          </button>
                        )}
                        <Link
                          href="/contact"
                          onClick={() => setIsOpen(false)}
                          className="inline-flex items-center gap-1 rounded-lg border border-blue-200 bg-white px-2.5 py-1 text-[11px] font-bold text-[#2563EB] transition hover:bg-blue-50"
                        >
                          <span>Contact Panacea Team</span>
                          <ArrowUpRight size={12} />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              )}

            </div>

            {/* Input Form */}
            <form
              onSubmit={(event) => {
                event.preventDefault();
                if (!input.trim()) return;
                handleSubmit(event);
              }}
              className="border-t border-blue-100 bg-white p-3"
            >
              <div className="flex items-center gap-2 rounded-xl border border-blue-200/90 bg-[#F8FAFD] px-3 py-1.5 focus-within:border-[#2563EB] focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-500/15 transition">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={
                    isEnquiryFormOpen
                      ? "Complete or dismiss the enquiry form above..."
                      : "Ask about services, apps, or your project..."
                  }
                  maxLength={1000}
                  disabled={isLoading || isEnquiryFormOpen}
                  className="w-full bg-transparent py-1.5 text-[13.5px] font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none disabled:opacity-60"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading || isEnquiryFormOpen}
                  aria-label="Send message"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-r from-[#2563EB] to-[#0EA5E9] text-white shadow-xs transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer"
                >
                  <Send size={15} />
                </button>
              </div>
              <div className="mt-1.5 flex items-center justify-between px-1 text-[10.5px] text-slate-400">
                <span>Powered by Panacea AI</span>
                <span className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => openEnquiryForm()}
                    disabled={isLoading || isEnquiryFormOpen || isEnquirySubmitting}
                    className="font-semibold text-[#2563EB] hover:underline disabled:opacity-50"
                  >
                    Request a quote →
                  </button>
                  <Link
                    href="/contact"
                    onClick={() => setIsOpen(false)}
                    className="font-semibold text-[#2563EB] hover:underline"
                  >
                    Contact
                  </Link>
                </span>
              </div>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Floating Bottom-Right Launcher Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? "Close Panacea AI Assistant" : "Open Panacea AI Assistant"}
        aria-expanded={isOpen}
        className="group relative flex h-13 items-center gap-2.5 rounded-full bg-gradient-to-r from-[#0B2253] via-[#13387C] to-[#2563EB] px-4 text-white shadow-[0_14px_32px_-8px_rgba(11,34,83,0.48)] ring-2 ring-white/90 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_38px_-8px_rgba(37,99,235,0.55)] cursor-pointer"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15">
          {isOpen ? <X size={17} /> : <MessageCircle size={17} />}
        </span>
        <span className="hidden sm:inline text-xs font-bold tracking-wide pr-1">
          {isOpen ? "Close Chat" : "Ask Panacea AI"}
        </span>
      </button>
    </div>
  );
}
