// app/lib/contacts.ts
export const EMAIL = {
  INFO: "info@skyveon.ai",
  HR:   "hr@skyveon.ai",
};

export const mailto = (to: string, subject: string, body = "") =>
  `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;