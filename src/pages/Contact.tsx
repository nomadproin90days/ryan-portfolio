import { Link } from "react-router";
import LeadForm from "../components/LeadForm";
import useHead from "../hooks/useHead";
import { BOOKING_URL, EMAIL, GITHUB_URL, LINKEDIN_URL, OG_IMAGE, ROUTE_META, SITE_URL } from "../lib/site";

const meta = ROUTE_META["/contact"];

export default function Contact() {
  useHead({
    title: meta.title,
    description: meta.description,
    canonical: `${SITE_URL}/contact`,
    ogImage: OG_IMAGE,
    schema: {
      "@context": "https://schema.org",
      "@type": "ContactPage",
      name: meta.title,
      description: meta.description,
      url: `${SITE_URL}/contact`,
    },
  });

  return (
    <article className="w-full max-w-[1100px] mx-auto px-5 md:px-10 pt-12 md:pt-16 pb-20">
      <Link to="/" className="text-sm text-muted-foreground hover:text-foreground">← Back home</Link>
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ember-soft mt-8 mb-4">Contact</p>
      <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tight">Let&apos;s talk.</h1>
      <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-3xl">
        Whether you need more leads and faster follow-up, a CRM that actually runs your pipeline, help keeping your clients, an AI agent working inside your operations, or short-form video from content you&apos;ve already recorded, tell me what you&apos;re working with.
      </p>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div>
          <dl className="space-y-5 text-sm">
            <div>
              <dt className="text-[11px] uppercase tracking-widest text-muted-foreground font-semibold">Email</dt>
              <dd className="mt-1 text-xl">
                <a className="hover:text-ember-soft" href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-widest text-muted-foreground font-semibold">Based in</dt>
              <dd className="mt-1 text-foreground/90">Puerto Escondido, Oaxaca, Mexico (working remotely across time zones since 2019)</dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-widest text-muted-foreground font-semibold">LinkedIn</dt>
              <dd className="mt-1">
                <a className="underline underline-offset-2" href={LINKEDIN_URL} target="_blank" rel="noreferrer">
                  linkedin.com/in/ryan-christmas-874845363
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-widest text-muted-foreground font-semibold">GitHub</dt>
              <dd className="mt-1">
                <a className="underline underline-offset-2" href={GITHUB_URL} target="_blank" rel="noreferrer">
                  github.com/nomadproin90days
                </a>
              </dd>
            </div>
          </dl>

          <div className="mt-10 max-w-md">
            <LeadForm
              id="contact-form"
              formName="Contact"
              subject="Website contact"
              submitLabel="Send message"
              successMessage="Message sent. I'll reply by email."
              messageLabel="What do you need help with?"
            />
          </div>
        </div>

        <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-4 md:p-6 min-h-[640px] flex flex-col" aria-labelledby="book-heading">
          <h2 id="book-heading" className="font-display text-2xl font-bold px-2 pt-2">Prefer to talk it through?</h2>
          <p className="text-sm text-muted-foreground px-2 pb-4 mt-2">Book a 30-minute discovery call below.</p>
          <iframe
            src={BOOKING_URL}
            title="Book a 30-minute discovery call"
            className="w-full flex-1 min-h-[560px] rounded-2xl border-0 bg-white"
          />
        </section>
      </div>
    </article>
  );
}
