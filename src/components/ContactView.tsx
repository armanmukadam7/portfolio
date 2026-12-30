"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ExternalLink, Mail, MapPin, Phone, Send } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { useContactAction, useToast } from "@/components/AppShell";

const IOS_SPINNER_SPOKES = [
  { deg: 0, opacity: 1 },
  { deg: 45, opacity: 0.875 },
  { deg: 90, opacity: 0.75 },
  { deg: 135, opacity: 0.625 },
  { deg: 180, opacity: 0.5 },
  { deg: 225, opacity: 0.375 },
  { deg: 270, opacity: 0.25 },
  { deg: 315, opacity: 0.15 },
];

function IOSSpinner({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="ios-spinner shrink-0"
    >
      {IOS_SPINNER_SPOKES.map(({ deg, opacity }) => (
        <line
          key={deg}
          x1="12"
          y1="2.5"
          x2="12"
          y2="7.5"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeOpacity={opacity}
          transform={`rotate(${deg} 12 12)`}
        />
      ))}
    </svg>
  );
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const EMAILJS_SERVICE_ID = (process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ?? "").trim();
const EMAILJS_TEMPLATE_ID = (process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ?? "").trim();
const EMAILJS_PUBLIC_KEY = (process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? "").trim();
const HAS_EMAILJS = Boolean(
  EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && EMAILJS_PUBLIC_KEY
);

export function ContactView() {
  const notify = useToast();
  const openContactAction = useContactAction();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [botcheck, setBotcheck] = useState(false);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const sentTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (sentTimerRef.current) clearTimeout(sentTimerRef.current);
    };
  }, []);

  const clearSent = () => {
    if (!sent) return;
    setSent(false);
    if (sentTimerRef.current) {
      clearTimeout(sentTimerRef.current);
      sentTimerRef.current = null;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (botcheck || sending) return;

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMessage = message.trim();

    if (!cleanName || !EMAIL_RE.test(cleanEmail) || cleanMessage.length < 6) {
      notify("Fill in name, valid email & a short note", "warn");
      return;
    }

    if (!HAS_EMAILJS) {
      const subject = `Portfolio Inquiry from ${cleanName}`;
      const body = `${cleanMessage}\n\n—\n${cleanName}\n${cleanEmail}`;
      window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`;
      setName("");
      setEmail("");
      setMessage("");
      notify("Opening email draft to Arman");
      return;
    }

    setSending(true);
    try {
      const submittedAt =
        new Intl.DateTimeFormat("en-IN", {
          dateStyle: "medium",
          timeStyle: "short",
          timeZone: "Asia/Kolkata",
        }).format(new Date()) + " IST";

      const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          service_id: EMAILJS_SERVICE_ID,
          template_id: EMAILJS_TEMPLATE_ID,
          user_id: EMAILJS_PUBLIC_KEY,
          template_params: {
            name: cleanName,
            email: cleanEmail,
            message: cleanMessage,
            submitted_at: submittedAt,
            source: "armanmukadam7.github.io/portfolio/contact",
          },
        }),
      });
      if (!res.ok) throw new Error("Failed");

      setName("");
      setEmail("");
      setMessage("");
      setSent(true);
      if (sentTimerRef.current) clearTimeout(sentTimerRef.current);
      sentTimerRef.current = setTimeout(() => setSent(false), 2800);
      notify("Message sent", "ok", "check");
    } catch {
      notify("Could not send right now — try Email or Call", "warn");
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="py-10 sm:py-14">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <div className="mb-8">
          <div
            className="mb-2 text-[12.5px] font-semibold tracking-[0.055em] uppercase"
            style={{ color: "var(--accent-blue)" }}
          >
            Get in Touch
          </div>
          <h1 className="t-section mb-2">Connect with me.</h1>
          <p className="t-subhead max-w-[600px]">
            Open to PM, Technical PM &amp; Delivery Lead roles (Mumbai / Remote).
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-12 lg:items-stretch">
          {/* Quick Actions & Info */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            <div
              className="rounded-[26px] p-6"
              style={{
                backgroundColor: "var(--bg-elevated)",
                boxShadow: "var(--shadow-sm)",
              }}
            >
              <div
                className="mb-3 flex items-center gap-2 text-[14px] font-medium"
                style={{ color: "var(--label-secondary)" }}
              >
                <MapPin size={16} style={{ color: "var(--accent-blue)" }} />
                <span>{PROFILE.location}</span>
              </div>

              <div className="mb-5 text-[15px] font-semibold">
                {PROFILE.availability}
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                <button
                  type="button"
                  onClick={() => openContactAction("call")}
                  className="tap-press flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-[14px] py-3.5 text-[12.5px] font-semibold"
                  style={{ backgroundColor: "var(--bg-secondary)" }}
                >
                  <Phone size={17} style={{ color: "var(--accent-green)" }} />
                  <span>Call</span>
                </button>
                <button
                  type="button"
                  onClick={() => openContactAction("email")}
                  className="tap-press flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-[14px] py-3.5 text-[12.5px] font-semibold"
                  style={{ backgroundColor: "var(--bg-secondary)" }}
                >
                  <Mail size={17} style={{ color: "var(--accent-blue)" }} />
                  <span>Email</span>
                </button>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tap-press flex flex-col items-center justify-center gap-1.5 rounded-[14px] py-3.5 text-[12.5px] font-semibold"
                  style={{ backgroundColor: "var(--bg-secondary)" }}
                >
                  <ExternalLink size={17} style={{ color: "var(--accent-indigo)" }} />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>

            <div
              className="surface-dark flex flex-1 flex-col justify-center space-y-5 rounded-[26px] p-6 text-white"
              style={{ boxShadow: "var(--shadow-sm)" }}
            >
              <button
                type="button"
                onClick={() => openContactAction("call")}
                className="block w-full cursor-pointer text-left transition-opacity hover:opacity-85"
              >
                <div className="mb-1 text-[11.5px] font-semibold tracking-[0.06em] text-[#30d158] uppercase">
                  Direct Call
                </div>
                <div className="tabular-nums text-[17px] font-semibold">
                  {PROFILE.phone}
                </div>
              </button>

              <div className="border-t border-white/12 pt-4">
                <button
                  type="button"
                  onClick={() => openContactAction("email")}
                  className="block w-full cursor-pointer text-left transition-opacity hover:opacity-85"
                >
                  <div className="mb-1 text-[11.5px] font-semibold tracking-[0.06em] text-[#2997ff] uppercase">
                    Direct Email
                  </div>
                  <div className="break-all text-[17px] font-semibold">
                    {PROFILE.email}
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* Clean Borderless Contact Form */}
          <div
            className="rounded-[26px] p-6 sm:p-8 lg:col-span-7"
            style={{
              backgroundColor: "var(--bg-elevated)",
              boxShadow: "var(--shadow-sm)",
            }}
          >
            <div className="mb-6">
              <h2 className="t-title mb-1">Send a Message</h2>
              <p
                className="text-[14px]"
                style={{ color: "var(--label-secondary)" }}
              >
                Share a quick note about the role, team, or launch timeline.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4.5">
              {/* Honeypot spam protection */}
              <input
                type="checkbox"
                name="botcheck"
                tabIndex={-1}
                autoComplete="off"
                checked={botcheck}
                onChange={(e) => setBotcheck(e.target.checked)}
                className="hidden"
                aria-hidden="true"
              />
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="pm-contact-name"
                    className="mb-1.5 block text-[13px] font-medium"
                    style={{ color: "var(--label-secondary)" }}
                  >
                    Name
                  </label>
                  <input
                    id="pm-contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    maxLength={120}
                    required
                    disabled={sending}
                    value={name}
                    onChange={(e) => {
                      clearSent();
                      setName(e.target.value);
                    }}
                    placeholder="Your name"
                    className="w-full rounded-[14px] bg-[var(--bg-secondary)] px-4 py-3 text-[16px] outline-none transition-colors duration-150 placeholder:text-[var(--label-tertiary)] focus:bg-[var(--bg-input-focus)] disabled:opacity-70"
                  />
                </div>

                <div>
                  <label
                    htmlFor="pm-contact-email"
                    className="mb-1.5 block text-[13px] font-medium"
                    style={{ color: "var(--label-secondary)" }}
                  >
                    Email
                  </label>
                  <input
                    id="pm-contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    maxLength={200}
                    required
                    disabled={sending}
                    value={email}
                    onChange={(e) => {
                      clearSent();
                      setEmail(e.target.value);
                    }}
                    placeholder="you@company.com"
                    className="w-full rounded-[14px] bg-[var(--bg-secondary)] px-4 py-3 text-[16px] outline-none transition-colors duration-150 placeholder:text-[var(--label-tertiary)] focus:bg-[var(--bg-input-focus)] disabled:opacity-70"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="pm-contact-msg"
                  className="mb-1.5 block text-[13px] font-medium"
                  style={{ color: "var(--label-secondary)" }}
                >
                  Role / Project Brief
                </label>
                <textarea
                  id="pm-contact-msg"
                  name="message"
                  rows={5}
                  maxLength={4000}
                  required
                  disabled={sending}
                  value={message}
                  onChange={(e) => {
                    clearSent();
                    setMessage(e.target.value);
                  }}
                  placeholder="Tell me about the role, team, or initiative you'd like to discuss..."
                  className="w-full resize-none rounded-[14px] bg-[var(--bg-secondary)] px-4 py-3 text-[16px] leading-relaxed outline-none transition-colors duration-150 placeholder:text-[var(--label-tertiary)] focus:bg-[var(--bg-input-focus)] disabled:opacity-70"
                />
              </div>

              <button
                type="submit"
                disabled={sending}
                aria-busy={sending}
                className="tap-press inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full py-3.5 text-[15.5px] font-semibold text-white transition-[background-color,opacity,transform] duration-200 disabled:cursor-wait disabled:opacity-85"
                style={{
                  backgroundColor: sent ? "#248a3d" : "var(--accent-blue)",
                }}
              >
                {sending ? (
                  <>
                    <IOSSpinner size={16} />
                    <span>Sending...</span>
                  </>
                ) : sent ? (
                  <>
                    <Check size={16} strokeWidth={2.6} />
                    <span>Message sent</span>
                  </>
                ) : (
                  <>
                    <Send size={15} />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
