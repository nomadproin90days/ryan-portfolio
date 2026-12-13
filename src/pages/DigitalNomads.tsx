import LeadForm from "../components/LeadForm";
import useHead from "../hooks/useHead";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, OG_IMAGE, ROUTE_META, SITE_URL } from "../lib/site";

const meta = ROUTE_META["/digital-nomads"];

export default function DigitalNomads() {
  useHead({
    title: meta.title,
    description: meta.description,
    canonical: `${SITE_URL}/digital-nomads`,
    ogImage: OG_IMAGE,
    schema: {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: meta.title,
      description: meta.description,
      url: `${SITE_URL}/digital-nomads`,
      isPartOf: { "@id": `${SITE_URL}/#website` },
    },
  });

  return (
    <article className="w-full max-w-[900px] mx-auto px-5 md:px-10 pt-12 md:pt-16 pb-20">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ember-soft mb-4">Digital Nomads</p>
      <h1 className="font-display text-4xl md:text-6xl font-bold tracking-tight leading-[1.02]">
        Moving abroad? Get paid first.
      </h1>
      <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
        Planning the move and worried the money runs out before the income starts? I&apos;ve been there.
      </p>

      <figure className="mt-8 relative aspect-[16/10] overflow-hidden rounded-3xl bg-black">
        <img
          src="/images/ryan-coast.jpg"
          alt="Ryan Christmas on the coast of Puerto Escondido"
          className="absolute inset-0 h-full w-full object-cover"
        />
      </figure>

      <section className="mt-14" aria-labelledby="story-heading">
        <h2 id="story-heading" className="font-display text-3xl font-bold tracking-tight">My story, short version</h2>
        <div className="mt-4 space-y-4 text-muted-foreground leading-relaxed">
          <p>I&apos;ve worked remotely since 2019. After moving abroad, I built an agency doing $8,000–$10,000 a month.</p>
          <p>In August 2022 I lost it. I hit $0, living in a hostel abroad, with my permits about to expire. I rebuilt from scratch, one real remote gig at a time.</p>
          <p>I&apos;m not a guru. I&apos;m a guy who hit $0 in a hostel abroad and rebuilt it with real gigs.</p>
        </div>
      </section>

      <section id="free-pdf" className="mt-14 rounded-3xl border border-ember/40 bg-ember/10 p-6 md:p-8 scroll-mt-32" aria-labelledby="pdf-heading">
        <h2 id="pdf-heading" className="font-display text-3xl font-bold tracking-tight">Free download</h2>
        <p className="mt-4 text-lg leading-relaxed">
          How I Got Paid After Landing Abroad With $0 — the 7 remote gigs I actually used
        </p>
        <div className="mt-6 max-w-md">
          <LeadForm
            id="free-pdf-form"
            formName="Free PDF"
            subject="Free PDF request"
            submitLabel="Email me the PDF"
            successMessage="Thanks! I'll email you the PDF."
            showPdfDownload
          />
        </div>
      </section>

      <section className="mt-14" aria-labelledby="move-heading">
        <h2 id="move-heading" className="font-display text-3xl font-bold tracking-tight">Want help figuring out your next move?</h2>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          DM &ldquo;MOVE&rdquo; to {INSTAGRAM_HANDLE}.
        </p>
        <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="btn-ember mt-6">
          DM &ldquo;MOVE&rdquo; on Instagram
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </section>
    </article>
  );
}
