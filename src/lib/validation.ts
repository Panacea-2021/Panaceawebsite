const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(value: string): boolean {
  return value.length <= 254 && EMAIL_PATTERN.test(value);
}

export function isValidPhoneNumber(value: string): boolean {
  const digits = value.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
}

export function clip(value: string | undefined, max: number): string {
  return (value || "").trim().slice(0, max);
}

export function isHttpUrl(value: string): boolean {
  if (!value || value.length > 500) return false;
  if (/^data:/i.test(value)) return false;
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export function isUniqueViolation(err: unknown): boolean {
  return typeof err === "object" && err !== null && "code" in err && err.code === "23505";
}

export const LEAD_SOURCES = ["Contact page", "Quote popup", "Chatbot", "Homepage"] as const;
export type LeadSource = (typeof LEAD_SOURCES)[number];

export function normalizeLeadSource(value: string | undefined): LeadSource {
  const source = (value || "").trim();
  if (source === "Contact form" || source === "Contact page") return "Contact page";
  if (source === "Quote popup") return "Quote popup";
  if (source === "Chatbot") return "Chatbot";
  return "Homepage";
}
