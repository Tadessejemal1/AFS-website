import { SITE_EMAIL, SITE_PHONE_DISPLAY, SITE_PHONE_TEL } from "@/lib/site-contact";

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function EmailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

type Variant = "header" | "footer" | "mobile" | "contact";

export function SiteContactLinks({ variant = "footer" }: { variant?: Variant }) {
  const className =
    variant === "header"
      ? "hdr-contact"
      : variant === "mobile"
        ? "m-contact"
        : variant === "contact"
          ? "contact-links"
          : "foot-contact";

  return (
    <div className={className}>
      <a className={`${className}-item`} href={`tel:${SITE_PHONE_TEL}`}>
        <PhoneIcon />
        <span>{SITE_PHONE_DISPLAY}</span>
      </a>
      <a className={`${className}-item`} href={`mailto:${SITE_EMAIL}`}>
        <EmailIcon />
        <span>{SITE_EMAIL.replace("@", "@\u200b")}</span>
      </a>
    </div>
  );
}
