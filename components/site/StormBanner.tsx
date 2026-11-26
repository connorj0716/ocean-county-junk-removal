"use client";

import Link from "next/link";
import { CloudLightning, Phone } from "lucide-react";

export default function StormBanner() {
  return (
    <aside aria-label="Storm cleanup" className="bg-[#d4600f] text-white">
      <div className="container-tight flex flex-col sm:flex-row items-center justify-between gap-3 py-3 text-center sm:text-left">
        <p className="flex items-center gap-2 text-sm font-semibold">
          <CloudLightning className="h-5 w-5 shrink-0" />
          <span>
            Storm Cleanup in Ocean County and LBI.{" "}
            <Link href="/storm-debris-removal" className="underline underline-offset-2">
              Storm debris removal
            </Link>
          </span>
        </p>
        <a
          href="tel:+16093845223"
          onClick={() => window.gtag?.("event", "call_click", { event_category: "storm_banner" })}
          className="inline-flex items-center gap-2 rounded-lg bg-white text-[#0f2580] font-bold px-4 py-2 text-sm whitespace-nowrap"
        >
          <Phone className="h-4 w-4" />
          Call (609) 384-5223
        </a>
      </div>
    </aside>
  );
}
