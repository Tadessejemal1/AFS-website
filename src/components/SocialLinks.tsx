import { useSite } from "@/lib/site-context";
import type { ReactNode } from "react";
import { SOCIAL_LINKS } from "@/lib/site-contact";

type Key = keyof typeof SOCIAL_LINKS;

const svg = (children: ReactNode) => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
    {children}
  </svg>
);

const ICONS: Record<Key, ReactNode> = {
  telegram: svg(
    <path
      fill="currentColor"
      d="M21.4 3.6 2.9 10.8c-1 .4-1 1.8.1 2.1l4.6 1.4 1.8 5.6c.3.9 1.4 1.1 2 .4l2.6-2.6 4.6 3.4c.8.6 1.9.1 2.1-.9l3-14.9c.2-1.1-.9-2-2-1.7Zm-3.1 4L10 15l-.4 3.2-1.3-4.1 10-6.5Z"
    />,
  ),
  whatsapp: svg(
    <>
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
        d="M4 20l1.2-3.9A8.5 8.5 0 1 1 8 19Z"
      />
      <path
        fill="currentColor"
        d="M9.1 7.6c.2-.4.5-.4.7-.4h.5c.2 0 .4 0 .5.4l.7 1.6c.1.2 0 .4-.1.6l-.5.6c-.1.1-.2.3 0 .5.6 1 1.4 1.8 2.5 2.4.2.1.4.1.5-.1l.6-.7c.2-.2.4-.2.6-.1l1.6.7c.2.1.3.3.3.5 0 .6-.3 1.4-1 1.7-.7.3-1.6.4-3.4-.4a9.3 9.3 0 0 1-3.8-3.6c-.6-1-.7-2-.4-2.7.1-.4.4-.8.7-1Z"
      />
    </>,
  ),
  facebook: svg(
    <path
      fill="currentColor"
      d="M13.5 21v-7.5H16l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8.1v3h2.5V21h2.9Z"
    />,
  ),
  instagram: svg(
    <>
      <rect
        x="3.5"
        y="3.5"
        width="17"
        height="17"
        rx="5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" />
    </>,
  ),
  tiktok: svg(
    <path
      fill="currentColor"
      d="M14.5 3h2.7c.2 1.9 1.5 3.4 3.3 3.7v2.8a6.6 6.6 0 0 1-3.3-1V15a5.8 5.8 0 1 1-5.8-5.8c.3 0 .6 0 .9.1v2.9a3 3 0 1 0 2.2 2.8V3Z"
    />,
  ),
  linkedin: svg(
    <path
      fill="currentColor"
      d="M4.6 9h3v11h-3V9Zm1.5-5a1.7 1.7 0 1 1 0 3.5 1.7 1.7 0 0 1 0-3.5ZM10 9h2.9v1.5c.4-.8 1.4-1.7 3-1.7 3.1 0 3.6 2 3.6 4.7V20h-3v-5.8c0-1.4 0-3.1-1.9-3.1s-2.2 1.5-2.2 3V20h-3V9Z"
    />,
  ),
  youtube: svg(
    <path
      fill="currentColor"
      d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8ZM10 15V9l5.2 3L10 15Z"
    />,
  ),
};

const LABELS: Record<Key, string> = {
  telegram: "Telegram",
  whatsapp: "WhatsApp",
  facebook: "Facebook",
  instagram: "Instagram",
  tiktok: "TikTok",
  linkedin: "LinkedIn",
  youtube: "YouTube",
};

function hrefFor(key: Key, value: string): string {
  if (key === "whatsapp") return `https://wa.me/${value.replace(/\D/g, "")}`;
  return value;
}

/** Every platform; href is null until its link is filled in SOCIAL_LINKS. */
export function socialEntries() {
  return (Object.keys(SOCIAL_LINKS) as Key[]).map((k) => {
    const v = SOCIAL_LINKS[k].trim();
    return { key: k, href: v ? hrefFor(k, v) : null, label: LABELS[k], icon: ICONS[k] };
  });
}

/**
 * AFS social media links. "buttons" = labelled pills (Contact page),
 * "icons" = round icon buttons (footer). A platform without a link yet is
 * shown faded and not clickable, with a "coming soon" note under the buttons.
 */
export function SocialLinks({ variant }: { variant: "buttons" | "icons" }) {
  const { t } = useSite();
  const soon = t("social.soon");
  // Platforms that already have a link come first.
  const items = socialEntries().sort((a, b) => Number(!a.href) - Number(!b.href));
  return (
    <ul className={`social-links social-${variant}`}>
      {items.map((s) => (
        <li key={s.key}>
          {s.href ? (
            <a
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`social-${s.key}`}
              aria-label={variant === "icons" ? `AFS on ${s.label}` : undefined}
              title={variant === "icons" ? s.label : undefined}
            >
              {s.icon}
              {variant === "buttons" ? <span>{s.label}</span> : null}
            </a>
          ) : (
            <span
              className={`social-${s.key} is-soon`}
              aria-label={`AFS on ${s.label} — ${soon}`}
              title={`${s.label} — ${soon}`}
            >
              {s.icon}
              {variant === "buttons" ? <span>{s.label}</span> : null}
            </span>
          )}
        </li>
      ))}
      {variant === "buttons" && items.some((s) => !s.href) ? (
        <li className="social-soon-note">{t("social.soonNote")}</li>
      ) : null}
    </ul>
  );
}
