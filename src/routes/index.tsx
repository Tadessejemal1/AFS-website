import { createFileRoute, Link } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { img } from "@/lib/afs-images";
import { media, photos } from "@/lib/afs-media";
import { TRUSTED_LOGOS, SERVICE_BRANDS } from "@/lib/afs-logos";
import { TESTIMONIALS } from "@/lib/afs-testimonials";
import { useSite } from "@/lib/site-context";
import { SITE_EMAIL, SITE_PHONE_DISPLAY, SITE_PHONE_TEL } from "@/lib/site-contact";
import type { CSSProperties } from "react";
import { CountUp, useScrollFx } from "@/components/home/motion";
import { Icon } from "@/components/home/icons";

const delay = (i: number, step = 80) => ({ "--fx-d": `${i * step}ms` }) as CSSProperties;

// Real AFS photos for each service line, in the same order as home.svc.01–08.
const SERVICE_IMAGES = [
  photos.preventive,
  photos.repairs,
  photos.engine,
  photos.diagnostics,
  img.ev,
  photos.bodyPaint,
  photos.spareParts,
  media.area,
];

const WHY_ICONS = ["award", "layers", "users", "shield", "tool", "heart", "leaf", "pin"];
const PROCESS = [
  { n: "1", icon: "calendar" },
  { n: "2", icon: "search" },
  { n: "3", icon: "check" },
  { n: "4", icon: "truck" },
];

export const Route = createFileRoute("/")({
  head: () =>
    pageHead({
      path: "/",
      title: "AFS International — Fleet Maintenance & Management in Ethiopia",
      description:
        "Ethiopia's trusted fleet management, vehicle maintenance, repair and EV service provider. Serving UN, NGO, embassy, government and private-sector fleets since 1999.",
    }),
  component: HomePage,
});

function HomePage() {
  const { t } = useSite();
  const whyItems = t("services.why.items")
    .split("|")
    .map((s) => s.split("::"));
  useScrollFx();
  return (
    <div className="di-home">
      {/* ============ Hero — polished Navy Trust direction ============ */}
      <section className="di-hero">
        <div className="di-hero-bg">
          <img src={media.storefront} alt="AFS operations" className="di-hero-img" />
          <div className="di-hero-tint" />
        </div>

        <div className="di-hero-content">
          <div className="di-hero-badge">
            <span className="di-hero-badge-dot">
              <span className="di-hero-badge-ping" />
            </span>
            <span>{t("home.hero.badge")}</span>
          </div>

          <h1 className="di-hero-h1">
            {t("home.hero.h1a")} <br />
            <span className="di-hero-h1-accent">{t("home.hero.h1b")}</span>
          </h1>

          <p className="di-hero-lead">{t("home.hero.p")}</p>

          <div className="di-hero-ctas">
            <Link to="/contact" className="di-btn di-btn-solid">
              {t("nav.cta")}
            </Link>
            <Link to="/services" className="di-btn di-btn-ghost">
              {t("home.hero.ctaExplore")}
            </Link>
          </div>
        </div>

        <aside className="di-hero-panel" aria-label={t("home.panel.trusted")}>
          {(
            [
              ["calendar", "since"],
              ["layers", "space"],
              ["clock", "support"],
            ] as const
          ).map(([icon, k]) => (
            <div className="hp-row" key={k}>
              <span className="hp-ico">
                <Icon name={icon} size={20} />
              </span>
              <div>
                <strong>{t(`home.panel.${k}.t`)}</strong>
                <span>{t(`home.panel.${k}.d`)}</span>
              </div>
            </div>
          ))}
          <div className="hp-trust">
            <span className="hp-trust-label">{t("home.panel.trusted")}</span>
            <div className="hp-logos">
              {TRUSTED_LOGOS.slice(0, 4).map((p) => (
                <span className="hp-logo" key={p.name} title={p.name}>
                  <img src={p.logo} alt={p.name} />
                </span>
              ))}
            </div>
          </div>
        </aside>

        <a href="#stats" className="di-hero-scroll" aria-label={t("home.scroll")}>
          <span className="di-hero-mouse" aria-hidden />
          {t("home.scroll")}
        </a>
      </section>

      {/* ============ Stats strip ============ */}
      <section className="di-stats" id="stats">
        <div className="di-stats-inner">
          <div className="di-stat">
            <div className="di-stat-num">
              <CountUp end={25} suffix="+" />
            </div>
            <div className="di-stat-label">{t("home.kpi.years")}</div>
          </div>
          <div className="di-stat">
            <div className="di-stat-num">
              <CountUp end={3000} suffix="+ m²" />
            </div>
            <div className="di-stat-label">{t("home.kpi.facility")}</div>
          </div>
          <div className="di-stat">
            <div className="di-stat-num">
              <CountUp end={1000} suffix="+" />
            </div>
            <div className="di-stat-label">{t("home.kpi.vehicles")}</div>
          </div>
          <div className="di-stat">
            <div className="di-stat-num">24/7</div>
            <div className="di-stat-label">{t("home.kpi.support")}</div>
          </div>
        </div>
      </section>

      {/* ============ Trusted By — auto-sliding logo wall ============ */}
      <section className="di-trusted">
        <div className="di-trusted-head">
          <div className="di-eyebrow di-eyebrow-dark">
            <span className="di-eyebrow-rule" />
            <span>{t("home.trusted.label")}</span>
          </div>
          <h2 className="di-trusted-h2">
            {t("home.trusted.h2a")} <b>{t("home.trusted.h2b")}</b>
          </h2>
        </div>
        <div className="di-trusted-marquee" aria-label="Trusted partners">
          <div className="di-trusted-track">
            {Array.from({ length: 2 }).map((_, g) => (
              <div className="di-trusted-group" aria-hidden={g === 1} key={g}>
                {TRUSTED_LOGOS.map((p) => (
                  <span className="di-trusted-logo" key={`${g}-${p.name}`}>
                    <img src={p.logo} alt={p.name} title={p.name} loading="lazy" />
                    <span className="di-trusted-name">{p.name}</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ Solutions band ============ */}
      <section className="di-solutions">
        <div className="di-sol-head">
          <div className="di-eyebrow di-eyebrow-dark">
            <span className="di-eyebrow-rule" />
            <span>{t("home.services.label")}</span>
          </div>
          <h2 className="di-sol-h2">
            {t("home.services.h2a")} <b>{t("home.services.h2b")}</b>
          </h2>
          <p className="di-sol-lead">{t("home.services.p")}</p>
        </div>
        <div className="di-sol-grid">
          {(["01", "02", "03", "04", "05", "06", "07", "08"] as const).map((n, i) => (
            <Link
              key={n}
              to="/services"
              className="di-sol-tile di-sol-card fx"
              style={delay(i % 4)}
            >
              <div className="di-sol-media">
                <img src={SERVICE_IMAGES[i]} alt="" loading="lazy" decoding="async" />
                <span className="di-sol-num">{n}</span>
              </div>
              <div className="di-sol-body">
                <h4 className="di-sol-title">{t(`home.svc.${n}.t`)}</h4>
                <p className="di-sol-desc">{t(`home.svc.${n}.d`)}</p>
                <span className="di-sol-arrow">
                  {t("home.svc.more").replace(/\s*→\s*$/, "")}
                  <Icon name="arrow" size={16} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ============ Workshop film ============ */}
      <section className="di-film">
        <div className="di-reel" aria-hidden>
          {[1, 2, 3, 4].map((n) => (
            <img key={n} src={`/afs/team/film-${n}.webp`} alt="" loading="lazy" decoding="async" />
          ))}
        </div>
        <div className="di-film-tint" />
        <div className="di-film-inner fx">
          <div className="di-eyebrow di-eyebrow-light">
            <span className="di-eyebrow-rule" />
            <span>{t("home.film.label")}</span>
          </div>
          <h2 className="di-film-h2">
            {t("home.film.h2a")} <b>{t("home.film.h2b")}</b>
          </h2>
          <p className="di-film-p">{t("home.film.p")}</p>
          <Link to="/facilities" className="di-btn di-btn-solid di-film-cta">
            <span className="di-film-play" aria-hidden>
              <Icon name="play" size={14} />
            </span>
            {t("home.film.cta")}
          </Link>
        </div>
      </section>

      {/* ============ Why Choose AFS ============ */}
      <section className="di-why2">
        <div className="di-why2-inner">
          <div className="di-why2-media fx fx-left">
            <img src={photos.serviceBays} alt={t("home.why.imgCaption")} loading="lazy" />
            <div className="di-why2-badge">
              <strong>
                <CountUp end={25} suffix="+" />
              </strong>
              <span>{t("home.why.badge")}</span>
            </div>
          </div>
          <div className="di-why2-body">
            <div className="di-eyebrow di-eyebrow-dark">
              <span className="di-eyebrow-rule" />
              <span>{t("services.why.label")}</span>
            </div>
            <h2 className="di-why2-h2">
              {t("services.why.h2a")} <b>{t("services.why.h2b")}</b>
            </h2>
            <div className="di-why2-grid">
              {whyItems.map(([title, desc], i) => (
                <div key={i} className="di-why2-item fx" style={delay(i % 2, 90)}>
                  <span className="di-why2-ico">
                    <Icon name={WHY_ICONS[i] ?? "check"} />
                  </span>
                  <div>
                    <h4>{title}</h4>
                    <p>{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ How it works ============ */}
      <section className="di-process">
        <div className="di-process-head">
          <div className="di-eyebrow di-eyebrow-dark">
            <span className="di-eyebrow-rule" />
            <span>{t("home.process.label")}</span>
          </div>
          <h2 className="di-process-h2">
            {t("home.process.h2a")} <b>{t("home.process.h2b")}</b>
          </h2>
          <p className="di-process-lead">{t("home.process.lead")}</p>
        </div>
        <ol className="di-steps">
          {PROCESS.map((p, i) => (
            <li key={p.n} className="di-step fx" style={delay(i, 120)}>
              <span className="di-step-ico">
                <Icon name={p.icon} size={26} />
                <span className="di-step-n">{p.n}</span>
              </span>
              <h4>{t(`home.process.${p.n}.t`)}</h4>
              <p>{t(`home.process.${p.n}.d`)}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ============ Makes We Service — auto-sliding brand logos ============ */}
      <section className="di-brands">
        <div className="di-brands-head">
          <div className="di-eyebrow di-eyebrow-dark">
            <span className="di-eyebrow-rule" />
            <span>{t("home.brands.label")}</span>
          </div>
          <h2 className="di-brands-h2">
            {t("home.brands.h2a")} <b>{t("home.brands.h2b")}</b>
          </h2>
        </div>
        <div className="di-brands-marquee" aria-label="Vehicle makes we service">
          <div className="di-brands-track">
            {Array.from({ length: 2 }).map((_, g) => (
              <div className="di-brands-group" aria-hidden={g === 1} key={g}>
                {SERVICE_BRANDS.map((b) => (
                  <span className="di-brand-logo" key={`${g}-${b.name}`}>
                    <img src={b.logo} alt={b.name} title={b.name} loading="lazy" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ Client Voices — testimonials ============ */}
      <section className="di-voices">
        <div className="di-voices-head">
          <div className="di-eyebrow di-eyebrow-dark">
            <span className="di-eyebrow-rule" />
            <span>{t("home.quotes.label")}</span>
          </div>
          <h2 className="di-voices-h2">
            {t("home.quotes.h2a")} <b>{t("home.quotes.h2b")}</b>
          </h2>
          <p className="di-voices-lead">{t("home.quotes.lead")}</p>
          <Link to="/documents" className="di-voices-link">
            {t("home.quotes.viewDocs")}
          </Link>
        </div>
        <div className="di-voices-marquee" aria-label="Client testimonials">
          <div className="di-voices-track">
            {Array.from({ length: 2 }).map((_, g) => (
              <div className="di-voices-group" aria-hidden={g === 1} key={g}>
                {TESTIMONIALS.map((q) => {
                  const initials = q.name
                    .split(/\s+/)
                    .map((w) => w.charAt(0))
                    .join("")
                    .slice(0, 2)
                    .toUpperCase();
                  return (
                    <figure className="di-voice" key={`${g}-${q.id}`}>
                      <div className="di-voice-head">
                        <div className="di-voice-avatar" aria-hidden>
                          {initials}
                        </div>
                        <figcaption className="di-voice-id">
                          <span className="di-voice-name">{q.name}</span>
                          <span className="di-voice-role">{q.role}</span>
                          <span className="di-voice-org">{q.org}</span>
                        </figcaption>
                      </div>
                      <blockquote className="di-voice-text">
                        <span className="di-voice-mark" aria-hidden>
                          “
                        </span>
                        {q.quote}
                      </blockquote>
                    </figure>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ Closing CTA + direct contact ============ */}
      <section className="di-cta di-cta-img">
        <div className="di-cta-bg" aria-hidden>
          <img src={media.serviceCenter} alt="" loading="lazy" />
        </div>
        <div className="di-cta-inner fx">
          <div className="di-eyebrow di-eyebrow-light">
            <span className="di-eyebrow-rule" />
            <span>{t("home.cta.label")}</span>
          </div>
          <h2 className="di-cta-h2">
            {t("home.cta.h2a")} {t("home.cta.h2b")}
          </h2>
          <p className="di-cta-p">{t("home.cta.p")}</p>
          <div className="di-cta-btns">
            <Link to="/contact" className="di-btn di-btn-solid">
              {t("home.cta.book")}
            </Link>
            <a href={`tel:${SITE_PHONE_TEL}`} className="di-btn di-btn-ghost">
              {t("cta.call")}
            </a>
          </div>
        </div>
        <div className="di-cta-contact fx" style={delay(2, 120)}>
          <a href={`tel:${SITE_PHONE_TEL}`} className="di-cc-item">
            <span className="di-cc-ico">
              <Icon name="phone" />
            </span>
            <span>
              <small>{t("con.info.phone")}</small>
              <strong>{SITE_PHONE_DISPLAY}</strong>
            </span>
          </a>
          <a href={`mailto:${SITE_EMAIL}`} className="di-cc-item">
            <span className="di-cc-ico">
              <Icon name="mail" />
            </span>
            <span>
              <small>{t("con.info.email")}</small>
              <strong>{SITE_EMAIL.replace("@", "@\u200b")}</strong>
            </span>
          </a>
          <Link to="/contact" className="di-cc-item">
            <span className="di-cc-ico">
              <Icon name="pin" />
            </span>
            <span>
              <small>{t("con.info.hoursV")}</small>
              <strong>{t("home.cta.visit")}</strong>
            </span>
          </Link>
        </div>
      </section>
    </div>
  );
}
