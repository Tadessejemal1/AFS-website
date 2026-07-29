import { createFileRoute } from "@tanstack/react-router";
import { media, videos } from "@/lib/afs-media";
import { useSite } from "@/lib/site-context";

export const Route = createFileRoute("/facilities")({
  head: () => ({
    meta: [
      { title: "Facilities — AFS International" },
      { name: "description", content: "3,000+ m² of engineered service capacity in Gotera, Addis Ababa." },
      { property: "og:title", content: "Facilities — AFS International" },
      { property: "og:description", content: "Workshop facility and key equipment inventory." },
    ],
  }),
  component: FacilitiesPage,
});

const facImgs = [
  { src: media.serviceCenter, cap: "Service center — Addis Ababa" },
  { src: media.liftService, cap: "Fleet servicing bay" },
  { src: media.area, cap: "Main workshop floor" },
  { src: media.toolBench, cap: "Tooling & inspection benches" },
  { src: media.compressor, cap: "Air compressor systems" },
  { src: media.pit, cap: "Vehicle inspection pit" },
];
const ROOMS = [
  { src: media.toolsRoom, key: "tools" },
  { src: media.spareParts, key: "spare" },
  { src: media.electricRoom, key: "electric" },
  { src: media.engineRoom, key: "engine" },
] as const;
const EQ = ["01", "02", "03", "04", "05"] as const;

function FacilitiesPage() {
  const { t } = useSite();
  return (
    <>
      <section className="page-hero">
        <div className="wrap hero-content">
          <div className="label">{t("fac.hero.label")}</div>
          <h1>{t("fac.hero.h1a")} <b>{t("fac.hero.h1b")}</b></h1>
          <p className="lead">{t("fac.hero.lead")}</p>
        </div>
      </section>

      <section className="section off">
        <div className="wrap">
          <h2 style={{ fontSize: "clamp(28px,3vw,42px)", marginBottom: 40 }}>{t("fac.show.h2a")} <b>{t("fac.show.h2b")}</b></h2>
          <div className="fac-grid">
            {facImgs.map((f, i) => (
              <div key={i} className="fac-img">
                <img src={f.src} alt={f.cap} loading="lazy" />
                <span className="fac-cap">{f.cap}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="svc-head">
            <span className="label blue">{t("fac.rooms.label")}</span>
            <h2>{t("fac.rooms.h2a")} <b>{t("fac.rooms.h2b")}</b></h2>
            <p>{t("fac.rooms.p")}</p>
          </div>
          <div className="fac-rooms-grid">
            {ROOMS.map((r) => (
              <figure key={r.key} className="fac-room">
                <img src={r.src} alt={t(`fac.rooms.${r.key}`)} loading="lazy" />
                <figcaption>{t(`fac.rooms.${r.key}`)}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section off">
        <div className="wrap">
          <div className="svc-head">
            <span className="label blue">{t("fac.video.label")}</span>
            <h2>{t("fac.video.h2a")} <b>{t("fac.video.h2b")}</b></h2>
            <p>{t("fac.video.p")}</p>
          </div>
          <div className="fac-video-grid">
            {videos.map((v) => (
              <figure key={v.key} className="fac-video">
                <video
                  src={v.src}
                  controls
                  muted
                  playsInline
                  preload="metadata"
                  poster={v.poster}
                />
                <figcaption>{t(`fac.v.${v.key}`)}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 style={{ fontSize: "clamp(28px,3vw,42px)", marginBottom: 40 }}>{t("fac.eq.h2a")} <b>{t("fac.eq.h2b")}</b></h2>
          <div className="row-list">
            {EQ.map((n) => (
              <div key={n} className="row-item">
                <div className="rn">{n}</div>
                <h4>{t(`fac.eq.${n}.t`)}</h4>
                <p>{t(`fac.eq.${n}.d`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
