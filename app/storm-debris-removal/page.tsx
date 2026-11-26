import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/site/Navbar";
import Contact from "@/components/site/Contact";
import Footer from "@/components/site/Footer";
import { BeforeCleanup, CallButton, Hours } from "@/components/site/StormParts";
import { STORM_TOWNS } from "@/lib/storm-towns";
import { SITE_URL, stormServiceSchema } from "@/lib/storm-schema";

const TITLE = "Storm Debris Removal & Storm Cleanup | Ocean County NJ";
const DESCRIPTION =
  "Storm debris removal in Ocean County and LBI: fallen limbs, flood debris, water damaged furniture, fencing and siding hauled. Call (609) 384-5223.";
const URL = `${SITE_URL}/storm-debris-removal`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    siteName: "Ocean County Junk Removal",
    locale: "en_US",
    type: "website",
  },
};

const SECTIONS = [
  {
    title: "Fallen tree and limb removal",
    desc: "Downed branches, cut tree sections, brush and yard debris loaded and hauled. Standing or leaning trees and anything near power lines need a tree service or the utility first.",
  },
  {
    title: "Flood debris removal",
    desc: "Items ruined by bay, river or rain water, cleared from garages, basements, sheds and ground-level rooms once the area is safe to enter.",
  },
  {
    title: "Water damaged furniture removal",
    desc: "Soaked couches, mattresses, dressers, rugs, carpet and padding carried out of the house so you do not have to drag them to the curb.",
  },
  {
    title: "Wet drywall and insulation",
    desc: "Torn-out drywall, insulation, flooring and trim hauled away while your repairs move forward.",
  },
  {
    title: "Fence, shed, roofing and siding debris",
    desc: "Broken fence panels, collapsed shed material, loose shingles, siding and decking picked up and taken off your property.",
  },
  {
    title: "Hurricane and nor'easter debris removal",
    desc: "Curbside and on-property debris removal after coastal storms. We load the truck, so there is no dumpster to rent.",
  },
];

const FAQS = [
  {
    q: "What does storm debris cleanup include?",
    a: "Fallen limbs, fencing, shed, roofing and siding debris, plus wet furniture, carpet, drywall and insulation.",
  },
  {
    q: "Do you offer junk removal after a storm across Ocean County?",
    a: "Yes, from mainland towns to the Jersey Shore barrier islands. Call (609) 384-5223, Mon to Sat, 7am to 7pm.",
  },
  {
    q: "Do I need a dumpster for flood debris removal?",
    a: "No. We load our truck and haul the debris away.",
  },
];

export default function StormDebrisPage() {
  const jsonLd = stormServiceSchema({
    path: "/storm-debris-removal",
    name: "Storm Debris Removal in Ocean County, NJ",
    description: DESCRIPTION,
    area: { "@type": "AdministrativeArea", name: "Ocean County, NJ" },
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />

      <section className="bg-[#0f2580] text-white">
        <div className="container-tight py-20 lg:py-24">
          <h1 className="max-w-3xl text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.1]">
            Storm Debris Removal in Ocean County and the Jersey Shore
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/80">
            We do storm debris cleanup for homes and businesses on the mainland, along Barnegat Bay and on LBI. If you need junk removal after a storm, show us what has to go and our crew does the lifting.
          </p>
          <div className="mt-8">
            <CallButton />
            <Hours />
          </div>
        </div>
      </section>

      <section id="services" className="py-20 bg-slate-50">
        <div className="container-tight">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">
            Storm cleanup: what we haul
          </h2>
          <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SECTIONS.map((s) => (
              <article key={s.title} className="bg-white rounded-2xl border border-slate-200 p-6">
                <h3 className="text-lg font-semibold text-slate-900">{s.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{s.desc}</p>
              </article>
            ))}
          </div>
          <div className="mt-10">
            <BeforeCleanup />
          </div>

          <h2 className="mt-14 text-2xl font-bold tracking-tight text-slate-900">Storm cleanup FAQ</h2>
          <div className="mt-6 grid md:grid-cols-3 gap-5">
            {FAQS.map((f) => (
              <div key={f.q} className="rounded-2xl border border-slate-200 bg-white p-5">
                <h3 className="font-semibold text-slate-900">{f.q}</h3>
                <p className="mt-2 text-sm text-slate-600">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="areas" className="py-20 bg-slate-900 text-white">
        <div className="container-tight">
          <h2 className="text-3xl font-bold tracking-tight">Storm cleanup by town</h2>
          <p className="mt-4 text-slate-300">
            Barrier island and bayside towns are listed first. For everyday hauling, see our{" "}
            <Link href="/" className="underline">Ocean County junk removal</Link> home page.
          </p>
          <ul className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2.5">
            {STORM_TOWNS.map((t) => (
              <li key={t.slug}>
                <Link
                  href={`/storm-debris-removal/${t.slug}`}
                  className="block h-full rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 px-3 py-2.5 text-sm"
                >
                  {t.name} storm debris
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Contact />
      <Footer />
    </>
  );
}
