import { lazy, Suspense, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import CaseStudy from "./sections/CaseStudy";
import AboutPage from "./pages/AboutPage";
import WorkPage from "./pages/WorkPage";
import Loader from "./components/Loader";
import Nav from "./components/Nav";
import { LiquidFilter } from "./components/LiquidButton";
import ScrollToTop from "./components/ScrollToTop";
import SelectedWork from "./sections/SelectedWork";
import Explorations from "./components/playground/Explorations";
import Playground from "./sections/Playground";
import FishTrail from "./components/FishTrail";
import Hero from "./sections/Hero";
import Intro from "./sections/Intro";
import Impact from "./sections/Impact";
import LogoStrip from "./sections/LogoStrip";
import Testimonials from "./sections/Testimonials";
import Contact from "./sections/Contact";

/**
 * The three case studies are split out of the main bundle.
 *
 * Together they carry a lot of copy, and nobody landing on the homepage needs
 * any of it: adding the third pushed the entry chunk past 500kB. Each now
 * loads when its route is opened.
 */
const Clean4WheelsCase = lazy(() => import("./pages/Clean4WheelsCase"));
const NioCase = lazy(() => import("./pages/NioCase"));
const HousingCase = lazy(() => import("./pages/HousingCase"));
const IntelgraderCase = lazy(() => import("./pages/IntelgraderCase"));

/**
 * The playground carries a canvas and its own drawing logic, and the
 * moderation view is for one person. Neither belongs in the bundle served to
 * someone who came to read a case study.
 */
const PlaygroundPage = lazy(() => import("./pages/PlaygroundPage"));

function Home() {
  return (
    <>
      <FishTrail />
      <main>
        <Hero />
        <Intro />
        <Impact />
        <LogoStrip />
        <SelectedWork />
        {/* The self-directed work sits directly under the case studies, so
            the homepage runs from what she was hired to do to what she makes
            unasked. */}
        <Explorations as="h2" more />
        {/* The motion strip follows it, as it does on /fun. It was kept off
            the homepage before because the clips are heavy, which the strip
            now handles itself: nothing is fetched until it is within 600px
            of the viewport, so a visitor who never scrolls this far pays
            nothing for it. */}
        <Playground />
        <Testimonials />
      </main>
      <Contact />
    </>
  );
}

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading && <Loader onDone={() => setLoading(false)} />}
      {!loading && (
        <>
          {/* One gooey filter for every button on the site. */}
          <LiquidFilter />
          <ScrollToTop />
          <Nav />
          {/* The fallback is a blank hold rather than a spinner: these chunks
              land in a few hundred milliseconds on any real connection, and a
              flashing loader reads worse than a beat of nothing. */}
          <Suspense fallback={<div className="min-h-screen" />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<AboutPage />} />
              {/* The self-directed half of the site, called Fun rather than
                  Playground: the word the work itself is about. The files are
                  still named Playground* internally. */}
              <Route path="/fun" element={<PlaygroundPage />} />
              {/* `/playground` was a real URL before this, redirecting to
                  Work. It now points at what replaced it. */}
              <Route path="/playground" element={<Navigate to="/fun" replace />} />
              <Route path="/work" element={<WorkPage />} />
              {/* All four case studies are written. The :slug scaffold
                below is now only a fallback for an unknown slug. */}
              <Route path="/work/clean4wheels" element={<Clean4WheelsCase />} />
              <Route path="/work/niopractice" element={<NioCase />} />
              <Route path="/work/housing" element={<HousingCase />} />
              <Route path="/work/intelgrader" element={<IntelgraderCase />} />
              <Route path="/work/:slug" element={<CaseStudy />} />
              {/* Anything unmatched goes home rather than rendering a page
                  with a nav and nothing under it. Removing /fun/admin made
                  this reachable, but a mistyped URL always could. */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </>
      )}
    </>
  );
}

export default App;
