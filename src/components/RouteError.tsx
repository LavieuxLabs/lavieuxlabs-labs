"use client";

import { useEffect } from "react";
import { CONTACT_EMAIL } from "@/lib/site";
import type { Locale } from "@/i18n/config";

const copy = {
  tr: {
    eyebrow: "Beklenmeyen hata",
    title: "Bu sayfa şu anda yüklenemedi.",
    body: "Geçici bir sorun olabilir. Önce yeniden deneyin; sorun sürerse sayfayı yenileyin veya bize doğrudan e-posta gönderin.",
    retry: "Tekrar dene",
    reload: "Sayfayı yenile",
    email: "E-posta gönder",
  },
  en: {
    eyebrow: "Unexpected error",
    title: "This page could not be loaded.",
    body: "The problem may be temporary. Try again first; if it continues, reload the page or email us directly.",
    retry: "Try again",
    reload: "Reload page",
    email: "Send email",
  },
} as const;

export default function RouteError({ error, retry, locale }: { error: unknown; retry: () => void; locale: Locale }) {
  const c = copy[locale];

  useEffect(() => {
    console.error("[route-error]", error);
  }, [error]);

  return (
    <main id="main" className="surface-paper flex flex-1 items-center bg-paper px-4 py-28 text-ink sm:px-6 lg:px-8">
      <section aria-labelledby="error-title" className="mx-auto w-full max-w-2xl border-t-2 border-ink pt-6">
        <p className="text-[13px] font-semibold tracking-[0.12em] text-ink-3 uppercase">{c.eyebrow}</p>
        <h1 id="error-title" className="mt-3 font-serif text-[36px] leading-[1.08] font-medium tracking-[-0.02em] sm:text-[48px]">
          {c.title}
        </h1>
        <p className="mt-5 max-w-[60ch] text-[17px] leading-[1.65] text-ink-2">{c.body}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <button
            type="button"
            onClick={() => retry()}
            className="inline-flex min-h-11 items-center justify-center rounded-md bg-ink px-5 py-2.5 text-[15px] font-semibold text-paper hover:bg-ink/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            {c.retry}
          </button>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="inline-flex min-h-11 items-center justify-center rounded-md border border-ink/30 px-5 py-2.5 text-[15px] font-semibold text-ink hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            {c.reload}
          </button>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="inline-flex min-h-11 items-center justify-center px-2 py-2.5 text-[15px] font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            {c.email}
          </a>
        </div>
      </section>
    </main>
  );
}
