"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { useClientValue } from "@/lib/useClientValue";
import type { Locale } from "@/i18n/config";

const CommandPalette = dynamic(() => import("@/components/CommandPalette"), {
  ssr: false,
  loading: () => <span aria-hidden="true" className="hidden h-8 w-[74px] lg:inline-flex" />,
});

const labels: Record<Locale, string> = { tr: "Hızlı geçiş", en: "Quick jump" };

/** Keeps the palette and its search index out of the shared route bundle until the first explicit use. */
export default function DeferredCommandPalette({ locale, tone }: { locale: Locale; tone: "dark" | "paper" }) {
  const [activate, setActivate] = useState(false);
  const isMac = useClientValue(() => /Mac|iPhone|iPad/i.test(navigator.userAgent), false);

  useEffect(() => {
    if (activate) return;
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setActivate(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activate]);

  if (activate) return <CommandPalette locale={locale} tone={tone} initialOpen />;

  return (
    <button
      type="button"
      onClick={() => setActivate(true)}
      aria-label={labels[locale]}
      aria-keyshortcuts="Meta+K Control+K"
      className={`hidden items-center gap-2 rounded-lg border px-2.5 py-1.5 text-[12px] transition-colors duration-150 ease-out lg:inline-flex ${
        tone === "paper"
          ? "border-rule bg-paper text-ink-3 hover:border-ink/30 hover:text-ink"
          : "border-hairline text-white/60 hover:bg-white/[0.04] hover:text-white"
      }`}
    >
      <Search className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
      <kbd className="font-sans tabular-nums">{isMac ? "⌘K" : "Ctrl K"}</kbd>
    </button>
  );
}
