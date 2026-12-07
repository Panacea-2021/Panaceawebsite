-- Panacea IT Services — PostgreSQL Database Schema
-- Run with: npm run db:migrate

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. Contact & Request Quote Leads
CREATE TABLE IF NOT EXISTS contact_leads (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name        TEXT NOT NULL,
  email       TEXT NOT NULL,
  phone       TEXT,
  country     TEXT,
  interest    TEXT,
  message     TEXT NOT NULL,
  source      TEXT NOT NULL DEFAULT 'Website',
  status      TEXT NOT NULL DEFAULT 'new'
                CHECK (status IN ('new', 'contacted', 'qualified', 'closed')),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_contact_leads_created_at ON contact_leads (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_contact_leads_status     ON contact_leads (status);
CREATE INDEX IF NOT EXISTS idx_contact_leads_email      ON contact_leads (email);

-- 2. AI Chatbot Customer Enquiries
CREATE TABLE IF NOT EXISTS customer_enquiries (
  id                    UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  idempotency_key       UUID NOT NULL UNIQUE,
  customer_name         TEXT NOT NULL,
  phone_number          TEXT NOT NULL,
  email                 TEXT NOT NULL,
  service_name          TEXT NOT NULL,
  project_requirements  TEXT NOT NULL,
  conversation_summary  TEXT NOT NULL,
  enquiry_status        TEXT NOT NULL DEFAULT 'NEW'
                          CHECK (enquiry_status IN ('NEW', 'CONTACTED', 'QUALIFIED', 'CLOSED')),
  created_at            TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at            TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_customer_enquiries_created_at ON customer_enquiries (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_customer_enquiries_status     ON customer_enquiries (enquiry_status);
CREATE INDEX IF NOT EXISTS idx_customer_enquiries_email      ON customer_enquiries (email);

-- 3. Blogs
CREATE TABLE IF NOT EXISTS blogs (
  id                  TEXT PRIMARY KEY,
  title               TEXT NOT NULL,
  slug                TEXT NOT NULL UNIQUE,
  meta_title          TEXT NOT NULL DEFAULT '',
  meta_description    TEXT NOT NULL DEFAULT '',
  focus_keywords      TEXT[] NOT NULL DEFAULT '{}',
  tags                TEXT[] NOT NULL DEFAULT '{}',
  body_html           TEXT NOT NULL DEFAULT '',
  background_image    TEXT NOT NULL DEFAULT '',
  sections            JSONB NOT NULL DEFAULT '[]'::jsonb,
  status              TEXT NOT NULL DEFAULT 'draft'
                        CHECK (status IN ('draft', 'published')),
  category            TEXT NOT NULL DEFAULT 'Technology',
  language            TEXT NOT NULL DEFAULT 'English',
  read_time           TEXT NOT NULL DEFAULT '5 min read',
  is_main_blog        BOOLEAN NOT NULL DEFAULT FALSE,
  youtube_video_url   TEXT NOT NULL DEFAULT '',
  published_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_blogs_status       ON blogs (status);
CREATE INDEX IF NOT EXISTS idx_blogs_published_at ON blogs (published_at DESC);
CREATE INDEX IF NOT EXISTS idx_blogs_category     ON blogs (category);

-- 4. Career Applications
CREATE TABLE IF NOT EXISTS career_applications (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name         TEXT NOT NULL,
  email             TEXT NOT NULL,
  phone             TEXT,
  role_title        TEXT NOT NULL,
  experience_years  TEXT,
  portfolio_url     TEXT,
  resume_url        TEXT,
  cover_note        TEXT,
  status            TEXT NOT NULL DEFAULT 'received'
                      CHECK (status IN ('received', 'reviewing', 'shortlisted', 'rejected')),
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_career_apps_created_at ON career_applications (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_career_apps_status     ON career_applications (status);

-- 5. Newsletter Subscribers
CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email       TEXT NOT NULL UNIQUE,
  source      TEXT NOT NULL DEFAULT 'Website',
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Shared trigger to auto-update `updated_at`
CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_contact_leads_updated_at ON contact_leads;
CREATE TRIGGER trg_contact_leads_updated_at
  BEFORE UPDATE ON contact_leads
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

DROP TRIGGER IF EXISTS trg_customer_enquiries_updated_at ON customer_enquiries;
CREATE TRIGGER trg_customer_enquiries_updated_at
  BEFORE UPDATE ON customer_enquiries
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

DROP TRIGGER IF EXISTS trg_blogs_updated_at ON blogs;
CREATE TRIGGER trg_blogs_updated_at
  BEFORE UPDATE ON blogs
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

DROP TRIGGER IF EXISTS trg_career_apps_updated_at ON career_applications;
CREATE TRIGGER trg_career_apps_updated_at
  BEFORE UPDATE ON career_applications
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();
