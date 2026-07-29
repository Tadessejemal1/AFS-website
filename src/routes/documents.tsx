import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { TESTIMONIALS } from "@/lib/afs-testimonials";
import { useSite } from "@/lib/site-context";

export const Route = createFileRoute("/documents")({
  head: () => ({
    meta: [
      { title: "Client Documents — AFS International" },
      {
        name: "description",
        content:
          "Official recommendation letters and performance certificates from UN agencies, NGOs and development partners served by AFS.",
      },
      { property: "og:title", content: "Client Documents — AFS International" },
      {
        property: "og:description",
        content: "Official client recommendation letters and certificates.",
      },
    ],
  }),
  component: DocumentsPage,
});

function DocumentsPage() {
  const { t } = useSite();
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = TESTIMONIALS.find((item) => item.id === activeId) ?? null;

  useEffect(() => {
    document.body.style.overflow = activeId ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [activeId]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveId(null);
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
                  onClick={() => setActiveId(item.id)}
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
                  <button type="button" className="link-arrow doc-card-link" onClick={() => setActiveId(item.id)}>
                    {t("docs.viewFull")}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {active && (
        <div
          className="doc-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${active.org} — ${t("docs.view")}`}
          onClick={() => setActiveId(null)}
        >
          <div className="doc-lightbox-panel" onClick={(e) => e.stopPropagation()}>
            <div className="doc-lightbox-head">
              <div>
                <h2>{active.org}</h2>
                <p>
                  {active.date} · {active.name}, {active.role}
                </p>
              </div>
              <button type="button" className="doc-lightbox-close" onClick={() => setActiveId(null)} aria-label="Close">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={20} height={20}>
                  <path d="M18 6 6 18M6 6l12 12" strokeLinecap="round" />
                </svg>
              </button>
            </div>
            <div className="doc-lightbox-body">
              <img src={active.document} alt={`${active.org} recommendation letter`} className="doc-lightbox-img" />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
