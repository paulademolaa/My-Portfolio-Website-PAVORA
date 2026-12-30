import Button from "../components/Button.jsx";
import { Eyebrow, TwoTone, pageHeading } from "../components/PageTitle.jsx";
import { useSeo } from "../components/Seo.jsx";

export default function NotFound() {
  useSeo({ title: "Page not found", noindex: true });
  return (
    <section className="container-page flex min-h-[70vh] flex-col items-center justify-center gap-6 pt-32 text-center">
      <p className="font-display text-[120px] leading-none font-semibold tracking-[-0.04em] text-ink-700">404</p>
      <Eyebrow>Page not found</Eyebrow>
      <h1 className={pageHeading}>
        <TwoTone white="This page doesn't exist." grey="Let's get you back." />
      </h1>
      <Button to="/">Back to home</Button>
    </section>
  );
}
