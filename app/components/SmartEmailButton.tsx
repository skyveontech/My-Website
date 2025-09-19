// app/components/SmartEmailButton.tsx
"use client";

import { useState } from "react";

type Props = {
  to: string;                 // e.g. "info@skyveon.ai" or "hr@skyveon.ai"
  label?: string;             // Button text (default: "Email Us")
  subject?: string;
  body?: string;
  className?: string;         // Tailwind classes for the main button
};

export default function SmartEmailButton({
  to,
  label = "Email Us",
  subject = "",
  body = "",
  className = "rounded-xl bg-gradient-to-r from-brand to-brand-secondary px-4 py-2 text-sm font-semibold text-white hover:brightness-105 active:brightness-95 transition shadow-sm",
}: Props) {
  const [show, setShow] = useState(false);

  const enc = (s: string) => encodeURIComponent(s);
  const bodyCRLF = body.replace(/\n/g, "%0D%0A"); // preserve line breaks for webmail

  const mailto = `mailto:${to}?subject=${enc(subject)}&body=${enc(body)}`;
  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${enc(to)}&su=${enc(subject)}&body=${bodyCRLF}`;
  const outlook = `https://outlook.office.com/mail/deeplink/compose?to=${enc(to)}&subject=${enc(subject)}&body=${bodyCRLF}`;
  const yahoo = `https://compose.mail.yahoo.com/?to=${enc(to)}&subject=${enc(subject)}&body=${bodyCRLF}`;

  const tryMailto = () => {
    // 1) Try default mail app
    window.location.href = mailto;
    // 2) Reveal webmail fallbacks shortly after (in case nothing opened)
    window.setTimeout(() => setShow(true), 800);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(to);
      alert(`Email copied: ${to}`);
    } catch {
      // Final fallback
      prompt("Copy this email address:", to);
    }
  };

  return (
    <>
      <button onClick={tryMailto} className={className} aria-label={label}>
        {label}
      </button>

      {show && (
        <div
          className="fixed inset-0 z-[1000] flex items-start justify-center bg-black/40 p-4 pt-[80px]"
          role="dialog"
          aria-modal="true"
          onClick={() => setShow(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white p-4 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-semibold mb-2">Email us</h3>
            <p className="text-sm text-gray-600 mb-3">
              If your mail app didn’t open, choose one of these:
            </p>

            <div className="grid gap-2">
              <a
                className="rounded-lg border px-3 py-2 text-center hover:bg-gray-50"
                href={gmail}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open in Gmail (web)
              </a>
              <a
                className="rounded-lg border px-3 py-2 text-center hover:bg-gray-50"
                href={outlook}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open in Outlook (web)
              </a>
              <a
                className="rounded-lg border px-3 py-2 text-center hover:bg-gray-50"
                href={yahoo}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open in Yahoo Mail (web)
              </a>
              <button
                className="rounded-lg border px-3 py-2 hover:bg-gray-50"
                onClick={copyEmail}
              >
                Copy email: {to}
              </button>
            </div>

            <button
              className="mt-3 text-sm text-gray-500 hover:underline"
              onClick={() => setShow(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}