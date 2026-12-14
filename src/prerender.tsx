import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import { AnimatedRoutes } from "./App";
import { OG_IMAGE, ROUTE_META, SITE_URL } from "./lib/site";
import "./index.css";

const FALLBACK = ROUTE_META["/"];

interface PrerenderData {
  url: string;
}

export async function prerender({ url }: PrerenderData) {
  const path = url.replace(/\/+$/, "") || "/";
  const meta = ROUTE_META[path] ?? FALLBACK;
  const canonical = path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;

  const html = renderToString(
    <StaticRouter location={url}>
      <AnimatedRoutes />
    </StaticRouter>,
  );

  // /hire is recruiter-facing and must never surface to a prospective client.
  const noindex = path === "/hire";

  return {
    html,
    head: {
      lang: "en",
      title: meta.title,
      elements: new Set([
        ...(noindex
          ? [{ type: "meta", props: { name: "robots", content: "noindex, nofollow" } }]
          : []),
        { type: "meta", props: { name: "description", content: meta.description } },
        { type: "link", props: { rel: "canonical", href: canonical } },
        { type: "meta", props: { property: "og:title", content: meta.title } },
        { type: "meta", props: { property: "og:description", content: meta.description } },
        { type: "meta", props: { property: "og:url", content: canonical } },
        { type: "meta", props: { property: "og:image", content: OG_IMAGE } },
        { type: "meta", props: { name: "twitter:title", content: meta.title } },
        { type: "meta", props: { name: "twitter:description", content: meta.description } },
      ]),
    },
  };
}
