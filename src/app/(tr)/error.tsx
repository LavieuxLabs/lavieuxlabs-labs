"use client";

import RouteError from "@/components/RouteError";

export default function TurkishError({ error, retry }: { error: unknown; retry: () => void }) {
  return <RouteError error={error} retry={retry} locale="tr" />;
}
