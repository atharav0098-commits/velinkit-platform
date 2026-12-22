"use client";

import { useState, type FormEvent } from "react";
import { AlertTriangle, Mail } from "lucide-react";
import { contact, isPlaceholder } from "@/lib/site";
import { Button } from "./ui";

type Status = "idle" | "invalid" | "sent" | "unconfigured";

const fields = [
  { id: "name", label: "Name", type: "text", placeholder: "Your name", autoComplete: "name" },
  { id: "email", label: "Email", type: "email", placeholder: "you@example.com", autoComplete: "email" },
  { id: "subject", label: "Subject", type: "text", placeholder: "What is this about?", autoComplete: "off" },
] as const;

export function ContactForm() {
  const [values, setValues] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");

  const configured = !isPlaceholder(contact.supportEmail);

  function onSubmit(e: FormEvent) {
    e.preventDefault();

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim());
    if (!values.name.trim() || !emailOk || !values.message.trim()) {
      setStatus("invalid");
      return;
    }

    if (!configured) {
      setStatus("unconfigured");
      return;
    }

    const body = [
      `Name: ${values.name.trim()}`,
      `Email: ${values.email.trim()}`,
      "",
      values.message.trim(),
    ].join("\n");

    const href = `mailto:${contact.supportEmail}?subject=${encodeURIComponent(
      values.subject.trim() || "VELINKIT enquiry",
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = href;
    setStatus("sent");
  }

  const inputCls =
    "h-12 w-full rounded-[3px] border border-rule bg-surface px-4 text-[15px] text-ink placeholder:text-faint focus:border-copper focus:outline-none transition-colors";

  return (
    <div>
      {/* Honest limitation notice — always visible, never a fake success. */}
      <div
        className={`mb-8 rounded-[3px] border px-4 py-4 ${
          configured ? "border-rule bg-surface" : "border-copper/35 bg-copper-wash"
        }`}
      >
        <p className="flex items-start gap-3 text-[13.5px] leading-[1.6]">
          <AlertTriangle
            size={16}
            strokeWidth={1.7}
            aria-hidden="true"
            className={`mt-0.5 shrink-0 ${configured ? "text-muted" : "text-copper"}`}
          />
          <span className={configured ? "text-muted" : "text-copper-deep"}>
            {configured ? (
              <>
                This form does not send a message by itself. Submitting opens your default email
                application with the message already drafted to{" "}
                <strong className="font-semibold">{contact.supportEmail}</strong>. Nothing is sent
                until you press send in your mail app.
              </>
            ) : (
              <>
                <strong className="font-semibold">No mail backend is configured yet.</strong> This
                form cannot deliver messages. Set{" "}
                <code className="font-mono text-[12.5px]">supportEmail</code> in{" "}
                <code className="font-mono text-[12.5px]">src/lib/site.ts</code> and the form will
                hand your message to your email application instead.
              </>
            )}
          </span>
        </p>
      </div>

      <form onSubmit={onSubmit} noValidate className="grid grid-cols-1 gap-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {fields.slice(0, 2).map((f) => (
            <div key={f.id}>
              <label htmlFor={f.id} className="eyebrow block text-faint">
                {f.label}
              </label>
              <input
                id={f.id}
                name={f.id}
                type={f.type}
                autoComplete={f.autoComplete}
                placeholder={f.placeholder}
                value={values[f.id]}
                onChange={(e) => {
                  setValues((v) => ({ ...v, [f.id]: e.target.value }));
                  if (status !== "idle") setStatus("idle");
                }}
                className={`mt-2.5 ${inputCls}`}
                required
              />
            </div>
          ))}
        </div>

        {fields.slice(2).map((f) => (
          <div key={f.id}>
            <label htmlFor={f.id} className="eyebrow block text-faint">
              {f.label}
            </label>
            <input
              id={f.id}
              name={f.id}
              type={f.type}
              autoComplete={f.autoComplete}
              placeholder={f.placeholder}
              value={values[f.id]}
              onChange={(e) => {
                setValues((v) => ({ ...v, [f.id]: e.target.value }));
                if (status !== "idle") setStatus("idle");
              }}
              className={`mt-2.5 ${inputCls}`}
            />
          </div>
        ))}

        <div>
          <label htmlFor="message" className="eyebrow block text-faint">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={6}
            placeholder="Tell us how we can help…"
            value={values.message}
            onChange={(e) => {
              setValues((v) => ({ ...v, message: e.target.value }));
              if (status !== "idle") setStatus("idle");
            }}
            className={`mt-2.5 w-full resize-y rounded-[3px] border border-rule bg-surface px-4 py-3.5 text-[15px] leading-[1.6] text-ink placeholder:text-faint focus:border-copper focus:outline-none transition-colors`}
            required
          />
        </div>

        {status === "invalid" && (
          <p role="alert" className="text-[13.5px] text-copper-deep">
            Please enter your name, a valid email address, and a message.
          </p>
        )}

        {status === "sent" && (
          <p role="status" className="flex items-start gap-2.5 text-[13.5px] text-ink">
            <Mail size={16} strokeWidth={1.7} aria-hidden="true" className="mt-0.5 text-copper" />
            Your email application should now be open with the message drafted. Nothing has been
            sent from this page — please press send there.
          </p>
        )}

        <div>
          <Button type="submit" variant="dark" size="lg" arrow>
            Prepare message
          </Button>
        </div>
      </form>
    </div>
  );
}


