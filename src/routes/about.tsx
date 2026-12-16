import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import { Icon } from "@/components/home/icons";
import { media, photos } from "@/lib/afs-media";
import { pageHead } from "@/lib/seo";
import { useSite } from "@/lib/site-context";
import { TEAM_MEMBERS, TEAM_PHOTO, TEAM_CEREMONY } from "@/lib/afs-team";
import organogram from "@/assets/afs-organogram.jpg";

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead({
      path: "/about",
      title: "About AFS International — Ethiopia's Fleet Service Partner Since 1999",
      description:
        "The story, leadership, mission and values of AFS International, serving Ethiopia's institutional and private fleets from Addis Ababa since 1999.",
      crumb: "About",
    }),
  component: AboutPage,
});

const PILLARS = ["01", "02", "03", "04", "05", "06"] as const;

const MISSION = [
  { n: "1", icon: "users" },
  { n: "2", icon: "search" },
  { n: "3", icon: "truck" },
] as const;
const VALUES = [
  { n: "1", icon: "eye" },
  { n: "2", icon: "heart" },
  { n: "3", icon: "tool" },
  { n: "4", icon: "trend" },
  { n: "5", icon: "award" },
  { n: "6", icon: "shield" },
  { n: "7", icon: "users" },
  { n: "8", icon: "gauge" },
] as const;

/** Vision, Mission & Core Values (content from the AFS Canva sheet). */
function MvvSection() {
  const { t } = useSite();
  return (
    <section className="section mvv" id="mission">
      <div className="wrap">
        <div className="mvv-head">
          <span className="label">{t("mvv.label")}</span>
          <h2>
            {t("mvv.h2a")} <b>{t("mvv.h2b")}</b>
          </h2>
        </div>

        <article className="mvv-vision">
          <div className="mvv-vision-icon">
            <Icon name="eye" size={28} />
          </div>
          <div className="mvv-vision-body">
            <span className="mvv-kicker">{t("about.mvv.vision")}</span>
            <p>{t("about.mvv.visionP")}</p>
          </div>
          <div className="mvv-year" aria-label={t("mvv.yearLabel")}>
            <strong>2032</strong>
            <span>{t("mvv.yearLabel")}</span>
          </div>
        </article>

        <div className="mvv-sub">
          <span className="mvv-kicker">{t("about.mvv.mission")}</span>
        </div>
        <div className="mvv-mission">
          {MISSION.map((m) => (
            <article className="mvv-card" key={m.n}>
              <div className="mvv-card-top">
                <span className="mvv-card-icon">
                  <Icon name={m.icon} size={24} />
                </span>
                <span className="mvv-num">0{m.n}</span>
              </div>
              <h3>{t(`mvv.m${m.n}.t`)}</h3>
              <p>{t(`mvv.m${m.n}.p`)}</p>
            </article>
          ))}
        </div>

        <div className="mvv-sub">
          <span className="mvv-kicker">{t("about.mvv.values")}</span>
        </div>
        <ul className="mvv-values">
          {VALUES.map((v) => (
            <li key={v.n}>
              <span className="mvv-value-icon">
                <Icon name={v.icon} size={20} />
              </span>
              {t(`mvv.v${v.n}`)}
            </li>
          ))}
        </ul>

        <p className="mvv-tagline">“{t("mvv.tagline")}”</p>
      </div>
    </section>
  );
}

const ORG_DEPTS = [
  { n: "1", icon: "tool" },
  { n: "2", icon: "layers" },
  { n: "3", icon: "award" },
  { n: "4", icon: "shield" },
  { n: "5", icon: "users" },
] as const;

/** "How we're organized": leadership + five departments; full chart behind a link. */
function OrgSection() {
  const { t } = useSite();
  return (
    <section className="section org-section">
      <div className="wrap">
        <div className="svc-head">
          <span className="label blue">{t("org.label")}</span>
          <h2>
            {t("org.h2a")} <b>{t("org.h2b")}</b>
          </h2>
          <p>{t("org.p")}</p>
        </div>

        <div className="org-lead">
          <div className="org-lead-box">
            <span className="org-lead-k">01</span>
            <strong>{t("org.md")}</strong>
          </div>
          <span className="org-lead-line" aria-hidden="true" />
          <div className="org-lead-box is-gm">
            <span className="org-lead-k">02</span>
            <strong>{t("org.gm")}</strong>
          </div>
          <ul className="org-support" aria-label={t("org.supportLabel")}>
            {t("org.support")
              .split("|")
              .map((x) => (
                <li key={x}>{x}</li>
              ))}
          </ul>
        </div>

        <div className="org-depts">
          {ORG_DEPTS.map((d) => (
            <article className="org-dept" key={d.n}>
              <span className="org-dept-icon">
                <Icon name={d.icon} size={22} />
              </span>
              <h3>{t(`org.d${d.n}.t`)}</h3>
              <p>{t(`org.d${d.n}.p`)}</p>
              <ul>
                {t(`org.d${d.n}.s`)
                  .split("|")
                  .map((x) => (
                    <li key={x}>{x}</li>
                  ))}
              </ul>
            </article>
          ))}
        </div>

        <a className="org-full" href={organogram} target="_blank" rel="noopener noreferrer">
          {t("org.full")} <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}

/** "Our People": group photo plus optional staff cards; hidden if both are empty. */
function TeamSection() {
  const { t, lang } = useSite();
  if (!TEAM_PHOTO && TEAM_MEMBERS.length === 0) return null;
  return (
    <section className="section off team-section" id="team">
      <div className="wrap">
        <div className="svc-head">
          <span className="label blue">{t("about.team.label")}</span>
          <h2>
            {t("about.team.h2a")} <b>{t("about.team.h2b")}</b>
          </h2>
          <p>{t("about.team.p")}</p>
        </div>
        {TEAM_PHOTO ? (
          <figure className="team-group">
            <img
              src={TEAM_PHOTO.src}
              alt={t("about.team.photoCap")}
              loading="lazy"
              decoding="async"
            />
            <figcaption>{t("about.team.photoCap")}</figcaption>
          </figure>
        ) : null}
        {TEAM_CEREMONY ? (
          <div className="team-moment">
            <figure className="team-moment-photo">
              <img
                src={TEAM_CEREMONY.src}
                alt={t("about.team.cerAlt")}
                loading="lazy"
                decoding="async"
              />
            </figure>
            <div className="team-moment-copy">
              <span className="label blue">{t("about.team.cerLabel")}</span>
              <h3>{t("about.team.cerH")}</h3>
              <p>{t("about.team.cerP")}</p>
            </div>
          </div>
        ) : null}
        {TEAM_MEMBERS.length > 0 ? (
          <div className="team-grid">
            {TEAM_MEMBERS.map((m) => {
              const name = (lang === "am" && m.nameAm) || m.name;
              const role = (lang === "am" && m.roleAm) || m.role;
              return (
                <figure className="team-card" key={m.photo}>
                  <div className="team-photo">
                    <img src={m.photo} alt={`${name} — ${role}`} loading="lazy" decoding="async" />
                  </div>
                  <figcaption>
                    <strong>{name}</strong>
                    <span>{role}</span>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        ) : null}
      </div>
    </section>
  );
}

function AboutPage() {
  const { t } = useSite();
  return (
    <>
      <PageHero
        label={t("about.hero.label")}
        title={t("about.hero.h1a")}
        accent={t("about.hero.h1b")}
        lead={t("about.hero.lead")}
        image={photos.heroAbout}
        className="ph-about"
      />

      <section className="section">
        <div className="wrap two-col story-solo">
          <div>
            <span className="label blue">{t("about.story.label")}</span>
            <h3>{t("about.story.h3")}</h3>
            <p>
              {t("about.story.p1a")}
              <b>{t("about.story.p1b")}</b>
              {t("about.story.p1c")}
            </p>
            <p>
              {t("about.story.p2a")}
              <b>{t("about.story.p2b")}</b>
              {t("about.story.p2c")}
            </p>
            <p>
              <b>{t("about.story.p3a")}</b>
              {t("about.story.p3b")}
            </p>
          </div>
        </div>
      </section>

      <MvvSection />

      <section className="section off">
        <div className="wrap">
          <h2 style={{ fontSize: "clamp(28px,3vw,42px)", marginBottom: 40 }}>
            {t("about.time.h2a")} <b>{t("about.time.h2b")}</b>
          </h2>
          <div className="timeline">
            <div className="t-row">
              <div className="yr">1999</div>
              <div>
                <h4>{t("about.time.r1.t")}</h4>
                <p>{t("about.time.r1.d")}</p>
              </div>
            </div>
            <div className="t-row">
              <div className="yr">{t("about.time.r2.y")}</div>
              <div>
                <h4>{t("about.time.r2.t")}</h4>
                <p>{t("about.time.r2.d")}</p>
              </div>
            </div>
            <div className="t-row">
              <div className="yr">2026</div>
              <div>
                <h4>{t("about.time.r3.t")}</h4>
                <p>{t("about.time.r3.d")}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 style={{ fontSize: "clamp(28px,3vw,42px)", marginBottom: 40 }}>
            {t("about.lead.h2")}
          </h2>
          <div className="lead-grid lead-single">
            <article className="lead-card lead-card-wide lead-card-office">
              <div className="lead-media">
                <img
                  src={photos.generalManager}
                  alt={`${t("about.gm.name")} — ${t("about.gm.title")}`}
                  loading="lazy"
                />
              </div>
              <div className="lead-body">
                <span className="label blue">{t("about.gm.label")}</span>
                <h3>{t("about.gm.name")}</h3>
                <p className="lead-role">{t("about.gm.title")}</p>
                <p>{t("about.gm.p")}</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <TeamSection />

      <section className="section off pillars-section">
        <div className="wrap">
          <div className="pillars-head">
            <h2>
              {t("about.pill.h2a")} <b>{t("about.pill.h2b")}</b>
            </h2>
            <div className="pillars-divider" />
          </div>
          <div className="ind-grid">
            {PILLARS.map((n) => (
              <div key={n} className="ind-card">
                <div className="ind-gold" />
                <span className="ind-num">{n}</span>
                <h4>{t(`about.pill.${n}.t`)}</h4>
                <p>{t(`about.pill.${n}.d`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <OrgSection />
    </>
  );
}
