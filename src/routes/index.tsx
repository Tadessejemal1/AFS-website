import { createFileRoute, Link } from "@tanstack/react-router";
import { img } from "@/lib/afs-images";
import { media } from "@/lib/afs-media";
import { TRUSTED_LOGOS, SERVICE_BRANDS } from "@/lib/afs-logos";
import { TESTIMONIALS } from "@/lib/afs-testimonials";
import { useSite } from "@/lib/site-context";
import RequestDemo from "@/components/RequestDemo";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AFS International — Automotive Fleet Services" },
      {
        name: "description",
        content:
          "Ethiopia's premier fleet management, vehicle maintenance, and EV service provider. Trusted by UN, NGO, government and private-sector fleets since 1999.",
      },
      { property: "og:title", content: "AFS International — Automotive Fleet Services" },
      {
        property: "og:description",
        content:
          "Fleet management, maintenance, and EV services for diplomatic, NGO, and government fleets in Ethiopia.",
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const { t } = useSite();
  const whyItems = t("services.why.items").split("|").map((s) => s.split("::"));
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
              {t("home.hero.ctaRequest")}
            </Link>
            <Link to="/services" className="di-btn di-btn-ghost">
              {t("home.hero.ctaExplore")}
            </Link>
          </div>
        </div>
      </section>


      {/* ============ Magazine article grid ============ */}
      <section className="di-mag">
        <div className="di-mag-inner">
          {/* Featured story */}
          <article className="di-feature">
            <div className="di-feature-img">
              <img src={media.liftService} alt="AFS workshop" />
              <span className="di-feature-tag">Analysis</span>
            </div>
            <div className="di-feature-body">
              <h2 className="di-feature-title">
                Scaling logistics infrastructure for the next decade of diplomatic growth
              </h2>
              <p className="di-feature-lead">
                As Addis Ababa continues to grow as a global diplomatic hub, the demand for
                secure, high-uptime fleet and facility management has reached an all-time high.
                AFS is leading the transition to IoT-enabled oversight.
              </p>
              <div className="di-feature-meta">
                <div className="di-avatar">AF</div>
                <div>
                  <div className="di-meta-name">AFS Strategic Unit</div>
                  <div className="di-meta-sub">Oct 24, 2025 · 8 min read</div>
                </div>
              </div>
            </div>
          </article>

          {/* Sidebar stories */}
          <aside className="di-sidebar">
            <Link to="/services" className="di-side-story">
              <div className="di-side-tag">Tech Insight</div>
              <h3 className="di-side-title">
                How telematics is reducing NGO operating costs by 22%
              </h3>
              <div className="di-side-rule" />
            </Link>

            <Link to="/sustainability" className="di-side-story">
              <div className="di-side-tag">Energy</div>
              <h3 className="di-side-title">
                The shift to solar: powering remote missions off-grid
              </h3>
              <div className="di-side-rule" />
            </Link>

            <Link to="/services" className="di-side-story">
              <div className="di-side-tag">Security</div>
              <h3 className="di-side-title">
                Standardizing protocol for international diplomatic quarters
              </h3>
              <div className="di-side-rule" />
            </Link>

            <Link to="/services" className="di-more">
              More stories
            </Link>
          </aside>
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
            <span>Capabilities</span>
          </div>
          <h2 className="di-sol-h2">
            {t("home.services.h2a")} {t("home.services.h2b")}
          </h2>
        </div>
        <div className="di-sol-grid">
          {(["01", "02", "03", "04", "05", "06"] as const).map((n) => (
            <Link key={n} to="/services" className="di-sol-tile">
              <span className="di-sol-num">{n}</span>
              <h4 className="di-sol-title">{t(`home.svc.${n}.t`)}</h4>
              <p className="di-sol-desc">{t(`home.svc.${n}.d`)}</p>
              <span className="di-sol-arrow">Read more →</span>
            </Link>
          ))}
        </div>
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

      {/* ============ Stats strip ============ */}
      <section className="di-stats">
        <div className="di-stats-inner">
          <div className="di-stat">
            <div className="di-stat-num">25+</div>
            <div className="di-stat-label">{t("home.kpi.years")}</div>
          </div>
          <div className="di-stat">
            <div className="di-stat-num">3,000+ m²</div>
            <div className="di-stat-label">{t("home.kpi.facility")}</div>
          </div>
          <div className="di-stat">
            <div className="di-stat-num">1,000+</div>
            <div className="di-stat-label">{t("home.kpi.vehicles")}</div>
          </div>
          <div className="di-stat">
            <div className="di-stat-num">24/7</div>
            <div className="di-stat-label">{t("home.kpi.support")}</div>
          </div>
        </div>
      </section>

      {/* ============ Why Choose AFS ============ */}
      <section className="di-why">
        <div className="di-why-head">
          <div className="di-eyebrow di-eyebrow-dark">
            <span className="di-eyebrow-rule" />
            <span>{t("services.why.label")}</span>
          </div>
          <h2 className="di-why-h2">
            {t("services.why.h2a")} <b>{t("services.why.h2b")}</b>
          </h2>
        </div>
        <div className="di-why-grid">
          {whyItems.map(([title, desc], i) => (
            <div key={i} className="di-why-item">
              <span className="di-why-check" aria-hidden>✔</span>
              <div>
                <h4 className="di-why-title">{title}</h4>
                <p className="di-why-desc">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============ Insights row ============ */}
      <section className="di-insights">
        <div className="di-insights-head">
          <h2 className="di-insights-h2">Insights</h2>
          <Link to="/about" className="di-insights-more">
            All articles →
          </Link>
        </div>
        <div className="di-insights-grid">
          <Link to="/sustainability" className="di-insight">
            <div className="di-insight-img">
              <img src={img.ev} alt="EV" />
            </div>
            <div className="di-insight-tag">Sustainability</div>
            <h3 className="di-insight-title">
              Preparing Ethiopia's diplomatic fleets for the EV transition
            </h3>
          </Link>
          <Link to="/facilities" className="di-insight">
            <div className="di-insight-img">
              <img src={media.pit} alt="Facility" />
            </div>
            <div className="di-insight-tag">Facilities</div>
            <h3 className="di-insight-title">
              Inside a modern 3,000 m² automotive service facility
            </h3>
          </Link>
          <Link to="/clients" className="di-insight">
            <div className="di-insight-img">
              <img src={media.toolBench} alt="Diagnostics" />
            </div>
            <div className="di-insight-tag">Diagnostics</div>
            <h3 className="di-insight-title">
              Computerized fault-tracing across mixed international fleets
            </h3>
          </Link>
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
          <Link to="/documents" className="di-voices-link">{t("home.quotes.viewDocs")}</Link>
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
                        <div className="di-voice-avatar" aria-hidden>{initials}</div>
                        <figcaption className="di-voice-id">
                          <span className="di-voice-name">{q.name}</span>
                          <span className="di-voice-role">{q.role}</span>
                          <span className="di-voice-org">{q.org}</span>
                        </figcaption>
                      </div>
                      <blockquote className="di-voice-text">
                        <span className="di-voice-mark" aria-hidden>“</span>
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

      {/* ============ Private Demonstration ============ */}
      <RequestDemo />

      {/* ============ Closing CTA ============ */}
      <section className="di-cta">
        <div className="di-cta-inner">
          <div className="di-eyebrow di-eyebrow-light">
            <span className="di-eyebrow-rule" />
            <span>Get in touch</span>
          </div>
          <h2 className="di-cta-h2">
            {t("home.cta.h2a")} {t("home.cta.h2b")}
          </h2>
          <div className="di-cta-btns">
            <Link to="/contact" className="di-btn di-btn-solid">
              {t("home.cta.book")}
            </Link>
            <Link to="/services" className="di-btn di-btn-ghost">
              {t("home.cta.view")}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
