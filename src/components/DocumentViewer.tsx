import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useSite } from "@/lib/site-context";
import { AfsFrame } from "@/components/AfsFrame";

export type ViewerDoc = {
  id: string;
  title: string;
  meta: string;
  src: string;
  /** Original file offered by the download button (defaults to `src`). */
  download?: string;
  alt: string;
  group: string;
};

const MIN_ZOOM = 1;
const MAX_ZOOM = 4;
const STEP = 0.5;

function Icon({ d, size = 18 }: { d: string; size?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d={d} />
    </svg>
  );
}

const ICONS = {
  close: "M18 6 6 18M6 6l12 12",
  prev: "M15 18l-6-6 6-6",
  next: "M9 6l6 6-6 6",
  zoomIn: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-4.35-4.35M11 8v6M8 11h6",
  zoomOut: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-4.35-4.35M8 11h6",
  fit: "M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5",
  open: "M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5",
  download: "M12 4v11M7 10l5 5 5-5M5 20h14",
};

export function DocumentViewer({
  docs,
  index,
  onChange,
  onClose,
}: {
  docs: ViewerDoc[];
  index: number;
  onChange: (i: number) => void;
  onClose: () => void;
}) {
  const { t } = useSite();
  const doc = docs[index];
  const [zoom, setZoom] = useState(1);
  const [loaded, setLoaded] = useState(false);
  const [fitWidth, setFitWidth] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const frameRef = useRef<HTMLSpanElement>(null);

  // Width of the image when it is fitted to the screen — zoom scales from this.
  const measureFit = useCallback(() => {
    const img = imgRef.current;
    const stage = stageRef.current;
    if (!img || !stage || !img.naturalWidth) return;
    const cs = getComputedStyle(stage);
    // Room taken by the frame around the image (moulding + mat + plaque)
    let extraW = 0;
    let extraH = 0;
    const frame = frameRef.current;
    if (frame) {
      const fr = frame.getBoundingClientRect();
      const ir = img.getBoundingClientRect();
      extraW = fr.width - ir.width;
      extraH = fr.height - ir.height;
    }
    const availW =
      stage.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) - extraW;
    const availH =
      stage.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom) - extraH;
    const scale = Math.min(availW / img.naturalWidth, availH / img.naturalHeight, 1.6);
    setFitWidth(Math.round(img.naturalWidth * scale));
  }, []);

  useEffect(() => {
    window.addEventListener("resize", measureFit);
    return () => window.removeEventListener("resize", measureFit);
  }, [measureFit]);
  const closeRef = useRef<HTMLButtonElement>(null);

  const go = useCallback(
    (dir: 1 | -1) => onChange((index + dir + docs.length) % docs.length),
    [index, docs.length, onChange],
  );
  const zoomBy = useCallback((delta: number) => {
    setZoom((z) => Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, +(z + delta).toFixed(2))));
  }, []);

  // Reset zoom + loading state whenever the document changes.
  useEffect(() => {
    setZoom(1);
    setLoaded(false);
    stageRef.current?.scrollTo({ top: 0, left: 0 });
  }, [index]);

  // Lock page scroll, focus the dialog, restore focus on close.
  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
      prevFocus?.focus?.();
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "+" || e.key === "=") zoomBy(STEP);
      else if (e.key === "-") zoomBy(-STEP);
      else if (e.key === "0") setZoom(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, zoomBy, onClose]);

  // Ctrl/⌘ + wheel (and trackpad pinch) zooms instead of scrolling the page.
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      zoomBy(e.deltaY < 0 ? 0.25 : -0.25);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [zoomBy]);

  if (!doc || typeof document === "undefined") return null;

  const zoomed = zoom > 1;
  const downloadSrc = doc.download ?? doc.src;
  const fileName = downloadSrc.split("/").pop() ?? "document";

  return createPortal(
    <div className="dv" role="dialog" aria-modal="true" aria-label={doc.title}>
      <div className="dv-backdrop" onClick={onClose} />

      <header className="dv-bar">
        <div className="dv-title">
          <span className="dv-group">
            {doc.group} · {index + 1} / {docs.length}
          </span>
          <h2>{doc.title}</h2>
          <p>{doc.meta}</p>
        </div>
        <div className="dv-tools">
          <button
            type="button"
            onClick={() => zoomBy(-STEP)}
            disabled={zoom <= MIN_ZOOM}
            aria-label={t("docs.viewer.zoomOut")}
            title={t("docs.viewer.zoomOut")}
          >
            <Icon d={ICONS.zoomOut} />
          </button>
          <span className="dv-zoom" aria-live="polite">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={() => zoomBy(STEP)}
            disabled={zoom >= MAX_ZOOM}
            aria-label={t("docs.viewer.zoomIn")}
            title={t("docs.viewer.zoomIn")}
          >
            <Icon d={ICONS.zoomIn} />
          </button>
          <button
            type="button"
            onClick={() => setZoom(1)}
            disabled={!zoomed}
            aria-label={t("docs.viewer.fit")}
            title={t("docs.viewer.fit")}
          >
            <Icon d={ICONS.fit} />
          </button>
          <span className="dv-sep" aria-hidden />
          <a
            href={doc.src}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t("docs.viewer.open")}
            title={t("docs.viewer.open")}
          >
            <Icon d={ICONS.open} />
          </a>
          <a
            href={downloadSrc}
            download={fileName}
            aria-label={t("docs.viewer.download")}
            title={t("docs.viewer.download")}
          >
            <Icon d={ICONS.download} />
          </a>
          <button
            ref={closeRef}
            type="button"
            className="dv-close"
            onClick={onClose}
            aria-label={t("docs.viewer.close")}
            title={t("docs.viewer.close")}
          >
            <Icon d={ICONS.close} size={20} />
          </button>
        </div>
      </header>

      <div
        ref={stageRef}
        className={`dv-stage${zoomed ? " is-zoomed" : ""}`}
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        {!loaded && <div className="dv-spinner" aria-hidden />}
        <AfsFrame size="large" frameRef={frameRef}>
          <img
            key={doc.src}
            src={doc.src}
            alt={doc.alt}
            className={`dv-img${loaded ? " is-loaded" : ""}`}
            ref={imgRef}
            style={fitWidth ? { width: `${Math.round(fitWidth * zoom)}px` } : undefined}
            onLoad={() => {
              measureFit();
              setLoaded(true);
            }}
            onClick={() => setZoom((z) => (z > 1 ? 1 : 2))}
            draggable={false}
          />
        </AfsFrame>
      </div>

      {docs.length > 1 && (
        <>
          <button
            type="button"
            className="dv-nav dv-prev"
            onClick={() => go(-1)}
            aria-label={t("docs.viewer.prev")}
          >
            <Icon d={ICONS.prev} size={26} />
          </button>
          <button
            type="button"
            className="dv-nav dv-next"
            onClick={() => go(1)}
            aria-label={t("docs.viewer.next")}
          >
            <Icon d={ICONS.next} size={26} />
          </button>
        </>
      )}

      <p className="dv-hint">{t("docs.viewer.hint")}</p>
    </div>,
    document.body,
  );
}
