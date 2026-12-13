import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { site } from "../data/site.js";

// Sets the page title, description and link-preview tags for each page.
// Usage: useSeo({ title: "About", description: "..." })
// Leave title out on the Home page to use the default title.

export const DEFAULT_TITLE = "Paul Ademola | Brand & Product Designer, Founder of PAVORA";
export const DEFAULT_DESCRIPTION =
  "Paul Ademola is a brand and product designer in Nigeria. PAVORA designs logos, websites, apps and pitch decks for startup founders, then builds them in code.";
const DEFAULT_IMAGE = "/og-image.png";

function setTag(attr, key, value) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", value);
}

function setCanonical(href) {
  let el = document.head.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

export function useSeo({ title, description, image, noindex = false } = {}) {
  const { pathname } = useLocation();

  useEffect(() => {
    const fullTitle = title ? `${title} | PAVORA` : DEFAULT_TITLE;
    const desc = description || DEFAULT_DESCRIPTION;
    const url = site.url + (pathname === "/" ? "/" : pathname.replace(/\/$/, ""));
    const img = image || DEFAULT_IMAGE;
    const imageUrl = img.startsWith("http") ? img : site.url + img;

    document.title = fullTitle;
    setTag("name", "description", desc);
    setTag("name", "robots", noindex ? "noindex, follow" : "index, follow");
    setTag("property", "og:title", fullTitle);
    setTag("property", "og:description", desc);
    setTag("property", "og:url", url);
    setTag("property", "og:image", imageUrl);
    setTag("name", "twitter:title", fullTitle);
    setTag("name", "twitter:description", desc);
    setTag("name", "twitter:image", imageUrl);
    setCanonical(url);
  }, [title, description, image, noindex, pathname]);
}
