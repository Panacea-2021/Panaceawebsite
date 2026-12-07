import { NextResponse } from "next/server";
import { isDatabaseConfigured } from "@/lib/db/pool";
import { isAdminRequest } from "@/lib/db/requireAdmin";
import { BlogWriteError, listBlogs, upsertBlog } from "@/lib/db/repositories/blogsRepo";
import type { BlogPost, BlogStatus } from "@/lib/blogs/types";

export async function GET(request: Request) {
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: "DATABASE_URL is not configured." }, { status: 503 });
  }

  const { searchParams } = new URL(request.url);
  const requestedStatus = searchParams.get("status") as BlogStatus | null;
  const category = searchParams.get("category") || undefined;
  const isAdmin = await isAdminRequest();
  const adminWantsAll = isAdmin && searchParams.get("scope") === "all";

  // Public callers only ever see published posts. Drafts require an admin session and scope=all.
  const status: BlogStatus | undefined = adminWantsAll
    ? requestedStatus === "draft" || requestedStatus === "published"
      ? requestedStatus
      : undefined
    : "published";

  try {
    const blogs = await listBlogs({ status, category });
    return NextResponse.json({ ok: true, blogs });
  } catch (err) {
    console.error("Failed to fetch blogs:", err);
    return NextResponse.json({ error: "Failed to fetch blogs." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  if (!(await isAdminRequest())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: "DATABASE_URL is not configured." }, { status: 503 });
  }

  let body: Partial<BlogPost> & { confirmSlugChange?: boolean };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const title = (body.title || "").trim();
  const slug = (body.slug || "").trim();
  if (!title || !slug) {
    return NextResponse.json({ error: "Title and slug are required." }, { status: 400 });
  }

  const now = new Date().toISOString();
  const post: BlogPost = {
    id: body.id?.trim() || `blog_${crypto.randomUUID().slice(0, 8)}`,
    title,
    slug,
    slugManuallyEdited: Boolean(body.slugManuallyEdited),
    metaTitle: body.metaTitle || title,
    metaDescription: body.metaDescription || "",
    focusKeywords: Array.isArray(body.focusKeywords) ? body.focusKeywords : [],
    tags: Array.isArray(body.tags) ? body.tags : [],
    bodyHtml: body.bodyHtml || "",
    backgroundImage: body.backgroundImage || "",
    sections: Array.isArray(body.sections) ? body.sections : [],
    publishedAt: body.publishedAt || now,
    lastSavedAt: now,
    status: body.status === "published" ? "published" : "draft",
    category: body.category || "Technology",
    language: body.language || "English",
    readTime: body.readTime || "5 min read",
    isMainBlog: Boolean(body.isMainBlog),
    youtubeVideoUrl: body.youtubeVideoUrl || "",
  };

  try {
    const saved = await upsertBlog(post, { confirmSlugChange: Boolean(body.confirmSlugChange) });
    return NextResponse.json({ ok: true, blog: saved }, { status: 201 });
  } catch (err) {
    if (err instanceof BlogWriteError) {
      return NextResponse.json(
        { error: err.message, code: err.code, previousUrl: err.previousUrl },
        { status: err.status },
      );
    }
    console.error("Failed to save blog:", err);
    return NextResponse.json({ error: "Failed to save blog." }, { status: 500 });
  }
}
