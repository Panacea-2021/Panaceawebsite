"use client";

import { useState, type FormEvent } from "react";
import { isValidEmail, isValidPhoneNumber } from "@/lib/validation";

export type EnquiryCaptureContext = {
  serviceName: string;
  projectRequirements: string;
  conversationSummary: string;
};

export type EnquiryContactDetails = {
  customerName: string;
  phoneNumber: string;
  email: string;
};

type CustomerEnquiryFormProps = {
  context: EnquiryCaptureContext;
  initialValues: EnquiryContactDetails;
  isSubmitting: boolean;
  error: string | null;
  onSubmit: (details: EnquiryContactDetails) => void;
  onCancel: () => void;
};

const FIELD_CLASS =
  "mt-1 w-full rounded-lg border border-blue-200 bg-[#F8FAFD] px-3 py-2 text-[12px] font-medium text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#2563EB] focus:bg-white focus:ring-2 focus:ring-blue-500/15";

export default function CustomerEnquiryForm({
  context,
  initialValues,
  isSubmitting,
  error,
  onSubmit,
  onCancel,
}: CustomerEnquiryFormProps) {
  const [customerName, setCustomerName] = useState(initialValues.customerName);
  const [phoneNumber, setPhoneNumber] = useState(initialValues.phoneNumber);
  const [email, setEmail] = useState(initialValues.email);
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const name = customerName.trim();
    const phone = phoneNumber.trim();
    const normalizedEmail = email.trim();

    if (!name) {
      setValidationError("Enter your full name.");
      return;
    }
    if (!isValidPhoneNumber(phone)) {
      setValidationError("Enter a phone number containing 7 to 15 digits.");
      return;
    }
    if (!isValidEmail(normalizedEmail)) {
      setValidationError("Enter a valid email address.");
      return;
    }

    setValidationError(null);
    onSubmit({ customerName: name, phoneNumber: phone, email: normalizedEmail });
  };

  return (
    <section
      role="region"
      aria-label="Customer enquiry form"
      className="w-full min-w-0 rounded-2xl border border-blue-100 bg-white p-3.5 shadow-[0_4px_14px_-6px_rgba(11,34,83,0.12)]"
    >
      <div className="mb-3">
        <h3 className="text-[13px] font-bold text-[#0B2253]">Request a team follow-up</h3>
        <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
          Your chat is attached to this enquiry, so there&apos;s no need to repeat your project details.
        </p>
        <div className="mt-2 rounded-lg bg-blue-50/80 px-2.5 py-2 text-[11px] leading-relaxed text-slate-600">
          <p>
            <span className="font-semibold text-[#102A56]">Service:</span> {context.serviceName}
          </p>
          {context.projectRequirements ? (
            <p className="mt-0.5 line-clamp-2">
              <span className="font-semibold text-[#102A56]">Project:</span>{" "}
              {context.projectRequirements}
            </p>
          ) : null}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-2.5">
        <label className="block text-[11px] font-semibold text-slate-700">
          Full name
          {initialValues.customerName ? (
            <span className="ml-1 font-normal text-slate-400">(from chat)</span>
          ) : null}
          <input
            type="text"
            autoComplete="name"
            maxLength={120}
            required
            value={customerName}
            onChange={(event) => setCustomerName(event.target.value)}
            className={FIELD_CLASS}
            placeholder="Your full name"
          />
        </label>

        <label className="block text-[11px] font-semibold text-slate-700">
          Contact number
          {initialValues.phoneNumber ? (
            <span className="ml-1 font-normal text-slate-400">(from chat)</span>
          ) : null}
          <input
            type="tel"
            autoComplete="tel"
            maxLength={40}
            required
            value={phoneNumber}
            onChange={(event) => setPhoneNumber(event.target.value)}
            className={FIELD_CLASS}
            placeholder="+1 555 123 4567"
          />
        </label>

        <label className="block text-[11px] font-semibold text-slate-700">
          Email address
          {initialValues.email ? (
            <span className="ml-1 font-normal text-slate-400">(from chat)</span>
          ) : null}
          <input
            type="email"
            autoComplete="email"
            maxLength={254}
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className={FIELD_CLASS}
            placeholder="you@example.com"
          />
        </label>

        {validationError || error ? (
          <p role="alert" className="text-[11px] font-medium text-rose-700">
            {validationError || error}
          </p>
        ) : null}

        <div className="flex items-center justify-between gap-2 pt-1">
          <button
            type="button"
            onClick={onCancel}
            disabled={isSubmitting}
            className="rounded-lg px-3 py-2 text-[11px] font-semibold text-slate-500 transition hover:bg-slate-100 disabled:opacity-50"
          >
            Not now
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded-lg bg-gradient-to-r from-[#2563EB] to-[#0EA5E9] px-3.5 py-2 text-[11px] font-bold text-white shadow-sm transition hover:brightness-105 disabled:cursor-wait disabled:opacity-60"
          >
            {isSubmitting ? "Sending…" : "Send enquiry"}
          </button>
        </div>
      </form>
    </section>
  );
}
