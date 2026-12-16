import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import { media, photos } from "@/lib/afs-media";
import { pageHead } from "@/lib/seo";
import { useSite } from "@/lib/site-context";
import { TEAM_MEMBERS, TEAM_PHOTO } from "@/lib/afs-team";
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

// The organogram as text (from the February 2026 chart), shown on small screens
// where the chart image is too small to read. "A > B > C" is a reporting line.
const ORG_TOP = [
  "Managing Director",
  "Internal Auditor (reports to the Managing Director)",
  "General Manager",
  "IT Head · Executive Secretary (report to the General Manager)",
];
const ORG_DEPTS: { head: string; lines: string[] }[] = [
  {
    head: "Technical Manager",
    lines: [
      "Tools Room",
      "Customer Service Supervisor > Service Advisors > Warranty & Billing Officer > Time Keeper",
      "Service Section Head (FOC) > Foreman > Senior Mechanics > Junior Mechanics",
      "Electrical & Diagnostic Section Head > Diagnostic Technician > Senior Electrician > Junior Electricians",
      "Body & Painting Section Head > Senior Body Painter > Junior Body Painter > Junior Panel Beaters",
      "Car Cleaning / Polishing Section Head > Denter > Sanding & Polishing > Car Wash",
    ],
  },
  {
    head: "Spare Parts & Logistics Manager",
    lines: ["Spare Parts Supervisor > Tire & Battery Sales Officer > Store Keeper > Part Picker"],
  },
  {
    head: "Marketing Manager",
    lines: [
      "Tender Sales & Marketing Officer > Senior Sales Officer",
      "Digital Marketing & Media Officer",
    ],
  },
  {
    head: "Finance & Administration Manager",
    lines: [
      "Senior Accountant > A/R Officer > Junior Accountants",
      "Procurement Liaison Officer",
      "Property Administration > Cashier",
    ],
  },
  {
    head: "HR & General Service Manager",
    lines: ["HR Officer", "General Service Officer > Drivers · Janitors · Guards"],
  },
];

/** Readable, tap-to-expand version of the organogram for phones. */
function OrgList() {
  return (
    <div className="org-list" aria-label="Organogram by department">
      <ol className="org-top">
        {ORG_TOP.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ol>
      {ORG_DEPTS.map((d) => (
        <details key={d.head}>
          <summary>{d.head}</summary>
          <ul>
            {d.lines.map((line) => (
              <li key={line}>
                {line.split(" > ").map((step, i) => (
                  <span key={step} className="org-step">
                    {i > 0 ? (
                      <span className="org-arrow" aria-hidden="true">
                        ↳
                      </span>
                    ) : null}
                    {step}
                  </span>
                ))}
              </li>
            ))}
          </ul>
        </details>
      ))}
    </div>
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
        <div className="wrap two-col">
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
          <div>
            <span className="label blue">{t("about.mvv.mission")}</span>
            <p style={{ color: "var(--ink)", fontSize: 16, marginBottom: 28 }}>
              {t("about.mvv.missionP")}
            </p>
            <span className="label blue">{t("about.mvv.vision")}</span>
            <p style={{ color: "var(--ink)", fontSize: 16, marginBottom: 28 }}>
              {t("about.mvv.visionP")}
            </p>
            <span className="label blue">{t("about.mvv.values")}</span>
            <p style={{ fontSize: 14.5 }}>{t("about.mvv.valuesP")}</p>
          </div>
        </div>
      </section>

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

      <section className="section">
        <div className="wrap">
          <div className="sec-head" style={{ marginBottom: 32 }}>
            <span className="label blue">Organization</span>
            <h2 style={{ fontSize: "clamp(28px,3vw,42px)" }}>
              Our <b>Organogram</b>
            </h2>
            <p>
              A clear structure supporting excellence across technical, commercial and support
              functions — updated February 2026.
            </p>
          </div>
          <figure className="organogram">
            <div className="organogram-scroll">
              <a
                href={organogram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open full-size organogram"
              >
                <img
                  src={organogram}
                  alt="AFS Automotive Fleet Services International PLC — Organogram, February 2026"
                  loading="lazy"
                />
              </a>
            </div>
            <figcaption>
              <span className="hint-mobile">Tap the chart to open it full size and zoom</span>
              <span className="hint-desktop">Driven by Excellence — Committed to Service</span>
            </figcaption>
          </figure>
          <OrgList />
        </div>
      </section>
    </>
  );
}
