const videos = [
  {
    src: "https://drive.google.com/file/d/1zV3c81R3YVsprdKmFlgTVjeYFUl1FFLO/preview",
    title: "Jorge Zamora on his new ZZ Quality Inspections website",
    heading: "Jorge on his new website",
    meta: "Jorge Zamora · ZZ Quality Inspections · 31 seconds",
  },
  {
    src: "https://drive.google.com/file/d/1sqYLS5eeHL3axkabGSfUxTwD6UJ8Clgd/preview",
    title: "Ryan walking Jorge through how his website got indexed by Google",
    heading: "How his site got found on Google",
    meta: "Walking Jorge through crawling, indexing and his first traffic · 38 seconds",
  },
];

export default function ClientRelationships() {
  return (
    <section id="clients" className="w-full max-w-[1400px] mx-auto px-5 md:px-10 mb-24" aria-labelledby="clients-heading">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ember-soft mb-4">Client Relationships</p>
      <h2 id="clients-heading" className="font-display text-4xl md:text-6xl font-bold tracking-tight mb-10">
        Real clients. Real relationships.
      </h2>

      <article className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8">
        <div className="flex items-center gap-3 mb-5">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-ember text-ink text-xs font-bold" aria-hidden="true">JZ</span>
          <span>
            <span className="block font-semibold">Jorge Zamora</span>
            <span className="block text-sm text-muted-foreground">Owner, ZZ Quality Inspections · Houston, Texas</span>
          </span>
        </div>

        <p className="text-muted-foreground leading-relaxed max-w-3xl">
          Jorge runs a home inspection company in Houston. I built his website with an instant estimate tool his
          visitors price jobs from, got it submitted to Google, crawled and indexed, and set up the CRM his leads land
          in. I stay on as his client success manager, so when something needs doing, he talks to me, not a ticket queue.
        </p>

        <blockquote className="mt-6 border-l-2 border-ember pl-4 text-lg leading-relaxed max-w-3xl">
          &ldquo;Everything looked really, really great.&rdquo;
          <span className="block mt-2 text-sm text-muted-foreground">Jorge, on his new website, launch call, December 2026</span>
        </blockquote>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-[720px]">
          {videos.map((video) => (
            <figure key={video.src}>
              <div className="relative w-full aspect-[9/16] overflow-hidden rounded-2xl border border-white/10 bg-black">
                <iframe
                  src={video.src}
                  title={video.title}
                  className="absolute inset-0 h-full w-full"
                  allow="autoplay; encrypted-media; picture-in-picture"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
              <figcaption className="mt-3 text-sm">
                <span className="font-semibold">{video.heading}</span>
                <span className="block text-muted-foreground">{video.meta}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </article>
    </section>
  );
}
