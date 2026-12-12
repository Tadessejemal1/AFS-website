import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import { HowItWorks } from "@/components/HowItWorks";
import { pageHead } from "@/lib/seo";
import { img } from "@/lib/afs-images";
import { media, photos } from "@/lib/afs-media";
import { useSite } from "@/lib/site-context";

export const Route = createFileRoute("/services")({
  head: () =>
    pageHead({
      path: "/services",
      title: "Fleet Maintenance, Repair & EV Services — AFS International",
      description:
        "Fleet management, preventive maintenance, engine overhaul, diagnostics, body & paint and EV service in Addis Ababa, delivered to manufacturer standards.",
      crumb: "Services",
    }),
  component: ServicesPage,
});

const ROWS = [
  { k: "r1", image: photos.serviceBays, rev: false },
  { k: "r2", image: photos.svcPreventive, rev: true },
  { k: "r3", image: photos.svcRepairs, rev: false },
  { k: "r4", image: photos.diagnostics, rev: true },
  { k: "r5", image: photos.svcBodyPaint, rev: false },
  { k: "r6", image: img.ev, rev: true },
] as const;

const TOOL_BLOCKS = ["light", "heavy", "safety"] as const;

function ServicesPage() {
  const { t } = useSite();
  const coreItems = t("services.core.items").split("|");
  return (
    <>
      <PageHero
        label={t("services.hero.label")}
        title={t("services.hero.h1a")}
        accent={t("services.hero.h1b")}
        lead={t("services.hero.lead")}
        image={photos.heroServices}
      />

      {ROWS.map((r, i) => {
        const label = t(`services.${r.k}.label`);
        const t1 = t(`services.${r.k}.t1`);
        const t2 = t(`services.${r.k}.t2`);
        const body = t(`services.${r.k}.body`);
        const cap = t(`services.${r.k}.cap`);
        const copy = (
          <div className="media-copy">
            <span className="label blue">{label}</span>
            <h3>
              {t1} <b>{t2}</b>
            </h3>
            <p>{body}</p>
            <Link to="/contact" className="link-arrow">
              {t("common.requestService")}
            </Link>
          </div>
        );
        const media = (
          <div className="media-img">
            <img src={r.image} alt={cap} loading="lazy" />
            <span>{cap}</span>
          </div>
        );
        return (
          <div key={i} className={`media-teaser${r.rev ? " rev" : ""}`}>
            {r.rev ? (
              <>
                {copy}
                {media}
              </>
            ) : (
              <>
                {media}
                {copy}
              </>
            )}
          </div>
        );
      })}

      <HowItWorks />

      <section className="section off">
        <div className="wrap">
          <div className="svc-head">
            <span className="label blue">{t("services.core.label")}</span>
            <h2>
              {t("services.core.h2a")} <b>{t("services.core.h2b")}</b>
            </h2>
            <p>{t("services.core.p")}</p>
          </div>
          <div className="svc-core-grid">
            {coreItems.map((item, i) => (
              <div key={i} className="svc-core-item">
                <span className="n">{String(i + 1).padStart(2, "0")}</span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section off">
        <div className="wrap">
          <div className="svc-head">
            <span className="label blue">{t("services.tools.label")}</span>
            <h2>
              {t("services.tools.h2a")} <b>{t("services.tools.h2b")}</b>
            </h2>
            <p>{t("services.tools.p")}</p>
          </div>
          <div className="svc-tools">
            {TOOL_BLOCKS.map((b) => (
              <div key={b} className="svc-tool-block">
                <h4>{t(`services.tools.${b}.t`)}</h4>
                <p>{t(`services.tools.${b}.p`)}</p>
                <ul className="svc-tool-list">
                  {t(`services.tools.${b}.items`)
                    .split("|")
                    .map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="svc-tools-close">{t("services.tools.close")}</p>
        </div>
      </section>
    </>
  );
}
