import { motion } from "motion/react";
import { Link } from "react-router";
import BookCall from "../components/BookCall";
import useHead from "../hooks/useHead";
import { OG_IMAGE, ROUTE_META, SITE_URL } from "../lib/site";

const home = ROUTE_META["/"];

const fit = [
  "You run a home service business, leads come in, and nobody follows up fast enough.",
  "You run an agency and want to take on more clients without hiring.",
  "You or your clients don't have time to answer everyone who reaches out.",
  "Your website, Google Business Profile or reviews (or your clients') look outdated.",
  "You keep saying \"I should be posting\" and never do.",
  "You don't have anyone you trust to run it all.",
];

const problems = [
  {
    title: "Stop losing leads you paid for.",
    problem: "Leads slipping through the cracks",
    body: "I set up speed-to-lead, follow-up and the CRM, for your business or your agency's clients, so every new enquiry gets a fast reply and a real follow-up.",
    proof: "Proof: about $98K in phone sales closed from warm leads.",
  },
  {
    title: "Every lead gets an answer.",
    problem: "No time to answer everyone",
    body: "I handle appointment setting and customer engagement, so every enquiry gets a reply and a booked next step without you or your team chasing it.",
  },
  {
    title: "Look as good as you work.",
    problem: "Outdated online presence",
    body: "I update websites, Google Business Profiles and reviews, for home service businesses and agency clients, so people who look them up find them and trust what they see.",
  },
  {
    title: "Your calls become content.",
    problem: "\"I should be posting but won't\"",
    body: "I cut short clips from recorded calls and talks, so you or your clients show up online without filming anything new.",
  },
  {
    title: "Someone you can hand it to.",
    problem: "No one to trust to run it",
    body: "I run the operations, client success and onboarding side, so an owner can stop juggling it, and an agency can take on more clients without hiring.",
  },
];

const projects = [
  {
    to: "/case-studies/clarity",
    label: "AI Implementation",
    title: "Sales Co-pilot & Client Portal",
    desc: "For a residential construction and remodelling firm: recorded sales calls turned into scopes of work, estimates and rep scoring, plus a live client portal and an event-driven operations monitor.",
    metric: "3",
    metricLabel: "Systems In Production",
    external: false,
  },
  {
    to: "/case-studies/contractors",
    label: "CRM Automation",
    title: "Contractors CRM Network",
    desc: "Automated workflows and centralized snapshot deployment across 184 sub-accounts.",
    metric: "184",
    metricLabel: "Trade Businesses",
    external: false,
  },
  {
    to: "/case-studies/healthcare",
    label: "Compliance Infrastructure",
    title: "Medical Compliance Scaling",
    desc: "Automated SMS registration and secure data pipeline routing for HIPAA-aware systems.",
    metric: "800+",
    metricLabel: "Clinics Migrated",
    external: false,
  },
  {
    to: "/case-studies/csm-operations",
    label: "Retention & Expansion Ops",
    title: "Client Success Ops, Automated",
    desc: "A contract CSM engagement rebuilt as a command-line system: preflight health checks, multi-account inbox triage, dashboard scraping and logging, and a single-SKU upsell engine.",
    metric: "6",
    metricLabel: "Ops CLIs Shipped",
    external: false,
  },
  {
    to: "https://gbp-sop-deploy.vercel.app",
    label: "Operations SOP",
    title: "Google Business Profile Fix SOP",
    desc: "Authored the company-wide standard operating procedure for GBP verification, suspension appeals, and video verification. Adopted by leadership and used across all CSM teams.",
    metric: "100+",
    metricLabel: "Profiles Processed",
    external: true,
  },
];

export default function Home() {
  useHead({
    title: home.title,
    description: home.description,
    canonical: `${SITE_URL}/`,
    ogImage: OG_IMAGE,
  });

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="w-full">
      <section className="w-full max-w-[1400px] mx-auto px-5 md:px-10 pt-12 md:pt-20 pb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ember-soft mb-5">Luxetide Studio</p>
        <h1 className="font-display text-[2rem] sm:text-5xl lg:text-6xl font-bold leading-[1.02] tracking-tight text-balance max-w-5xl">
          I find the money you&apos;re already losing from leads, follow-up and visibility, then I fix it so you don&apos;t have to think about it.
        </h1>
        <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl">
          Built for home service businesses first, and the agencies that serve them.
        </p>
        <div className="mt-8">
          <BookCall />
        </div>
        <p className="mt-6 text-sm md:text-base text-muted-foreground max-w-3xl">
          Based in <strong className="text-foreground font-medium">Puerto Escondido, Oaxaca</strong>. Originally from Toronto, Canada. Working remotely across time zones since 2019.
        </p>
      </section>

      <div className="w-full max-w-[1400px] mx-auto px-5 md:px-10 mb-16">
        <figure className="grid grid-cols-1 md:grid-cols-[1.4fr_0.8fr] gap-4">
          <div className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-black">
            <img
              src="/images/ryan-coast.jpg"
              alt="Ryan Christmas with his motorcycle on the coast of Puerto Escondido at sunset"
              className="absolute inset-0 h-full w-full object-cover"
              fetchPriority="high"
            />
          </div>
          <div className="relative aspect-[4/5] md:aspect-auto overflow-hidden rounded-3xl bg-black min-h-64">
            <img
              src="/images/ryan-portrait.jpg"
              alt="Ryan Christmas on the beach in Puerto Escondido at sunset"
              className="absolute inset-0 h-full w-full object-cover object-[center_20%]"
            />
          </div>
        </figure>
      </div>

      <section className="w-full max-w-[1400px] mx-auto px-5 md:px-10 mb-24" aria-labelledby="who-heading">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ember-soft mb-4">Who I Help</p>
        <h2 id="who-heading" className="font-display text-4xl md:text-6xl font-bold tracking-tight mb-10">
          Built for home service businesses.
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <article className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8">
            <h3 className="font-display text-2xl font-semibold mb-3">Home service businesses</h3>
            <p className="text-muted-foreground leading-relaxed">
              Owners of high-ticket local service businesses who already get leads but don&apos;t follow up fast enough. Think contractors and exteriors, property maintenance, cleaning and home services, and pool and spa, where one missed lead costs thousands.
            </p>
            <div className="mt-8">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground mb-4">Proof</p>
              <figure className="max-w-[320px]">
                <video
                  controls
                  preload="none"
                  playsInline
                  poster="/images/nico-testimonial-poster.jpg"
                  className="w-full aspect-[9/16] rounded-2xl border border-white/10 bg-black object-cover"
                >
                  <source src="/video/nico-testimonial.mp4" type="video/mp4" />
                  <track
                    kind="captions"
                    src="/video/nico-testimonial.vtt"
                    srcLang="en"
                    label="English"
                    default
                  />
                </video>
                <figcaption className="mt-3 text-sm">
                  <span className="font-semibold">Niccolo &ldquo;Nico&rdquo; Defendi Cho</span>
                  <span className="block text-muted-foreground">Owner, Launch Pros LLC · 55 seconds, captions available</span>
                </figcaption>
              </figure>
            </div>
          </article>

          <article className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8">
            <h3 className="font-display text-2xl font-semibold mb-3">Also for digital marketing agencies</h3>
            <p className="text-muted-foreground leading-relaxed">
              I&apos;m the operator who handles your clients&apos; leads, follow-up, CRM setup, and customer success and onboarding, so you can take on more clients without hiring.
            </p>

            <div className="mt-8 flex flex-col gap-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">Proof</p>
              <figure id="testimonial" className="rounded-2xl border border-white/15 bg-[#1a1612] shadow-[0_20px_50px_rgba(0,0,0,0.35)] overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 bg-black/30">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" aria-hidden="true" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" aria-hidden="true" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" aria-hidden="true" />
                  <span className="ml-2 text-[11px] uppercase tracking-widest text-muted-foreground">What partners say</span>
                </div>
                <blockquote className="px-5 py-6 text-[15px] leading-relaxed">
                  <p>
                    &ldquo;Your time as the first CSM at Stone Systems on the exact same model is what we need right now. I&apos;m excited to have you take over the client side so we can keep scaling.&rdquo;
                  </p>
                </blockquote>
                <figcaption className="flex items-center gap-3 px-5 pb-5">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-ember text-ink text-xs font-bold" aria-hidden="true">RP</span>
                  <span>
                    <span className="block text-sm font-semibold">Rafael Paez</span>
                    <span className="block text-sm text-muted-foreground">Profit Agency</span>
                  </span>
                </figcaption>
              </figure>

              <div className="rounded-2xl border border-white/10 p-5">
                <p className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">Stone Systems · 2025–26</p>
                <dl className="mt-4 grid grid-cols-2 gap-4">
                  <div>
                    <dt className="text-xs text-muted-foreground">MRR under management</dt>
                    <dd className="font-display text-3xl font-bold tracking-tight">$44.7K</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-foreground">Monthly churn</dt>
                    <dd className="font-display text-3xl font-bold tracking-tight">3.4%</dd>
                  </div>
                </dl>
              </div>
            </div>
          </article>
        </div>

        <div className="mt-10">
          <h3 className="font-display text-2xl font-semibold mb-4">This is for you if:</h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {fit.map((item) => (
              <li key={item} className="rounded-2xl border border-white/10 px-4 py-3 text-sm leading-relaxed text-foreground/90">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="services" className="w-full max-w-[1400px] mx-auto px-5 md:px-10 mb-24" aria-labelledby="services-heading">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ember-soft mb-4">What I Do</p>
        <h2 id="services-heading" className="font-display text-4xl md:text-6xl font-bold tracking-tight">
          Five problems I fix for you.
        </h2>
        <p className="mt-4 text-muted-foreground max-w-2xl">For home service businesses and the agencies that serve them.</p>

        <ol className="mt-10 flex flex-col">
          {problems.map((item, index) => (
            <li key={item.title} className="grid grid-cols-1 md:grid-cols-[180px_1fr] gap-3 md:gap-10 border-t border-white/10 py-8">
              <p className="text-sm text-ember-soft font-semibold">
                {index + 1}. {item.problem}
              </p>
              <div>
                <h3 className="font-display text-2xl md:text-3xl font-semibold tracking-tight">{item.title}</h3>
                <p className="mt-3 text-muted-foreground leading-relaxed max-w-3xl">{item.body}</p>
                {item.proof && <p className="mt-3 text-sm text-foreground">{item.proof}</p>}
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm border-collapse">
            <caption className="text-left text-xs uppercase tracking-widest text-muted-foreground font-semibold mb-3">
              Results. Names withheld at client request.
            </caption>
            <thead>
              <tr className="border-b border-white/15">
                <th scope="col" className="py-3 pr-4 font-semibold">Client</th>
                <th scope="col" className="py-3 pr-4 font-semibold">Industry</th>
                <th scope="col" className="py-3 font-semibold">Result</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-white/10">
                <td className="py-3 pr-4">Name withheld</td>
                <td className="py-3 pr-4">High-ticket local services</td>
                <td className="py-3">About $98K in phone sales closed from warm leads</td>
              </tr>
              <tr className="border-b border-white/10">
                <td className="py-3 pr-4">Name withheld</td>
                <td className="py-3 pr-4">Contractors</td>
                <td className="py-3">CRM network across 184 sub-accounts</td>
              </tr>
              <tr>
                <td className="py-3 pr-4">Name withheld</td>
                <td className="py-3 pr-4">Digital marketing agency</td>
                <td className="py-3">3.4% monthly churn vs 6.3% company average</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-8">
          <BookCall />
        </div>
      </section>

      <section className="w-full max-w-[1400px] mx-auto px-5 md:px-10 mb-24">
        <div className="rounded-3xl border border-white/10 p-6 md:p-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ember-soft mb-3">Content &amp; Video</p>
            <p className="text-lg leading-relaxed max-w-3xl text-muted-foreground">
              Talking-head reels with karaoke captions and tight jumpcuts, clip editing for creator campaigns, and LuxeTide Clipper, my free on-device clipping app for Mac. An effects catalog and creator kit are coming soon.
            </p>
          </div>
          <Link to="/content" className="btn-ghost shrink-0">
            See Content &amp; Video →
          </Link>
        </div>
      </section>

      <section id="projects" className="w-full max-w-[1400px] mx-auto px-5 md:px-10 mb-24" aria-labelledby="projects-heading">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ember-soft mb-4">Case Studies</p>
        <h2 id="projects-heading" className="font-display text-4xl md:text-6xl font-bold tracking-tight mb-10">
          Systems That Scale
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project) => {
            const className = "block h-full rounded-2xl border border-white/10 bg-white/[0.03] hover:border-ember/50 transition-colors";
            const inner = (
              <>
                <div className="p-8">
                  <p className="text-xs uppercase tracking-widest text-muted-foreground font-semibold mb-5">{project.label}</p>
                  <div className="font-display text-5xl font-bold tracking-tight">{project.metric}</div>
                  <p className="text-sm text-muted-foreground mt-1">{project.metricLabel}</p>
                </div>
                <div className="p-8 border-t border-white/10">
                  <h3 className="font-display text-xl font-semibold mb-2">
                    {project.title} <span aria-hidden="true">{project.external ? "↗" : "→"}</span>
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{project.desc}</p>
                </div>
              </>
            );
            return project.external ? (
              <a key={project.title} href={project.to} target="_blank" rel="noreferrer" className={className}>
                {inner}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : (
              <Link key={project.title} to={project.to} className={className}>
                {inner}
              </Link>
            );
          })}
        </div>
      </section>

      <section id="writing" className="w-full max-w-[1400px] mx-auto px-5 md:px-10 mb-24" aria-labelledby="writing-heading">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ember-soft mb-4">Writing</p>
        <h2 id="writing-heading" className="font-display text-4xl md:text-6xl font-bold tracking-tight mb-8">
          Operating Notes
        </h2>
        <Link to="/blog/april-2026-performance" className="block rounded-3xl border border-white/10 p-8 md:p-10 hover:border-ember/50 transition-colors">
          <p className="text-xs uppercase tracking-widest text-muted-foreground font-semibold mb-4">April 2026 Performance Recap</p>
          <h3 className="font-display text-3xl md:text-4xl font-bold tracking-tight mb-4">The systems behind the book.</h3>
          <p className="text-muted-foreground max-w-2xl leading-relaxed">
            A field note from the agency month: churn held at 3.4% against a 6.3% company average, with $44.7K in monthly recurring revenue under management.
          </p>
          <span className="inline-block mt-6 text-sm font-semibold text-ember-soft">Read the recap →</span>
        </Link>
      </section>

      <section className="w-full px-5 md:px-10 py-20 bg-ember text-ink text-center">
        <h2 className="font-display text-5xl md:text-7xl font-bold tracking-tight">Let&apos;s talk.</h2>
        <p className="mt-4 text-lg max-w-xl mx-auto">
          Tell me what you&apos;re working with. I&apos;ll reply by email, or you can book a 30-minute discovery call.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <BookCall className="inline-flex items-center justify-center rounded-full bg-ink text-foreground font-semibold px-6 py-3" />
          <Link to="/contact" className="inline-flex items-center justify-center rounded-full border border-ink/30 px-6 py-3 font-semibold">
            Contact
          </Link>
        </div>
      </section>
    </motion.div>
  );
}
