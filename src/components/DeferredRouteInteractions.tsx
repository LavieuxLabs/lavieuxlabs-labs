"use client";

import dynamic from "next/dynamic";
import type { Locale } from "@/i18n/config";

const ContactExperienceFromParams = dynamic(
  () => import("@/components/ContactExperience").then((module) => module.ContactExperienceFromParams),
  {
    ssr: false,
    loading: () => <div aria-busy="true" className="mx-auto min-h-[32rem] max-w-7xl px-4 sm:px-6 lg:px-8" />,
  },
);

const PharmaCapsule = dynamic(() => import("@/components/PharmaCapsule"), {
  ssr: false,
  loading: () => <div aria-busy="true" className="min-h-[32rem]" />,
});

const QtSimulator = dynamic(() => import("@/components/QtSimulator"), {
  ssr: false,
  loading: () => <div aria-busy="true" className="min-h-80" />,
});

const ClaimSimulator = dynamic(() => import("@/components/ClaimSimulator"), {
  ssr: false,
  loading: () => <div aria-busy="true" className="min-h-96" />,
});

export function DeferredContactExperience({ locale }: { locale: Locale }) {
  return <ContactExperienceFromParams locale={locale} tone="paper" />;
}

export function DeferredPharmaCapsule({ locale }: { locale: Locale }) {
  return <PharmaCapsule locale={locale} layout="workspace" />;
}

export function DeferredQtSimulator({ locale }: { locale: Locale }) {
  return <QtSimulator locale={locale} />;
}

export function DeferredClaimSimulator({ locale }: { locale: Locale }) {
  return <ClaimSimulator locale={locale} />;
}
