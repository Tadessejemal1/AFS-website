import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import { pageHead } from "@/lib/seo";
import { media, photos, videos } from "@/lib/afs-media";
import { useSite } from "@/lib/site-context";

export const Route = createFileRoute("/facilities")({
  head: () =>
    pageHead({
      path: "/facilities",
      title: "Workshop & Facilities in Addis Ababa — AFS International",
      description:
        "Tour AFS International's 3,000+ m² workshop in Gotera, Addis Ababa: service bays, paint booth, electrical, engine and EV rooms, and key equipment.",
      crumb: "Facilities",
    }),
  component: FacilitiesPage,
});

const facImgs = [
  { src: media.serviceCenter, cap: "Service center — Addis Ababa" },
  { src: photos.facServiceBays, cap: "Multi-bay service line" },
  { src: photos.facPaintBooth, cap: "Automotive paint booth" },
  { src: photos.facWashBay, cap: "Car wash & detailing" },
  { src: photos.facRepairBay, cap: "Repair service bay & inspection pit" },
  { src: photos.facVehicleLift, cap: "Two-post vehicle lift" },
];
const ROOMS = [
  { src: photos.roomTools, key: "tools" },
  { src: photos.roomSpare, key: "spare" },
  { src: media.electricRoom, key: "electric" },
  { src: photos.roomEngine, key: "engine" },
] as const;
const EQ = ["01", "02", "03", "04", "05"] as const;

function FacilitiesPage() {
  const { t } = useSite();
  return (
    <>
      <PageHero
        label={t("fac.hero.label")}
        title={t("fac.hero.h1a")}
        accent={t("fac.hero.h1b")}
        lead={t("fac.hero.lead")}
        image={photos.heroFacilities}
      />

      <section className="section off">
        <div className="wrap">
          <h2 style={{ fontSize: "clamp(28px,3vw,42px)", marginBottom: 40 }}>
            {t("fac.show.h2a")} <b>{t("fac.show.h2b")}</b>
          </h2>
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
            <h2>
              {t("fac.rooms.h2a")} <b>{t("fac.rooms.h2b")}</b>
            </h2>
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
            <h2>
              {t("fac.video.h2a")} <b>{t("fac.video.h2b")}</b>
            </h2>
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
          <h2 style={{ fontSize: "clamp(28px,3vw,42px)", marginBottom: 40 }}>
            {t("fac.eq.h2a")} <b>{t("fac.eq.h2b")}</b>
          </h2>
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
