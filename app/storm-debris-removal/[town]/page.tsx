import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/site/Navbar";
import Contact from "@/components/site/Contact";
import Footer from "@/components/site/Footer";
import { BeforeCleanup, CallButton, Hours } from "@/components/site/StormParts";
import { STORM_TOWNS, stormHeading, stormTitle } from "@/lib/storm-towns";
import { SITE_URL, stormServiceSchema } from "@/lib/storm-schema";

type Props = { params: Promise<{ town: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return STORM_TOWNS.map((t) => ({ town: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { town: slug } = await params;
  const town = STORM_TOWNS.find((t) => t.slug === slug);
  if (!town) return {};

  const title = stormTitle(town);
  const url = `${SITE_URL}/storm-debris-removal/${town.slug}`;

  return {
    title: { absolute: title },
    description: town.description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: town.description,
      url,
      siteName: "Ocean County Junk Removal",
      locale: "en_US",
      type: "website",
    },
  };
}

export default async function StormTownPage({ params }: Props) {
  const { town: slug } = await params;
  const index = STORM_TOWNS.findIndex((t) => t.slug === slug);
  if (index === -1) notFound();
  const town = STORM_TOWNS[index];

  // Neighbors in list order, wrapping around, so every town page gets inbound links
  const nearby = [1, 2, 3, 4].map(
    (step) => STORM_TOWNS[(index + step) % STORM_TOWNS.length],
  );

  // Rotate wording so neighboring pages do not open the same way
  const v = index % 3;
  const opener = [
    `For storm debris cleanup ${town.name} property owners can arrange by phone, we load it and haul it away.`,
    `We handle storm debris cleanup ${town.name} homes and businesses need once it is safe to work.`,
    `Call us about storm debris cleanup ${town.name} jobs, from a single pile to a full truckload.`,
  ][v];
  const faqs = [
    ...town.faqs,
    {
      q: [
        `How do I book storm debris removal ${town.name} pickups?`,
        `Who handles storm debris removal ${town.name} residents need?`,
        `What should I tell you about a storm debris removal ${town.name} job?`,
      ][v],
      a: `Call (609) 703-2115 with your address, what was damaged and where it is sitting. We are open Mon to Sat, 7am to 7pm.${town.nickname ? ` Calling it ${town.nickname} is fine, we know the area.` : ""}`,
    },
  ];

  const jsonLd = stormServiceSchema({
    path: `/storm-debris-removal/${town.slug}`,
    name: `Storm Debris Removal ${town.name}, NJ`,
    description: town.description,
    area: { "@type": "Place", name: `${town.name}, NJ` },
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
            {stormHeading(town)}
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/80">
            {town.intro} {opener}
            {town.nickname ? ` That includes everything locals mean by ${town.nickname}.` : ""}
          </p>
          <div className="mt-8">
            <CallButton />
            <Hours />
          </div>
        </div>
      </section>

      <section id="services" className="py-20 bg-slate-50">
        <div className="container-tight max-w-3xl">
          {town.lbi && (
            <div className="mb-12">
              <h2 className="text-3xl font-bold tracking-tight text-slate-900">Storm debris cleanup LBI</h2>
              <p className="mt-4 text-slate-600">
                {town.name} is one of the Long Beach Island towns we serve. Check road and bridge conditions, then tell us where the debris is.
              </p>
            </div>
          )}
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">{town.debrisHeading}</h2>
          <ul className="mt-6 list-disc space-y-2 pl-5 text-slate-700">
            {town.debris.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
          <p className="mt-6 text-slate-600 leading-relaxed">{town.localNote}</p>
          <h2 className="mt-14 text-2xl font-bold tracking-tight text-slate-900">
            Yard debris and tree limb pickup {town.name}
          </h2>
          <p className="mt-4 text-slate-600">
            We load fallen limbs, brush and bagged yard waste. Standing trees and anything near power lines need a tree service or the utility first.
          </p>

          <h2 className="mt-14 text-2xl font-bold tracking-tight text-slate-900">
            Flood damage junk removal {town.name}
          </h2>
          <p className="mt-4 text-slate-600">
            Wet furniture, carpet, drywall and appliances can go out in the same visit once the area is safe to enter.
          </p>

          <div className="mt-8">
            <BeforeCleanup />
          </div>

          <h2 className="mt-14 text-2xl font-bold tracking-tight text-slate-900">
            {town.name} storm cleanup FAQ
          </h2>
          <div className="mt-6 space-y-4">
            {faqs.map((f) => (
              <div key={f.q} className="rounded-2xl border border-slate-200 bg-white p-5">
                <h3 className="font-semibold text-slate-900">{f.q}</h3>
                <p className="mt-2 text-sm text-slate-600">{f.a}</p>
              </div>
            ))}
          </div>

          <nav aria-label="Related pages" className="mt-14 text-sm">
            <ul className="flex flex-wrap gap-x-6 gap-y-3 font-semibold text-brand-600">
              {town.junkPage && (
                <li><Link href={town.junkPage.href} className="underline">{town.junkPage.label}</Link></li>
              )}
              <li><Link href="/storm-debris-removal" className="underline">All storm debris removal</Link></li>
              <li><Link href="/" className="underline">Ocean County junk removal</Link></li>
              {nearby.map((t) => (
                <li key={t.slug}>
                  <Link href={`/storm-debris-removal/${t.slug}`} className="underline">
                    {t.name} storm cleanup
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      <Contact />
      <Footer />
    </>
  );
}
