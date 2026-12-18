import type { ReactNode, Ref } from "react";

/** Certificate frame in AFS colours: logo-blue moulding, gold lip, ivory mat and an AFS plaque. */
export function AfsFrame({
  children,
  size = "card",
  frameRef,
}: {
  children: ReactNode;
  size?: "card" | "large";
  frameRef?: Ref<HTMLSpanElement>;
}) {
  return (
    <span className={`afs-frame afs-frame-${size}`} ref={frameRef}>
      <span className="afs-frame-mat">{children}</span>
      <span className="afs-plaque" aria-hidden="true">
        <img src="/brand/afs-mark.svg" alt="" />
        <span>{size === "large" ? "AFS International PLC" : "AFS"}</span>
      </span>
    </span>
  );
}
