import { createFileRoute } from "@tanstack/react-router";
import { media } from "@/lib/afs-media";
import { useSite } from "@/lib/site-context";

export const Route = createFileRoute("/sustainability")({
  head: () => ({
    meta: [
      { title: "Sustainability — AFS International" },
      { name: "description", content: "HSE policy, environmental protection, waste management, EV readiness." },
      { property: "og:title", content: "Sustainability — AFS International" },
      { property: "og:description", content: "Safe operations. Sustainable growth." },
    ],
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
      <section className="page-hero">
        <div className="wrap hero-content">
          <div className="label">{t("sus.hero.label")}</div>
          <h1>{t("sus.hero.h1a")} <b>{t("sus.hero.h1b")}</b></h1>
        </div>
      </section>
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
            <h2>{t("sus.gallery.h2a")} <b>{t("sus.gallery.h2b")}</b></h2>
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
