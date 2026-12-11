import { Link } from "@tanstack/react-router";
import { useSite } from "@/lib/site-context";
import { SITE_PHONE_TEL } from "@/lib/site-contact";

/** Thumb-reach call / book bar shown on phones only (see .mab in styles.css). */
export function MobileActionBar() {
  const { t } = useSite();
  return (
    <div className="mab" role="region" aria-label={t("nav.contact")}>
      <a href={`tel:${SITE_PHONE_TEL}`} className="mab-btn mab-call">
        <svg
          viewBox="0 0 24 24"
          width={18}
          height={18}
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          aria-hidden
        >
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
        {t("cta.callShort")}
      </a>
      <Link to="/contact" className="mab-btn mab-book">
        {t("nav.cta")}
      </Link>
    </div>
  );
}
