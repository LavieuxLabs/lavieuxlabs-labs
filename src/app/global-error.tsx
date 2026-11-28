"use client";

import { useEffect } from "react";
import { CONTACT_EMAIL } from "@/lib/site";

export default function GlobalError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error("[global-error]", error);
  }, [error]);

  return (
    <html lang="tr">
      <head>
        <title>Beklenmeyen hata · Unexpected error · LavieuxLabs</title>
      </head>
      <body style={{ margin: 0, background: "#080a0f", color: "#fff", fontFamily: "Arial, sans-serif" }}>
        <main
          style={{
            boxSizing: "border-box",
            display: "flex",
            minHeight: "100vh",
            alignItems: "center",
            padding: "48px 20px",
          }}
        >
          <section style={{ width: "100%", maxWidth: 720, margin: "0 auto", borderTop: "2px solid #fff", paddingTop: 24 }}>
            <p style={{ margin: 0, color: "#9e9fa5", fontSize: 13, letterSpacing: "0.12em", textTransform: "uppercase" }}>
              Beklenmeyen hata · Unexpected error
            </p>
            <h1 style={{ margin: "16px 0 0", fontFamily: "Georgia, serif", fontSize: "clamp(36px, 7vw, 56px)", lineHeight: 1.08 }}>
              Sayfa yüklenemedi. · The page could not be loaded.
            </h1>
            <p style={{ maxWidth: 620, margin: "20px 0 0", color: "#d4d6da", fontSize: 17, lineHeight: 1.65 }}>
              Yeniden deneyin veya bize doğrudan e-posta gönderin. Try again or email us directly.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 32 }}>
              <button
                type="button"
                onClick={() => retry()}
                style={{ minHeight: 44, border: 0, borderRadius: 6, padding: "10px 20px", background: "#fff", color: "#080a0f", fontWeight: 700, cursor: "pointer" }}
              >
                Tekrar dene · Try again
              </button>
              <button
                type="button"
                onClick={() => window.location.reload()}
                style={{ minHeight: 44, border: "1px solid #5f6570", borderRadius: 6, padding: "10px 20px", background: "transparent", color: "#fff", fontWeight: 700, cursor: "pointer" }}
              >
                Yenile · Reload
              </button>
              <a href={`mailto:${CONTACT_EMAIL}`} style={{ display: "inline-flex", minHeight: 44, alignItems: "center", padding: "0 8px", color: "#fff" }}>
                {CONTACT_EMAIL}
              </a>
            </div>
          </section>
        </main>
      </body>
    </html>
  );
}
