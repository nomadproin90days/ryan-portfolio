import { Link } from "react-router";
import BookCall from "../components/BookCall";
import useHead from "../hooks/useHead";
import { OG_IMAGE, ROUTE_META, SITE_URL } from "../lib/site";

const meta = ROUTE_META["/about"];

const now = [
  ["Lead generation and follow-up", "GHL funnels, forms, SMS and email nurture, and fast speed-to-lead."],
  ["Customer engagement and live outreach", "Phone-based lead engagement and qualification. I warm leads and hand them to sales reps."],
  ["CRM setup and management", "GHL sub-accounts, pipelines, automations and snapshots, including a 184-sub-account contractors network."],
  ["Client success and retention", "#1 CSM on a 138-client book, with 3.4% monthly churn."],
  ["AI workflows and agents", "A sales co-pilot, client success ops tools and LuxeTide Clipper."],
  ["Content and video", "Short-form editing and the tools behind it."],
];

export default function About() {
  useHead({
    title: meta.title,
    description: meta.description,
    canonical: `${SITE_URL}/about`,
    ogImage: OG_IMAGE,
    schema: {
      "@context": "https://schema.org",
      "@type": "ProfilePage",
      name: meta.title,
      description: meta.description,
      url: `${SITE_URL}/about`,
      mainEntity: { "@id": `${SITE_URL}/#person` },
    },
  });

  return (
    <article className="w-full max-w-[1100px] mx-auto px-5 md:px-10 pt-12 md:pt-16 pb-20">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ember-soft mb-4">About</p>
      <h1 className="font-display text-4xl md:text-6xl font-bold tracking-tight leading-[1.02] text-balance">
        I&apos;ve run the client book. Now I build the systems behind it.
      </h1>
      <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-3xl">
        I&apos;m Ryan Christmas. I help service businesses generate leads, engage their customers, manage their CRM and keep their clients, using GoHighLevel automations, AI agents and operations systems. I work from Puerto Escondido, Oaxaca, Mexico, and I&apos;ve worked remotely with clients across time zones since 2019.
      </p>

      <figure className="mt-10 grid grid-cols-1 md:grid-cols-[280px_1fr] gap-4">
        <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-black">
          <img
            src="/images/ryan-portrait.jpg"
            alt="Ryan Christmas on the beach in Puerto Escondido"
            className="absolute inset-0 h-full w-full object-cover object-[center_15%]"
          />
        </div>
        <div className="relative min-h-56 overflow-hidden rounded-3xl bg-black">
          <img
            src="/images/ryan-coast.jpg"
            alt="Ryan Christmas on the Puerto Escondido coast at sunset"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
      </figure>

      <section className="mt-16" aria-labelledby="started-heading">
        <h2 id="started-heading" className="font-display text-3xl md:text-4xl font-bold tracking-tight">Where I started</h2>
        <div className="mt-4 space-y-4 text-muted-foreground leading-relaxed max-w-3xl">
          <p>I&apos;m Canadian, originally from Toronto, and I&apos;ve worked remotely since 2019. After moving abroad, I built and ran my own agency.</p>
          <p>Later I rebuilt my business from the ground up. That taught me what actually keeps a service business growing: leads that get answered, follow-up that happens, and an online presence people trust.</p>
        </div>
      </section>

      <section className="mt-14" aria-labelledby="rebuilt-heading">
        <h2 id="rebuilt-heading" className="font-display text-3xl md:text-4xl font-bold tracking-tight">How I rebuilt</h2>
        <div className="mt-4 space-y-4 text-muted-foreground leading-relaxed max-w-3xl">
          <p>I went back to the work I knew best: looking after clients and selling. I&apos;ve now spent five years in client success and sales, and more than 14 months hands-on inside GoHighLevel across agencies.</p>
          <p>At my most recent agency I managed the largest client book in the company: 138 active accounts and $44.7K in monthly recurring revenue. I held monthly churn at 3.4% against a company average of 6.3%, and I finished #1 on the CSM leaderboard for MRR, upsells and commission.</p>
          <p>I didn&apos;t get there by working longer hours. I got there by building the systems that made a book that size manageable: health checks that run before the first client call, inbox triage across multiple CRM accounts, an upsell engine driven by real buying signals, and standard operating procedures the whole team adopted.</p>
        </div>
      </section>

      <section className="mt-14" aria-labelledby="now-heading">
        <h2 id="now-heading" className="font-display text-3xl md:text-4xl font-bold tracking-tight">What I do now</h2>
        <ul className="mt-6 flex flex-col">
          {now.map(([title, body]) => (
            <li key={title} className="border-t border-white/10 py-5">
              <h3 className="font-semibold">{title}</h3>
              <p className="mt-1 text-muted-foreground leading-relaxed">{body}</p>
              {title === "Content and video" && (
                <Link to="/content" className="btn-ghost mt-2 text-sm">See Content &amp; Video →</Link>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-14" aria-labelledby="work-heading">
        <h2 id="work-heading" className="font-display text-3xl md:text-4xl font-bold tracking-tight">How I work</h2>
        <ul className="mt-6 space-y-5 max-w-3xl">
          <li>
            <h3 className="font-semibold">I start with the diagnosis.</h3>
            <p className="mt-1 text-muted-foreground leading-relaxed">Most churn and most broken workflows trace back to one or two operational defects. I find them first and then propose the fix.</p>
          </li>
          <li>
            <h3 className="font-semibold">I build for the person who runs it after me.</h3>
            <p className="mt-1 text-muted-foreground leading-relaxed">Configuration lives apart from the engine, every step is documented, and rollback is planned before launch.</p>
          </li>
          <li>
            <h3 className="font-semibold">I tell you what I don&apos;t know.</h3>
            <p className="mt-1 text-muted-foreground leading-relaxed">If I&apos;m not sure, I&apos;ll say so and go find out. I don&apos;t bluff.</p>
          </li>
        </ul>
      </section>

      <section className="mt-14" aria-labelledby="why-heading">
        <h2 id="why-heading" className="font-display text-3xl md:text-4xl font-bold tracking-tight">Why it matters to you</h2>
        <p className="mt-4 text-muted-foreground leading-relaxed max-w-3xl">
          I&apos;ve been the person answering the client&apos;s call, and I&apos;ve also been the one building the system behind it. So when I build something for your team, it&apos;s designed around how client work actually goes day to day, not around a demo.
        </p>
        <dl className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-2xl border border-white/10 p-4">
            <dt className="text-xs uppercase tracking-widest text-muted-foreground">Based in</dt>
            <dd className="mt-2 font-medium">Puerto Escondido, Oaxaca, Mexico</dd>
          </div>
          <div className="rounded-2xl border border-white/10 p-4">
            <dt className="text-xs uppercase tracking-widest text-muted-foreground">Working remotely since</dt>
            <dd className="mt-2 font-medium">2019</dd>
          </div>
          <div className="rounded-2xl border border-white/10 p-4">
            <dt className="text-xs uppercase tracking-widest text-muted-foreground">Availability</dt>
            <dd className="mt-2 font-medium">Open to contract work</dd>
          </div>
        </dl>
        <div className="mt-8 flex flex-col sm:flex-row gap-4 sm:items-center">
          <BookCall />
          <Link to="/#projects" className="btn-ghost">See the case studies</Link>
        </div>
      </section>
    </article>
  );
}
