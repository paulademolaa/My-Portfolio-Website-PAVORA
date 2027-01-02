import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { site } from "../data/site.js";

// Sets the page title, description and link-preview tags for each page.
// Usage: useSeo({ title: "About", description: "..." })
// Leave title out on the Home page to use the default title.

export const DEFAULT_TITLE = "Brand, Website & App Design Agency in Lagos | PAVORA";
export const DEFAULT_DESCRIPTION =
  "PAVORA is a design studio for logos, brand identity, UI/UX, websites and pitch decks. Serving founders in Lagos, Ibadan, Ijebu Ode and worldwide.";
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
    // Design preview pages (like /preview/menu) stay out of Google and point to the home page
    const preview = pathname.startsWith("/preview/");
    const url = site.url + (pathname === "/" || preview ? "/" : pathname.replace(/\/$/, ""));
    const img = image || DEFAULT_IMAGE;
    const imageUrl = img.startsWith("http") ? img : site.url + img;

    document.title = fullTitle;
    setTag("name", "description", desc);
    setTag("name", "robots", noindex || preview ? "noindex, follow" : "index, follow");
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
