import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { AWARD_DOCUMENTS, LEGAL_DOCUMENTS } from "@/lib/afs-legal";
import { TESTIMONIALS } from "@/lib/afs-testimonials";
import { useSite } from "@/lib/site-context";

export const Route = createFileRoute("/documents")({
  head: () => ({
    meta: [
      { title: "Client Documents — AFS International" },
      {
        name: "description",
        content:
          "AFS legal licenses, industry awards, Toyota technical certificates, and official recommendation letters from UN agencies, NGOs and development partners.",
      },
      { property: "og:title", content: "Client Documents — AFS International" },
      {
        property: "og:description",
        content: "Legal licenses, awards, certificates, and client recommendation letters.",
      },
    ],
  }),
  component: DocumentsPage,
});

type ActiveDoc =
  | { kind: "legal"; id: string }
  | { kind: "award"; id: string }
  | { kind: "testimonial"; id: string }
  | null;

function DocumentsPage() {
  const { t } = useSite();
  const [active, setActive] = useState<ActiveDoc>(null);
  const legal = active?.kind === "legal" ? LEGAL_DOCUMENTS.find((d) => d.id === active.id) : null;
  const award = active?.kind === "award" ? AWARD_DOCUMENTS.find((d) => d.id === active.id) : null;
  const letter = active?.kind === "testimonial" ? TESTIMONIALS.find((d) => d.id === active.id) : null;
  const viewer = legal
    ? { title: legal.title, meta: `${legal.date} · ${legal.issuer}`, src: legal.document, alt: legal.title }
    : award
      ? { title: award.title, meta: `${award.date} · ${award.issuer}`, src: award.document, alt: award.title }
      : letter
        ? {
            title: letter.org,
            meta: `${letter.date} · ${letter.name}, ${letter.role}`,
            src: letter.document,
            alt: `${letter.org} recommendation letter`,
          }
        : null;

  useEffect(() => {
    document.body.style.overflow = active ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [active]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <section className="page-hero">
        <div className="wrap hero-content">
          <div className="label">{t("docs.hero.label")}</div>
          <h1>
            {t("docs.hero.h1a")} <b>{t("docs.hero.h1b")}</b>
          </h1>
          <p className="lead">{t("docs.hero.lead")}</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <span className="label blue">{t("docs.legal.label")}</span>
          <h2 style={{ fontSize: "clamp(28px,3vw,42px)", marginTop: 12 }}>
            {t("docs.legal.h2a")} <b>{t("docs.legal.h2b")}</b>
          </h2>
          <p className="lead" style={{ maxWidth: 640, marginTop: 16 }}>
            {t("docs.legal.lead")}
          </p>

          <div className="doc-grid">
            {LEGAL_DOCUMENTS.map((item) => (
              <article key={item.id} className="doc-card">
                <button
                  type="button"
                  className="doc-thumb-btn"
                  onClick={() => setActive({ kind: "legal", id: item.id })}
                  aria-label={`${t("docs.view")} — ${item.title}`}
                >
                  <div className="doc-thumb-frame">
                    <img src={item.document} alt="" className="doc-thumb-img" loading="lazy" />
                    <div className="doc-thumb-overlay">
                      <span className="doc-thumb-cta">{t("docs.view")}</span>
                    </div>
                  </div>
                </button>
                <div className="doc-card-body">
                  <div className="doc-card-logo-placeholder" aria-hidden>
                    {item.title.charAt(0)}
                  </div>
                  <h3>{item.title}</h3>
                  <p className="doc-card-meta">
                    {item.date} · {item.issuer}
                  </p>
                  <p className="doc-card-excerpt">{item.summary}</p>
                  <button
                    type="button"
                    className="link-arrow doc-card-link"
                    onClick={() => setActive({ kind: "legal", id: item.id })}
                  >
                    {t("docs.viewFull")}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section off">
        <div className="wrap">
          <span className="label blue">{t("docs.awards.label")}</span>
          <h2 style={{ fontSize: "clamp(28px,3vw,42px)", marginTop: 12 }}>
            {t("docs.awards.h2a")} <b>{t("docs.awards.h2b")}</b>
          </h2>
          <p className="lead" style={{ maxWidth: 640, marginTop: 16 }}>
            {t("docs.awards.lead")}
          </p>

          <div className="doc-grid">
            {AWARD_DOCUMENTS.map((item) => (
              <article key={item.id} className="doc-card">
                <button
                  type="button"
                  className="doc-thumb-btn"
                  onClick={() => setActive({ kind: "award", id: item.id })}
                  aria-label={`${t("docs.view")} — ${item.title}`}
                >
                  <div className="doc-thumb-frame">
                    <img src={item.document} alt="" className="doc-thumb-img" loading="lazy" />
                    <div className="doc-thumb-overlay">
                      <span className="doc-thumb-cta">{t("docs.view")}</span>
                    </div>
                  </div>
                </button>
                <div className="doc-card-body">
                  <div className="doc-card-logo-placeholder" aria-hidden>
                    {item.title.charAt(0)}
                  </div>
                  <h3>{item.title}</h3>
                  <p className="doc-card-meta">
                    {item.date} · {item.issuer}
                  </p>
                  <p className="doc-card-excerpt">{item.summary}</p>
                  <button
                    type="button"
                    className="link-arrow doc-card-link"
                    onClick={() => setActive({ kind: "award", id: item.id })}
                  >
                    {t("docs.viewFull")}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <span className="label blue">{t("docs.grid.label")}</span>
          <h2 style={{ fontSize: "clamp(28px,3vw,42px)", marginTop: 12 }}>
            {t("docs.grid.h2a")} <b>{t("docs.grid.h2b")}</b>
          </h2>
          <p className="lead" style={{ maxWidth: 640, marginTop: 16 }}>
            {t("docs.grid.lead")}
          </p>

          <div className="doc-grid">
            {TESTIMONIALS.map((item) => (
              <article key={item.id} className="doc-card">
                <button
                  type="button"
                  className="doc-thumb-btn"
                  onClick={() => setActive({ kind: "testimonial", id: item.id })}
                  aria-label={`${t("docs.view")} — ${item.org}`}
                >
                  <div className="doc-thumb-frame">
                    <img src={item.document} alt="" className="doc-thumb-img" loading="lazy" />
                    <div className="doc-thumb-overlay">
                      <span className="doc-thumb-cta">{t("docs.view")}</span>
                    </div>
                  </div>
                </button>
                <div className="doc-card-body">
                  {item.logo ? (
                    <img src={item.logo} alt="" className="doc-card-logo" loading="lazy" />
                  ) : (
                    <div className="doc-card-logo-placeholder" aria-hidden>
                      {item.org.charAt(0)}
                    </div>
                  )}
                  <h3>{item.org}</h3>
                  <p className="doc-card-meta">
                    {item.date} · {item.name}, {item.role}
                  </p>
                  <p className="doc-card-excerpt">{item.quote}</p>
                  <button
                    type="button"
                    className="link-arrow doc-card-link"
                    onClick={() => setActive({ kind: "testimonial", id: item.id })}
                  >
                    {t("docs.viewFull")}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {viewer && (
        <div
          className="doc-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${viewer.title} — ${t("docs.view")}`}
          onClick={() => setActive(null)}
        >
          <div className="doc-lightbox-panel" onClick={(e) => e.stopPropagation()}>
            <div className="doc-lightbox-head">
              <div>
                <h2>{viewer.title}</h2>
                <p>{viewer.meta}</p>
              </div>
              <button type="button" className="doc-lightbox-close" onClick={() => setActive(null)} aria-label="Close">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={20} height={20}>
                  <path d="M18 6 6 18M6 6l12 12" strokeLinecap="round" />
                </svg>
              </button>
            </div>
            <div className="doc-lightbox-body">
              <img src={viewer.src} alt={viewer.alt} className="doc-lightbox-img" />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
