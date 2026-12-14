import { Link } from "react-router";
import LeadForm from "../components/LeadForm";
import useHead from "../hooks/useHead";
import { OG_IMAGE, ROUTE_META, SITE_URL } from "../lib/site";

const meta = ROUTE_META["/content"];

export default function Content() {
  useHead({
    title: meta.title,
    description: meta.description,
    canonical: `${SITE_URL}/content`,
    ogImage: OG_IMAGE,
    schema: {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: meta.title,
      description: meta.description,
      url: `${SITE_URL}/content`,
      isPartOf: { "@id": `${SITE_URL}/#website` },
    },
  });

  return (
    <article className="w-full max-w-[900px] mx-auto px-5 md:px-10 pt-12 md:pt-16 pb-20">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ember-soft mb-4">Content &amp; Video</p>
      <h1 className="font-display text-4xl md:text-6xl font-bold tracking-tight leading-[1.02]">
        Short-form video, built like a system.
      </h1>
      <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
        I edit short-form video, and I also build the tools that make it faster. That means every cut, caption and export follows a repeatable process, so the quality holds up from the first clip to the five-hundredth.
      </p>

      <section className="mt-14" aria-labelledby="reels-heading">
        <h2 id="reels-heading" className="font-display text-3xl font-bold tracking-tight">Talking-head call reels</h2>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          I turn a recorded call, interview or monologue into a vertical reel that holds attention.
        </p>
        <ul className="mt-4 list-disc pl-5 space-y-2 text-muted-foreground">
          <li>Tight jumpcuts that remove dead air, filler words and false starts</li>
          <li>Karaoke-style captions that highlight each word as it&apos;s spoken</li>
          <li>Framing, pacing and hook structure built for 9:16 feeds</li>
          <li>Clean exports for TikTok, Instagram Reels and YouTube Shorts</li>
        </ul>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          Good fit for founders, coaches and service businesses with plenty of recorded conversations and no time to cut them.
        </p>
      </section>

      <section className="mt-14" aria-labelledby="campaigns-heading">
        <h2 id="campaigns-heading" className="font-display text-3xl font-bold tracking-tight">Clip editing for creator campaigns</h2>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          I edit clips for creator campaigns: I pull the strongest moments from long-form content and turn them into short clips that are ready to post.
        </p>
        <ul className="mt-4 list-disc pl-5 space-y-2 text-muted-foreground">
          <li>Moment selection based on what stops the scroll, not just what&apos;s loud</li>
          <li>Consistent caption style and formatting across a whole batch</li>
          <li>Each clip matched to the campaign&apos;s requirements and posting formats</li>
        </ul>
      </section>

      <section className="mt-14" aria-labelledby="clipper-heading">
        <h2 id="clipper-heading" className="font-display text-3xl font-bold tracking-tight">LuxeTide Clipper</h2>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          LuxeTide Clipper is a free, on-device alternative to OpusClip that I built as a native Mac app.
        </p>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          Drop in a long video or paste a YouTube, TikTok or Instagram link. The app finds the moments worth posting, writes title hooks and exports clips with burned-in captions. Transcription (Whisper), moment scoring (a local language model) and rendering (FFmpeg) all run on the Mac, so nothing leaves your machine and nothing is billed per minute.
        </p>
      </section>

      <section id="waitlist" className="mt-14 rounded-3xl border border-white/10 p-6 md:p-8" aria-labelledby="kit-heading">
        <h2 id="kit-heading" className="font-display text-3xl font-bold tracking-tight">Effects catalog and creator kit</h2>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          I&apos;m packaging the caption styles, effects and editing presets I use on client work into a catalog and creator kit you can use in your own edits.
        </p>
        <p className="mt-4 text-foreground font-medium">Coming soon. Want to know when it launches? Join the waitlist and I&apos;ll let you know first.</p>
        <div className="mt-6 max-w-md">
          <LeadForm
            id="creator-kit-waitlist"
            formName="Creator kit waitlist"
            subject="Creator kit waitlist"
            submitLabel="Join the waitlist"
            successMessage="You're on the list. I'll email you when the creator kit launches."
          />
        </div>
      </section>

      <section className="mt-14" aria-labelledby="work-heading">
        <h2 id="work-heading" className="font-display text-3xl font-bold tracking-tight">Work with me on video</h2>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          Have recorded content that isn&apos;t being used, or a campaign that needs clips at volume? Tell me what you&apos;re working with and I&apos;ll recommend a starting point.
        </p>
        <Link to="/contact" className="btn-ember mt-6">Start a conversation</Link>
      </section>
    </article>
  );
}
