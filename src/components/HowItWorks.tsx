import { Icon } from "@/components/home/icons";
import { useSite } from "@/lib/site-context";

const STEPS = [
  { n: "1", icon: "calendar" },
  { n: "2", icon: "search" },
  { n: "3", icon: "check" },
  { n: "4", icon: "truck" },
] as const;

/** "How it works" — four steps from booking to back on the road. */
export function HowItWorks() {
  const { t } = useSite();
  return (
    <section className="section how-it-works">
      <div className="wrap">
        <div className="svc-head">
          <span className="label blue">{t("home.process.label")}</span>
          <h2>
            {t("home.process.h2a")} <b>{t("home.process.h2b")}</b>
          </h2>
          <p>{t("home.process.lead")}</p>
        </div>
        <ol className="di-steps">
          {STEPS.map((s) => (
            <li key={s.n} className="di-step">
              <span className="di-step-ico">
                <Icon name={s.icon} size={26} />
                <span className="di-step-n">{s.n}</span>
              </span>
              <h4>{t(`home.process.${s.n}.t`)}</h4>
              <p>{t(`home.process.${s.n}.d`)}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
