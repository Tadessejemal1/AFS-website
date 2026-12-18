import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import { media, photos } from "@/lib/afs-media";
import { pageHead } from "@/lib/seo";
import { useMemo, useState } from "react";
import { AWARD_DOCUMENTS, LEGAL_DOCUMENTS } from "@/lib/afs-legal";
import { TESTIMONIALS } from "@/lib/afs-testimonials";
import { useSite } from "@/lib/site-context";
import { DocumentViewer, type ViewerDoc } from "@/components/DocumentViewer";
import { AfsFrame } from "@/components/AfsFrame";

export const Route = createFileRoute("/documents")({
  head: () =>
    pageHead({
      path: "/documents",
      title: "Licenses, Awards & Client Letters — AFS International",
      description:
        "Official business licenses, industry awards, Toyota technical certificates and recommendation letters from UN agencies and NGOs that work with AFS International.",
      crumb: "Legal & Certification",
    }),
  component: DocumentsPage,
});

type CardDoc = ViewerDoc & {
  thumb?: string;
  excerpt: string;
  logo?: string;
  cta: string;
};

function DocCard({
  doc,
  onOpen,
  viewLabel,
}: {
  doc: CardDoc;
  onOpen: () => void;
  viewLabel: string;
}) {
  return (
    <article className="doc-card">
      <button
        type="button"
        className="doc-thumb-btn"
        onClick={onOpen}
        aria-label={`${viewLabel} — ${doc.title}`}
      >
        <div className="doc-thumb-frame">
          <AfsFrame>
            <img
              src={doc.thumb ?? doc.src}
              alt=""
              className="doc-thumb-img"
              loading="lazy"
              decoding="async"
            />
          </AfsFrame>
          <span className="doc-thumb-cta">
            <svg
              viewBox="0 0 24 24"
              width={15}
              height={15}
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              aria-hidden
            >
              <path d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-4.35-4.35" />
            </svg>
            {viewLabel}
          </span>
        </div>
      </button>
      <div className="doc-card-body">
        {doc.logo ? <img src={doc.logo} alt="" className="doc-card-logo" loading="lazy" /> : null}
        <h3>{doc.title}</h3>
        <p className="doc-card-meta">{doc.meta}</p>
        <p className="doc-card-excerpt">{doc.excerpt}</p>
        <button type="button" className="link-arrow doc-card-link" onClick={onOpen}>
          {doc.cta}
        </button>
      </div>
    </article>
  );
}

// Scans ship as lightweight WebP (full + card thumbnail); the original file stays downloadable.
const webp = (path: string) => {
  const stem = path.replace(/\.(png|jpe?g)$/i, "");
  return { src: `${stem}.webp`, thumb: `${stem}.thumb.webp`, download: path };
};

function DocumentsPage() {
  const { t } = useSite();
  const [active, setActive] = useState<number | null>(null);

  const sections = useMemo(() => {
    const legal: CardDoc[] = LEGAL_DOCUMENTS.map((d) => ({
      id: `legal-${d.id}`,
      title: d.title,
      meta: `${d.date} · ${d.issuer}`,
      ...webp(d.document),
      alt: d.title,
      group: t("docs.legal.label"),
      excerpt: d.summary,
      cta: t("docs.viewCert"),
    }));
    const awards: CardDoc[] = AWARD_DOCUMENTS.map((d) => ({
      id: `award-${d.id}`,
      title: d.title,
      meta: `${d.date} · ${d.issuer}`,
      ...webp(d.document),
      alt: d.title,
      group: t("docs.awards.label"),
      excerpt: d.summary,
      cta: t("docs.viewCert"),
    }));
    const letters: CardDoc[] = TESTIMONIALS.map((d) => ({
      id: `letter-${d.id}`,
      title: d.org,
      meta: `${d.date} · ${d.name}, ${d.role}`,
      src: d.document,
      alt: `${d.org} recommendation letter`,
      group: t("docs.grid.label"),
      excerpt: d.quote,
      logo: d.logo,
      cta: t("docs.viewFull"),
    }));
    return [
      { key: "legal", tone: "", docs: legal },
      { key: "awards", tone: " off", docs: awards },
      { key: "grid", tone: "", docs: letters },
    ] as const;
  }, [t]);

  // One flat list so the viewer can page through every document on the page.
  const allDocs = useMemo(() => sections.flatMap((s) => s.docs), [sections]);
  const offsets = useMemo(() => {
    let n = 0;
    return sections.map((s) => {
      const start = n;
      n += s.docs.length;
      return start;
    });
  }, [sections]);

  return (
    <>
      <PageHero
        label={t("docs.hero.label")}
        title={t("docs.hero.h1a")}
        accent={t("docs.hero.h1b")}
        lead={t("docs.hero.lead")}
        image={photos.heroLegal}
      />

      {sections.map((section, si) => (
        <section key={section.key} className={`section${section.tone}`}>
          <div className="wrap">
            <span className="label blue">{t(`docs.${section.key}.label`)}</span>
            <h2 style={{ fontSize: "clamp(28px,3vw,42px)", marginTop: 12 }}>
              {t(`docs.${section.key}.h2a`)} <b>{t(`docs.${section.key}.h2b`)}</b>
            </h2>
            <p className="lead" style={{ maxWidth: 640, marginTop: 16 }}>
              {t(`docs.${section.key}.lead`)}
            </p>

            <div className="doc-grid">
              {section.docs.map((doc, i) => (
                <DocCard
                  key={doc.id}
                  doc={doc}
                  viewLabel={t("docs.view")}
                  onOpen={() => setActive(offsets[si] + i)}
                />
              ))}
            </div>
          </div>
        </section>
      ))}

      {active !== null && (
        <DocumentViewer
          docs={allDocs}
          index={active}
          onChange={setActive}
          onClose={() => setActive(null)}
        />
      )}
    </>
  );
}
