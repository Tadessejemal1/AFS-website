import { useEffect } from "react";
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

// Each row has an anchor id so the homepage "Learn more" cards can jump straight to it.
const ROWS = [
  { k: "r1", id: "fleet-management", image: photos.serviceBays },
  { k: "r2", id: "preventive-maintenance", image: photos.svcPreventive },
  { k: "r3", id: "repairs", image: photos.svcRepairs },
  { k: "r7", id: "engine-overhaul", image: photos.roomEngine },
  { k: "r4", id: "diagnostics", image: photos.diagnostics },
  { k: "r6", id: "ev-service", image: img.evCenter },
  { k: "r5", id: "body-paint", image: photos.svcBodyPaint },
  { k: "r8", id: "spare-parts", image: photos.spareParts },
  { k: "r9", id: "roadside-assistance", image: media.area },
] as const;

const TOOL_BLOCKS = ["light", "heavy", "safety"] as const;

function ServicesPage() {
  const { t } = useSite();
  // Opening /services#section directly (e.g. a shared link): jump to that section.
  // Runs twice because photos above it can shift the layout as they load.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    const go = () => document.getElementById(id)?.scrollIntoView({ block: "start" });
    const t1 = window.setTimeout(go, 50);
    const t2 = window.setTimeout(go, 700);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);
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
        const rev = i % 2 === 1;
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
          <div key={r.k} id={r.id} className={`media-teaser${rev ? " rev" : ""}`}>
            {rev ? (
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
