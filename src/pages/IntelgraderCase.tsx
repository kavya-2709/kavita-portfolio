import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { intelgrader as g } from "../lib/content";
import { Container, EASE } from "../components/ui";
import { LiquidButton } from "../components/LiquidButton";
import { ArrowRightIcon } from "../components/icons";
import { TYPE } from "../lib/type";
import { themeVars } from "../lib/surfaces";
import { ProgressRail } from "../components/ProgressRail";
import { DeviceFrame } from "../components/DeviceFrame";
import {
  Card,
  Eyebrow,
  Glance,
  Head,
  Rise,
  SECTION,
} from "../components/caseStudy";
import Contact from "../sections/Contact";

/**
 * Intelgrader case study.
 *
 * Same shape as the NioPractice and Clean4Wheels studies so the four read
 * as one body of work: thesis in the first screen, the arc summarised
 * before any evidence, then challenge, research, the turn, the work, and
 * what it taught.
 *
 * Two places it departs from the Nio page, because the material is
 * different rather than to be different:
 *
 *  - Research shows three audiences rather than two personas, and there is
 *    no chart. The research here was a product, site and competitor scan,
 *    not a study with numbers in it, and a bar chart would have implied
 *    measurements nobody took.
 *  - The competitive scan appears as three patterns rather than a table of
 *    nine competitors. The useful output was what to do, not who was
 *    looked at; the names sit in the caption.
 */
export default function IntelgraderCase() {
  const rail = [
    { id: `section-${g.challenge.n}`, n: g.challenge.n, label: g.challenge.eyebrow },
    { id: `section-${g.research.n}`, n: g.research.n, label: g.research.eyebrow },
    { id: `section-${g.screens.n}`, n: g.screens.n, label: g.screens.eyebrow },
    { id: `section-${g.learnings.n}`, n: g.learnings.n, label: g.learnings.eyebrow },
  ];

  return (
    <>
      <ProgressRail items={rail} />
      <main className="pt-28 md:pt-32" style={themeVars("intelgrader")}>
        {/* ---------------------------------------------------------- hero */}
        <Container>
          <Link
            to="/work"
            className="font-geist text-body-sm text-graphite hover:text-ink transition-colors"
          >
            ← Selected works
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="mt-10"
          >
            <div className="flex flex-wrap items-center gap-2">
              {g.tags.map((t) => (
                <span
                  key={t}
                  className="font-geist text-body-sm rounded-full border border-[color:var(--badge-line)] bg-[color:var(--badge-bg)] px-4 py-1.5 text-[color:var(--badge-ink)]"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-10 grid gap-8 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-16">
              {/* Held at its own size. The only wordmark available is a
                  130px crop from the built page, so printing it larger
                  would show the upscale. */}
              <img
                src={g.logo}
                alt={`${g.client} logo`}
                width={130}
                height={38}
                className="h-[34px] w-auto self-start object-contain object-left"
              />
              <div>
                <h1 className={`${TYPE.h1} max-w-4xl`}>{g.title}</h1>
                <p className="font-geist text-body-lg text-graphite mt-6 max-w-2xl">
                  {g.deck}
                </p>
              </div>
            </div>

            <dl className="mt-12 flex flex-wrap gap-x-16 gap-y-6">
              {g.facts.map((f) => (
                <div key={f.label}>
                  <dt className="font-geist text-caption text-fog tracking-[0.11em] uppercase">
                    {f.label}
                  </dt>
                  <dd className="font-geist text-subheading text-ink mt-1.5">
                    {f.value}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>

          <Rise className="mt-12">
            <div className="grid gap-4 sm:grid-cols-2">
              {g.metrics.map((m) => (
                <Card key={m.label}>
                  <p className="font-serif-display text-ink text-[44px] leading-none">
                    {m.value}
                  </p>
                  <p className="font-geist text-body text-ink mt-4 font-medium">
                    {m.label}
                  </p>
                  <p className="font-geist text-body-sm text-graphite mt-2 leading-[1.5]">
                    {m.note}
                  </p>
                </Card>
              ))}
            </div>
          </Rise>

          <Rise className="mt-8">
            <Glance items={g.glance} />
          </Rise>
        </Container>

        {/* ----------------------------------------------- 1 · challenge */}
        <section className={SECTION}>
          <Container>
            <Rise>
              <Head
                n={g.challenge.n}
                eyebrow={g.challenge.eyebrow}
                title={g.challenge.title}
                lead={g.challenge.lead}
              />
            </Rise>

            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {g.challenge.problems.map((p, i) => (
                <Rise key={p.n} delay={i * 0.06}>
                  <Card className="h-full">
                    <span className="font-serif-display text-fog text-heading-sm leading-none">
                      {p.n}
                    </span>
                    <p className="font-geist text-body text-graphite mt-4">
                      {p.body}
                    </p>
                  </Card>
                </Rise>
              ))}
            </div>
          </Container>
        </section>

        {/* ------------------------------------------------ 2 · research */}
        <section className={`${SECTION} bg-[color:var(--section-warm)]`}>
          <Container>
            <Rise>
              <Head
                n={g.research.n}
                eyebrow={g.research.eyebrow}
                title={g.research.title}
                lead={g.research.lead}
              />
            </Rise>

            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {g.research.audiences.map((a, i) => (
                <Rise key={a.name} delay={i * 0.06}>
                  <Card className="h-full">
                    <h3 className="font-geist text-subheading text-ink font-medium">
                      {a.name}
                    </h3>
                    <p className="font-geist text-body-sm text-[color:var(--brand)] mt-1.5">
                      {a.summary}
                    </p>
                    <ul className="border-ink/[0.08] mt-5 space-y-2.5 border-t pt-5">
                      {a.traits.map((t) => (
                        <li
                          key={t}
                          className="font-geist text-body-sm text-graphite flex gap-3"
                        >
                          <span aria-hidden className="text-fog">
                            ·
                          </span>
                          {t}
                        </li>
                      ))}
                    </ul>
                  </Card>
                </Rise>
              ))}
            </div>

            <Rise className="mt-14">
              <h3 className={TYPE.h3}>{g.research.patterns.title}</h3>
              <ol className="border-ink/[0.08] mt-6 border-t">
                {g.research.patterns.items.map((p, i) => (
                  <li
                    key={p.label}
                    className="border-ink/[0.08] grid gap-2 border-b py-6 md:grid-cols-[minmax(0,260px)_minmax(0,1fr)] md:gap-10"
                  >
                    <span className="font-geist text-body text-ink font-medium">
                      <span aria-hidden className="text-fog mr-3">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {p.label}
                    </span>
                    <p className="font-geist text-body text-graphite max-w-3xl">
                      {p.body}
                    </p>
                  </li>
                ))}
              </ol>
              <p className="font-geist text-body-sm text-fog mt-6 max-w-3xl">
                {g.research.patterns.caption}
              </p>
            </Rise>
          </Container>
        </section>

        {/* ------------------------------------------------------ the turn */}
        <section className="bg-[color:var(--band)] py-16 md:py-24">
          <Container>
            <Rise>
              <p className="font-serif-display text-paper-white mx-auto max-w-4xl text-center text-[clamp(1.5rem,3.2vw,2.5rem)] leading-[1.35]">
                {g.statement}
              </p>
            </Rise>
          </Container>
        </section>

        {/* -------------------------------------------------- 3 · the page */}
        <section className={SECTION}>
          <Container>
            <Rise>
              <Head
                n={g.screens.n}
                eyebrow={g.screens.eyebrow}
                title={g.screens.title}
                lead={g.screens.lead}
              />
            </Rise>

            <div className="mt-14 space-y-16 md:space-y-24">
              {g.screens.items.map((s, i) => (
                <Rise key={s.title}>
                  {/* Alternating sides, so six similar blocks do not read
                      as one long column. */}
                  <div
                    className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-16 ${
                      i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                    }`}
                  >
                    <DeviceFrame kind="browser">
                      <img
                        src={s.image}
                        alt={s.alt}
                        loading="lazy"
                        className="block w-full"
                      />
                    </DeviceFrame>

                    <div>
                      <span className="font-geist text-caption text-fog tracking-[0.11em] uppercase">
                        {s.label}
                      </span>
                      <h3 className={`${TYPE.h3} mt-3`}>{s.title}</h3>
                      <p className="font-geist text-body text-graphite mt-5">
                        {s.body}
                      </p>
                    </div>
                  </div>
                </Rise>
              ))}
            </div>
          </Container>
        </section>

        {/* ------------------------------------------------ 4 · learnings */}
        <section className={`${SECTION} bg-[color:var(--section-warm)]`}>
          <Container>
            <Rise>
              <Eyebrow n={g.learnings.n}>{g.learnings.eyebrow}</Eyebrow>
              <h2 className={`${TYPE.h2} mt-5`}>{g.learnings.title}</h2>
              <p className="font-geist text-body-lg text-graphite mt-5 max-w-4xl">
                {g.learnings.quote}{" "}
                <span className="text-[color:var(--brand)]">
                  {g.learnings.quoteAccent}
                </span>
              </p>
            </Rise>

            <ol className="border-ink/[0.08] mt-10 border-t">
              {g.learnings.items.map((l, i) => (
                <Rise key={l.n} delay={i * 0.06}>
                  <li className="border-ink/[0.08] grid gap-3 border-b py-8 md:grid-cols-[64px_minmax(0,1fr)] md:gap-8">
                    <span className="font-serif-display text-fog text-heading-sm leading-none">
                      {l.n}
                    </span>
                    <div>
                      <h3 className="font-geist text-subheading text-ink font-medium">
                        {l.title}
                      </h3>
                      <p className="font-geist text-body text-graphite mt-2 max-w-3xl">
                        {l.body}
                      </p>
                    </div>
                  </li>
                </Rise>
              ))}
            </ol>

            <Rise className="mt-14">
              <LiquidButton to="/work">
                See the other case studies
                <ArrowRightIcon />
              </LiquidButton>
            </Rise>
          </Container>
        </section>
      </main>

      <Contact />
    </>
  );
}
