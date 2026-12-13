import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { useSite } from "@/lib/site-context";
import { SITE_PHONE_TEL } from "@/lib/site-contact";

/**
 * Shared inner-page hero: photo backdrop, breadcrumb, headline, lead and the
 * two primary conversion paths (book an inspection / call now).
 */
export function PageHero({
  label,
  title,
  accent,
  lead,
  image,
  actions = true,
  className,
  children,
}: {
  label: string;
  title: string;
  accent?: string;
  lead?: string;
  image?: string;
  actions?: boolean;
  /** Extra class on the section, for page-specific styling. */
  className?: string;
  children?: ReactNode;
}) {
  const { t } = useSite();
  return (
    <section className={`page-hero ph${image ? " ph-has-img" : ""}${className ? ` ${className}` : ""}`}>
      {image ? (
        <div className="ph-media" aria-hidden>
          <img src={image} alt="" fetchPriority="high" decoding="async" />
        </div>
      ) : null}
      <div className="wrap hero-content ph-inner">
        <nav className="ph-crumbs" aria-label="Breadcrumb">
          <Link to="/">{t("nav.home")}</Link>
          <span aria-hidden>/</span>
          <span aria-current="page">{label}</span>
        </nav>
        <h1>
          {title} {accent ? <b>{accent}</b> : null}
        </h1>
        {lead ? <p className="lead">{lead}</p> : null}
        {actions ? (
          <div className="ph-actions">
            <Link to="/contact" className="di-btn di-btn-solid">
              {t("nav.cta")}
            </Link>
            <a href={`tel:${SITE_PHONE_TEL}`} className="di-btn di-btn-ghost">
              <svg
                viewBox="0 0 24 24"
                width={16}
                height={16}
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              {t("cta.call")}
            </a>
          </div>
        ) : null}
        {children}
      </div>
    </section>
  );
}
