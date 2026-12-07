import { dbQuery } from "@/lib/db/pool";
import { sanitizeBlogHtml } from "@/lib/sanitizeHtml";
import { isUniqueViolation } from "@/lib/validation";
import type { BlogPost, BlogSection, BlogStatus } from "@/lib/blogs/types";

export class BlogWriteError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly code?: string,
    readonly previousUrl?: string,
  ) {
    super(message);
  }
}

type BlogDbRow = {
  id: string;
  title: string;
  slug: string;
  meta_title: string;
  meta_description: string;
  focus_keywords: string[];
  tags: string[];
  body_html: string;
  background_image: string;
  sections: BlogSection[];
  status: BlogStatus;
  category: string;
  language: string;
  read_time: string;
  is_main_blog: boolean;
  youtube_video_url: string;
  published_at: string;
  updated_at: string;
};

function rowToBlogPost(row: BlogDbRow): BlogPost {
  return {
    id: row.id,
    title: row.title,
    slug: row.slug,
    slugManuallyEdited: false,
    metaTitle: row.meta_title,
    metaDescription: row.meta_description,
    focusKeywords: row.focus_keywords ?? [],
    tags: row.tags ?? [],
    bodyHtml: row.body_html,
    backgroundImage: row.background_image,
    sections: Array.isArray(row.sections) ? row.sections : [],
    status: row.status,
    category: row.category,
    language: row.language,
    readTime: row.read_time,
    isMainBlog: row.is_main_blog,
    youtubeVideoUrl: row.youtube_video_url,
    publishedAt: new Date(row.published_at).toISOString(),
    lastSavedAt: new Date(row.updated_at).toISOString(),
  };
}

export async function listBlogs(options?: {
  status?: BlogStatus;
  category?: string;
}): Promise<BlogPost[]> {
  const clauses: string[] = [];
  const params: unknown[] = [];

  if (options?.status) {
    params.push(options.status);
    clauses.push(`status = $${params.length}`);
  }
  if (options?.category) {
    params.push(options.category);
    clauses.push(`category = $${params.length}`);
  }

  const where = clauses.length ? `WHERE ${clauses.join(" AND ")}` : "";
  const result = await dbQuery<BlogDbRow>(
    `SELECT * FROM blogs ${where} ORDER BY is_main_blog DESC, published_at DESC`,
    params,
  );
  return result.rows.map(rowToBlogPost);
}

export async function getBlogBySlug(slug: string): Promise<BlogPost | null> {
  const result = await dbQuery<BlogDbRow>(
    `SELECT * FROM blogs WHERE slug = $1 LIMIT 1`,
    [slug],
  );
  return result.rows[0] ? rowToBlogPost(result.rows[0]) : null;
}

export async function upsertBlog(
  post: BlogPost,
  options?: { confirmSlugChange?: boolean },
): Promise<BlogPost> {
  const sanitized: BlogPost = {
    ...post,
    bodyHtml: sanitizeBlogHtml(post.bodyHtml),
    sections: (post.sections || []).map((section) => ({
      ...section,
      topic: section.topic,
      content: sanitizeBlogHtml(section.content),
    })),
  };

  const existing = await dbQuery<{ id: string; slug: string; status: BlogStatus }>(
    `SELECT id, slug, status FROM blogs WHERE id = $1 LIMIT 1`,
    [sanitized.id],
  );
  const current = existing.rows[0];
  if (
    current &&
    current.slug !== sanitized.slug &&
    current.status === "published" &&
    !options?.confirmSlugChange
  ) {
    throw new BlogWriteError(
      `Changing the slug will remove the public page /blog/${current.slug}. Confirm to update it.`,
      409,
      "SLUG_CHANGE",
      `/blog/${current.slug}`,
    );
  }

  const slugOwner = await dbQuery<{ id: string }>(
    `SELECT id FROM blogs WHERE slug = $1 AND id <> $2 LIMIT 1`,
    [sanitized.slug, sanitized.id],
  );
  if (slugOwner.rows[0]) {
    throw new BlogWriteError("A blog with this slug already exists.", 409, "SLUG_TAKEN");
  }

  let result;
  try {
    result = await dbQuery<BlogDbRow>(
    `INSERT INTO blogs (
       id, title, slug, meta_title, meta_description, focus_keywords, tags,
       body_html, background_image, sections, status, category, language,
       read_time, is_main_blog, youtube_video_url, published_at
     ) VALUES (
       $1, $2, $3, $4, $5, $6, $7,
       $8, $9, $10::jsonb, $11, $12, $13,
       $14, $15, $16, $17
     )
     ON CONFLICT (id) DO UPDATE SET
       title = EXCLUDED.title,
       slug = EXCLUDED.slug,
       meta_title = EXCLUDED.meta_title,
       meta_description = EXCLUDED.meta_description,
       focus_keywords = EXCLUDED.focus_keywords,
       tags = EXCLUDED.tags,
       body_html = EXCLUDED.body_html,
       background_image = EXCLUDED.background_image,
       sections = EXCLUDED.sections,
       status = EXCLUDED.status,
       category = EXCLUDED.category,
       language = EXCLUDED.language,
       read_time = EXCLUDED.read_time,
       is_main_blog = EXCLUDED.is_main_blog,
       youtube_video_url = EXCLUDED.youtube_video_url,
       published_at = EXCLUDED.published_at
     RETURNING *`,
    [
      sanitized.id,
      sanitized.title,
      sanitized.slug,
      sanitized.metaTitle || "",
      sanitized.metaDescription || "",
      sanitized.focusKeywords || [],
      sanitized.tags || [],
      sanitized.bodyHtml || "",
      sanitized.backgroundImage || "",
      JSON.stringify(sanitized.sections || []),
      sanitized.status || "draft",
      sanitized.category || "Technology",
      sanitized.language || "English",
      sanitized.readTime || "5 min read",
      Boolean(sanitized.isMainBlog),
      sanitized.youtubeVideoUrl || "",
      sanitized.publishedAt || new Date().toISOString(),
    ],
    );
  } catch (err) {
    if (isUniqueViolation(err)) {
      throw new BlogWriteError("A blog with this slug already exists.", 409, "SLUG_TAKEN");
    }
    throw err;
  }

  if (sanitized.isMainBlog) {
    await dbQuery(`UPDATE blogs SET is_main_blog = FALSE WHERE id <> $1 AND is_main_blog = TRUE`, [
      sanitized.id,
    ]);
  }

  return rowToBlogPost(result.rows[0]);
}

export async function deleteBlogBySlug(slug: string): Promise<boolean> {
  const result = await dbQuery(`DELETE FROM blogs WHERE slug = $1`, [slug]);
  return (result.rowCount ?? 0) > 0;
}
