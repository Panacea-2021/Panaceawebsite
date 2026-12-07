import { NextResponse } from "next/server";
import { isDatabaseConfigured } from "@/lib/db/pool";
import { isAdminRequest } from "@/lib/db/requireAdmin";
import { deleteBlogBySlug, getBlogBySlug } from "@/lib/db/repositories/blogsRepo";

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> },
) {
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: "DATABASE_URL is not configured." }, { status: 503 });
  }

  const { slug } = await context.params;
  try {
    const blog = await getBlogBySlug(slug);
    if (!blog) {
      return NextResponse.json({ error: "Blog not found." }, { status: 404 });
    }
    if (blog.status !== "published" && !(await isAdminRequest())) {
      return NextResponse.json({ error: "Blog not found." }, { status: 404 });
    }
    return NextResponse.json({ ok: true, blog });
  } catch (err) {
    console.error("Failed to load blog:", err);
    return NextResponse.json({ error: "Failed to load blog." }, { status: 500 });
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ slug: string }> },
) {
  if (!(await isAdminRequest())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: "DATABASE_URL is not configured." }, { status: 503 });
  }

  const { slug } = await context.params;
  try {
    const deleted = await deleteBlogBySlug(slug);
    if (!deleted) {
      return NextResponse.json({ error: "Blog not found." }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Failed to delete blog:", err);
    return NextResponse.json({ error: "Failed to delete blog." }, { status: 500 });
  }
}
