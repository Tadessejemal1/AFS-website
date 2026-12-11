import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import { pageHead } from "@/lib/seo";
import { media } from "@/lib/afs-media";
import { useSite } from "@/lib/site-context";

export const Route = createFileRoute("/sustainability")({
  head: () =>
    pageHead({
      path: "/sustainability",
      title: "Health, Safety & Sustainability — AFS International",
      description:
        "AFS International's HSE policy, environmental protection, waste management and EV readiness across every fleet service job.",
      crumb: "Sustainability",
    }),
  component: SustainabilityPage,
});

const ROWS = ["01", "02", "03", "04", "05"] as const;

const HSE = [
  { src: media.safetyLifting, key: "lifting" },
  { src: media.safetyGrinding, key: "grinding" },
  { src: media.wasteBins, key: "waste" },
  { src: media.safetyGas, key: "gas" },
  { src: media.firstAid, key: "firstaid" },
] as const;

function SustainabilityPage() {
  const { t } = useSite();
  return (
    <>
      <PageHero
        label={t("sus.hero.label")}
        title={t("sus.hero.h1a")}
        accent={t("sus.hero.h1b")}
        lead={t("sus.hero.lead")}
        image={media.safetyLifting}
      />
      <section className="section">
        <div className="wrap">
          <div className="row-list">
            {ROWS.map((n) => (
              <div key={n} className="row-item">
                <div className="rn">{n}</div>
                <h4>{t(`sus.r.${n}.t`)}</h4>
                <p>{t(`sus.r.${n}.d`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section off">
        <div className="wrap">
          <div className="svc-head">
            <span className="label blue">{t("sus.gallery.label")}</span>
            <h2>
              {t("sus.gallery.h2a")} <b>{t("sus.gallery.h2b")}</b>
            </h2>
          </div>
          <div className="fac-rooms-grid">
            {HSE.map((h) => (
              <figure key={h.key} className="fac-room">
                <img src={h.src} alt={t(`sus.g.${h.key}`)} loading="lazy" />
                <figcaption>{t(`sus.g.${h.key}`)}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
