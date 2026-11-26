"use client";

import { Phone } from "lucide-react";

export function CallButton() {
  return (
    <a
      href="tel:+16097032115"
      onClick={() => window.gtag?.("event", "call_click", { event_category: "storm_page" })}
      className="inline-flex items-center gap-2 rounded-lg bg-[#d4600f] hover:bg-[#b54e0a] text-white font-semibold px-6 py-3.5 text-base shadow-lg"
    >
      <Phone className="h-4 w-4" />
      Call (609) 703-2115
    </a>
  );
}

export function BeforeCleanup() {
  return (
    <div className="rounded-2xl border border-amber-300 bg-amber-50 p-5 text-slate-800">
      Photograph damage before cleanup for your insurance records, and check your town&apos;s rules on curbside debris pickup and permits.
    </div>
  );
}

export function Hours() {
  return (
    <p className="mt-4 text-sm text-white/80">
      Mon to Sat, 7am to 7pm. Call before noon and we&apos;ll often come today.
    </p>
  );
}
