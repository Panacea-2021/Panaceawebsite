# Panacea AI Assistant — knowledge & RAG architecture

The website chatbot answers only from content that already exists in this
repository. It never invents services, products, projects or job openings.

## How it works

```
Website data modules (src/data/**)
        │
        ▼
Knowledge documents  (src/lib/chatbot/knowledge.ts)
        │  title · url · type · keywords · content
        ├──────────────► Lexical BM25-style retrieval (always on)
        │
        ▼
Chunker  (src/lib/chatbot/rag/chunker.ts)     ~1000-char chunks, 160-char overlap
        │
        ▼
Gemini embeddings  (src/lib/chatbot/rag/embeddings.ts)   gemini-embedding-001 · 768 dims
        │
        ▼
Vector store  (src/lib/chatbot/rag/store.ts)
        ├─ PostgreSQL + pgvector  (preferred, uses existing DATABASE_URL)
        ├─ PostgreSQL JSONB       (fallback when the pgvector extension is absent)
        └─ .rag/vector-index.json (local snapshot, used when no database is configured)
```

On each chat request the API (`src/app/api/chat/route.ts`):

1. Detects intent (about / services / products / portfolio / jobs / contact).
2. Runs lexical retrieval over the knowledge documents.
3. Runs semantic retrieval against the vector store when an index is available.
4. Merges the strongest passages into the prompt for the existing Gemini model.
5. Returns `{ reply, sources, mode, knowledgeVersion }`; the UI renders the
   source pages as links under every answer.
6. If Gemini is unavailable, a grounded retrieval-only answer is returned
   instead of an error — still with source links.
7. Interested visitors can open an in-chat enquiry form after agreeing to a
   team follow-up or by selecting Request a quote. It pre-fills contact details
   already shared, captures the service, project requirements, and conversation
   summary, and submits to `/api/customer-enquiries`. The API saves enquiries
   idempotently to `customer_enquiries`; success is shown only after a saved
   response. The form does not persist entered contact details in chat storage.
   Admins can review and update enquiry status in `/admin/leads`.

Apply the `customer_enquiries` table and its indexes with `npm run db:migrate`.
Chatbot enquiries are protected by the existing admin session on their
`/api/customer-enquiries` listing and status-update endpoints. If
`RESEND_API_KEY` is configured, each new saved enquiry also sends a team
notification; database storage remains the source of truth.

## Response presentation

Assistant replies are written and rendered for a small chat panel:

- **Structure:** a direct first sentence, short paragraphs, and a `###` heading
  only when the answer covers multiple topics.
- **Lists:** numbered lists for multiple services or steps, with a one-line
  explanation per item — never bare service names.
- **Emphasis:** service, product, project and page names are bolded on first use.
- **Links:** every internal reference is a labeled Markdown link such as
  `[Mobile App Development](/services/mobile-app-development)`.
- **Follow-ups:** one relevant question at the end for service, pricing,
  portfolio and recommendation answers; omitted for simple factual answers.
- **Project enquiries:** ask one question at a time before offering a follow-up.
  The in-chat form reuses project and contact details already shared and submits
  the name, phone, email, service, requirements, and conversation summary.
- **Pricing and timelines:** no fixed prices or promised durations — the answer
  explains the real cost/delivery drivers and points to `/contact`.
- **Careers:** grounded in `jobOpenings`; a role that is not listed is reported
  as such with the current openings and `/careers`.

`src/components/chatbot/ChatMarkdown.tsx` renders this subset of Markdown as
React nodes (never raw HTML): headings, bold, italic, inline code, ordered and
unordered lists, and links. It also turns bare internal paths into labeled links,
so users never see `**`, `##` or raw `/services/...` text in the bubble. Source
pages returned by the API are shown as clickable chips under each answer.

## Source of truth

The knowledge base is built at runtime from the same modules the pages render,
so no content is duplicated:

| Knowledge | Source module(s) |
| --- | --- |
| Services (50 detail records) | `src/data/services/index.ts` + `src/data/services/*.ts` |
| Products | `src/data/companyContent.ts`, `src/data/productMedia.ts` |
| Portfolio & case studies | `src/data/portfolioProjects.ts`, `src/data/portfolioCaseStudies.ts` |
| Careers / jobs | `src/data/careers/jobOpenings.ts` (also used by `/careers`) |
| Contact & offices | `src/data/offices.ts`, `src/data/companyProfile.ts` |
| FAQs | `src/data/generalFaqs.ts` (also used by `/faq`) |
| About / company pages | `src/data/companyContent.ts`, `src/data/companyProfile.ts` |

Because the pages and the chatbot import the same data, editing any of these
files updates both. The knowledge version is a hash of the generated documents,
so a content change automatically invalidates the vector index.

## Refreshing the knowledge base

**Automatic (normal deployments):** restarting/rebuilding the app rebuilds the
knowledge documents. If the vector index is missing or stale, the first chat
request schedules a background sync (`scheduleRagSync()`), and subsequent
requests use the refreshed vectors. Lexical answers are served in the meantime.

**Manual / CI:**

```bash
npm run rag:sync          # embed content and write the vector index (skips if current)
npm run rag:sync:force    # force a full rebuild
```

Sync is resumable: progress is checkpointed in `.rag/embedding-progress.json`
after every batch, so re-running the command resumes where it stopped (useful on
free API tiers with strict rate limits). `/.rag/` is git-ignored.

**HTTP endpoint (protected):**

```
POST /api/chat/knowledge/sync            # admin session, x-rag-sync-token, or dev mode
POST /api/chat/knowledge/sync?force=1    # force rebuild
```

Set `RAG_SYNC_TOKEN` to allow non-interactive syncs in production, for example
from a deploy hook:

```bash
curl -X POST https://www.panaceaitservices.com/api/chat/knowledge/sync \
  -H "x-rag-sync-token: $RAG_SYNC_TOKEN"
```

## Inspecting retrieval

```
GET /api/chat/knowledge
GET /api/chat/knowledge?q=are%20you%20hiring%20designers
GET /api/chat/knowledge?refresh=1
```

The response includes document counts, the content version, the current RAG
backend/chunk count, ranked lexical results, detected intent, career matching and
the top semantic hits. Use `?refresh=1` to rebuild the in-memory documents
without restarting the server.

## Validation

With the app running (`npm run dev`):

```bash
npm run chat:eval
# or against another origin:
npm run chat:eval -- --base=https://www.panaceaitservices.com
```

The script asks one question per major section (company, about, services,
custom application, mobile, products, portfolio, portfolio detail, careers,
exact role, missing role, contact, office address, FAQs) and verifies that
retrieval returns the expected page, the answer is non-empty, it cites the right
source URL, and career answers name the role or explain it is not listed.

## Configuration

All optional; sensible defaults are used when unset.

| Variable | Default | Purpose |
| --- | --- | --- |
| `GEMINI_API_KEY` | — | Required for Gemini answers and embeddings |
| `GEMINI_EMBEDDING_MODEL` | `gemini-embedding-001` | Embedding model |
| `RAG_EMBEDDING_DIMENSIONS` | `768` | Vector size |
| `RAG_EMBED_BATCH_SIZE` | `24` | Chunks per embedding request |
| `RAG_EMBED_BATCH_DELAY_MS` | `1500` | Pause between embedding batches |
| `RAG_MIN_SIMILARITY` | `0.45` | Minimum cosine similarity for semantic hits |
| `RAG_TOP_K` | `5` | Semantic hits per query |
| `RAG_QUERY_TIMEOUT_MS` | `6000` | Max time for a query embedding before falling back to lexical results |
| `RAG_AUTO_SYNC` | enabled | Set to `false` to disable background rebuilds |
| `RAG_SYNC_TOKEN` | — | Token for `POST /api/chat/knowledge/sync` |
| `RAG_NAMESPACE` | `panacea-website` | PostgreSQL row namespace |
| `RAG_INDEX_PATH` | `.rag/vector-index.json` | Local snapshot location |

## Technology choices

- **Vector database:** PostgreSQL + `pgvector`, because the project already ships
  `pg`, `DATABASE_URL` and SQL migrations (`db/schema.sql`). No new database
  service is introduced. Deployments without the extension transparently use a
  JSONB column, and local development can run entirely from the `.rag` snapshot.
- **Embeddings:** Gemini `gemini-embedding-001` (768 dims) reuses the existing
  `GEMINI_API_KEY`, with `RETRIEVAL_DOCUMENT` / `RETRIEVAL_QUERY` task types and
  L2-normalised vectors for cosine similarity.
- **Retrieval:** hybrid — deterministic lexical retrieval (BM25-style, synonym
  expansion, intent boosts) plus semantic vector search, so the assistant still
  answers correctly if embeddings are temporarily unavailable.
