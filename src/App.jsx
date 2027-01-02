import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import Work from "./pages/Work.jsx";
import Project from "./pages/Project.jsx";
import Services from "./pages/Services.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import NotFound from "./pages/NotFound.jsx";
import Faq from "./pages/Faq.jsx";
import ChatWidget from "./assistant/ChatWidget.jsx";
import Cursor from "./components/Cursor.jsx";
import { TapRipples } from "./components/FigmaCursor.jsx";

// Scrolls to the top (or to a #section) whenever the page changes
function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 50);
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);

  return null;
}

export default function App() {
  const location = useLocation();

  return (
    <>
      <ScrollManager />
      <Navbar />

      {/* key={pathname} replays the fade-in each time the page changes */}
      <main key={location.pathname} className="animate-fade-in">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work" element={<Work />} />
          <Route path="/work/:slug" element={<Project />} />
          <Route path="/work/:slug/guidelines" element={<Project />} />
          <Route path="/services" element={<Services />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faq" element={<Faq />} />
          {/* Home with the phone menu open, for design captures (hidden from Google) */}
          <Route path="/preview/menu" element={<Home />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />

      {/* "Ask PAVORA" chat button, on every page */}
      <ChatWidget />

      {/* Fine film grain over everything */}
      <div aria-hidden="true" className="grain" />
      <TapRipples />

      {/* Glowing PAVORA cursor (mouse only) */}
      <Cursor />
    </>
  );
}
