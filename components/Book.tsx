"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import type { ContentsEntry, PageContent, Spread } from "@/lib/book";
import type { Photo } from "@/lib/photos.server";
import { siteConfig } from "@/lib/site-config";
import ExternalLink from "@/components/ExternalLink";

const pad = (n: number) => String(n).padStart(2, "0");

/* ------------------------------------------------------------------ */
/* Layout mode: two-page spreads on wide screens, single pages on phones */

const WIDE = "(min-width: 768px) and (min-aspect-ratio: 1/1)";
function subscribe(cb: () => void) {
  const mq = window.matchMedia(WIDE);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
const useWide = () =>
  useSyncExternalStore(
    subscribe,
    () => window.matchMedia(WIDE).matches,
    () => true
  );

/** One thing shown at a time: a whole spread, or a single page on phones. */
type Sheet =
  | { kind: "cover"; spread: number; spreadData: Extract<Spread, { kind: "cover" }> }
  | { kind: "spread"; spread: number; spreadData: Extract<Spread, { kind: "pages" }> }
  | { kind: "across"; spread: number; spreadData: Extract<Spread, { kind: "across" }> }
  | {
      kind: "page";
      spread: number;
      content: PageContent;
      page: number;
      side: "left" | "right";
      series?: string;
    };

function toSheets(spreads: Spread[], wide: boolean): Sheet[] {
  const sheets: Sheet[] = [];
  spreads.forEach((s, i) => {
    if (s.kind === "cover") sheets.push({ kind: "cover", spread: i, spreadData: s });
    else if (s.kind === "across") sheets.push({ kind: "across", spread: i, spreadData: s });
    else if (wide) sheets.push({ kind: "spread", spread: i, spreadData: s });
    else {
      for (const side of ["left", "right"] as const) {
        const content = s[side];
        if (content.kind === "blank") continue;
        sheets.push({
          kind: "page",
          spread: i,
          content,
          page: side === "left" ? s.leftPage : s.rightPage,
          side,
          series: s.series,
        });
      }
    }
  });
  return sheets;
}

/* ------------------------------------------------------------------ */

export default function Book({
  spreads,
  initialSpread = 0,
}: {
  spreads: Spread[];
  /** Spread to open on, e.g. a story picked from the home page contents. */
  initialSpread?: number;
}) {
  const wide = useWide();
  const sheets = useMemo(() => toSheets(spreads, wide), [spreads, wide]);

  // Position is tracked as a spread number so switching between spread and
  // single-page mode (rotating a tablet, resizing) keeps your place.
  const [spread, setSpread] = useState(initialSpread);
  const [pageSide, setPageSide] = useState<"left" | "right">("left");
  const [dir, setDir] = useState<1 | -1>(1);
  // A page turn in progress: the leaf swings from one spread to the next.
  const [turn, setTurn] = useState<{ from: number; to: number; dir: 1 | -1 } | null>(null);
  // The sheet just landed via a 3D turn: it is already fully drawn by the
  // leaf, so it must not also cross-fade in (that fade read as a flash).
  const [turned, setTurned] = useState(false);

  const exact = sheets.findIndex(
    (s) => s.spread === spread && (s.kind !== "page" || s.side === pageSide)
  );
  // On phones a blank page has no sheet of its own; fall forward to the next.
  const index =
    exact !== -1 ? exact : Math.max(0, sheets.findIndex((s) => s.spread >= spread));

  const goTo = useCallback(
    (i: number) => {
      const clamped = Math.max(0, Math.min(sheets.length - 1, i));
      if (clamped === index) return;
      const target = sheets[clamped];
      const d = clamped >= index ? 1 : -1;
      setDir(d);
      // Two open spreads: turn the page in 3D. Anything else (the cover,
      // single pages on phones, reduced motion) cross-fades instead.
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const useTurn = !reduce && isSpreadSized(sheets[index]) && isSpreadSized(target);
      setTurn(useTurn ? { from: index, to: clamped, dir: d } : null);
      setTurned(useTurn);
      setSpread(target.spread);
      setPageSide(target.kind === "page" ? target.side : "left");
    },
    [sheets, index]
  );
  const next = useCallback(() => goTo(index + 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1), [goTo, index]);
  const openSpread = useCallback(
    (spreadIndex: number) => {
      const i = sheets.findIndex((s) => s.spread === spreadIndex);
      if (i !== -1) goTo(i);
    },
    [sheets, goTo]
  );

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      // Leave Space, Enter, Home and End to a focused button, link or field.
      const t = e.target instanceof Element ? e.target : null;
      const onControl = !!t?.closest("a, button, input, select, textarea, [contenteditable]");
      if (onControl && (e.key === " " || e.key === "Home" || e.key === "End")) return;
      if (e.key === "ArrowRight" || e.key === "PageDown" || e.key === " ") {
        e.preventDefault();
        next();
      }
      if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        prev();
      }
      if (e.key === "Home") goTo(0);
      if (e.key === "End") goTo(sheets.length - 1);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev, goTo, sheets.length]);

  // Swipe on touch screens.
  const touchX = useRef<number | null>(null);

  const current = sheets[index];
  const status =
    current.kind === "cover"
      ? "Cover"
      : current.kind === "page"
        ? `Page ${current.page}`
        : `Pages ${current.spreadData.leftPage}–${current.spreadData.rightPage}`;

  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-5 bg-[#e7e4dd] px-[var(--gutter)] pt-16 pb-6">
      <div
        role="region"
        aria-label="Photo book. Use Previous and Next below, or the arrow keys, to turn pages."
        className="relative select-none"
        style={sheetSize(current, wide)}
        onClick={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          if (e.clientX - r.left < r.width / 2) prev();
          else next();
        }}
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          touchX.current = null;
          if (Math.abs(dx) > 40) {
            e.preventDefault();
            if (dx < 0) next();
            else prev();
          }
        }}
      >
        {/* Mount the neighbours too, hidden, so their photos are already
            loaded when the page turns. */}
        {turn && sheets[turn.from] && sheets[turn.to] && (
          <PageTurn
            key={`${turn.from}-${turn.to}`}
            from={sheets[turn.from]}
            to={sheets[turn.to]}
            dir={turn.dir}
            onDone={() => setTurn(null)}
          />
        )}
        {[index - 1, index, index + 1].map((i) => {
          const sheet = sheets[i];
          if (!sheet) return null;
          const active = i === index && !turn;
          return (
            <div
              key={`${sheet.kind}-${sheet.spread}-${sheet.kind === "page" ? sheet.side : ""}`}
              aria-hidden={!active}
              className="book-sheet absolute inset-0"
              data-active={active}
              data-dir={dir}
              style={
                !active ? { visibility: "hidden" } : turned ? { animation: "none" } : undefined
              }
            >
              <SheetView sheet={sheet} onOpenSpread={openSpread} preload={active} />
            </div>
          );
        })}
      </div>

      <nav
        aria-label="Book navigation"
        className="label flex w-full max-w-[640px] items-baseline justify-between gap-4"
      >
        <button
          type="button"
          onClick={prev}
          disabled={index === 0}
          className="-my-1.5 py-1.5 hover:underline disabled:opacity-30 disabled:hover:no-underline"
        >
          <span aria-hidden="true">← </span>Previous
        </button>
        <span className="text-muted tabular-nums" aria-live="polite">
          {status}
        </span>
        <span className="flex gap-5">
          <button type="button" onClick={() => openSpread(1)} className="-my-1.5 hidden py-1.5 hover:underline sm:inline">
            Contents
          </button>
          <button
            type="button"
            onClick={next}
            disabled={index === sheets.length - 1}
            className="-my-1.5 py-1.5 hover:underline disabled:opacity-30 disabled:hover:no-underline"
          >
            Next<span aria-hidden="true"> →</span>
          </button>
        </span>
      </nav>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page turn                                                           */

function isSpreadSized(sheet: Sheet | undefined) {
  return !!sheet && (sheet.kind === "spread" || sheet.kind === "across");
}

/** One half of a spread, cropped out of the full spread render. */
function Half({ sheet, side }: { sheet: Sheet; side: "left" | "right" }) {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div
        className="absolute inset-y-0 w-[200%]"
        style={{ left: side === "left" ? 0 : "-100%" }}
      >
        <SheetView sheet={sheet} onOpenSpread={() => {}} preload={false} />
      </div>
    </div>
  );
}

/**
 * The turning leaf. Turning forward, the right-hand page lifts off the
 * spine and swings over to the left; its back is the next spread's left
 * page. Underneath, the current left page and the next right page wait.
 * Turning back mirrors all of it.
 */
function PageTurn({
  from,
  to,
  dir,
  onDone,
}: {
  from: Sheet;
  to: Sheet;
  dir: 1 | -1;
  onDone: () => void;
}) {
  const fwd = dir === 1;
  return (
    <div
      aria-hidden
      className="absolute inset-0 z-10 shadow-[0_24px_50px_-20px_rgba(0,0,0,0.4)]"
      style={{ perspective: "2600px" }}
    >
      <div className="absolute inset-y-0 left-0 w-1/2">
        <Half sheet={fwd ? from : to} side="left" />
      </div>
      <div className="absolute inset-y-0 right-0 w-1/2">
        <Half sheet={fwd ? to : from} side="right" />
      </div>

      <div
        className="book-leaf absolute inset-y-0 w-1/2"
        data-dir={dir}
        style={{
          left: fwd ? "50%" : 0,
          transformOrigin: fwd ? "left center" : "right center",
          transformStyle: "preserve-3d",
        }}
        // Only the leaf's own animation ends the turn; the shading layers
        // inside it fire animationend too.
        onAnimationEnd={(e) => {
          if (e.target === e.currentTarget) onDone();
        }}
      >
        <div className="absolute inset-0 [backface-visibility:hidden]">
          <Half sheet={from} side={fwd ? "right" : "left"} />
          <div className="book-leaf-shade absolute inset-0" data-face="front" />
        </div>
        <div
          className="absolute inset-0 [backface-visibility:hidden]"
          style={{ transform: "rotateY(180deg)" }}
        >
          <Half sheet={to} side={fwd ? "left" : "right"} />
          <div className="book-leaf-shade absolute inset-0" data-face="back" />
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Sizes: fit the book to the screen, leaving room for header and nav  */

const AVAILABLE_H = "(100svh - 150px)";
const AVAILABLE_W = "(100vw - 2 * var(--gutter))";

function sheetSize(sheet: Sheet, wide: boolean): React.CSSProperties {
  // Spread = two 3:4 pages side by side (3:2). A cover is one page.
  const ratio = sheet.kind === "cover" || sheet.kind === "page" ? 3 / 4 : 3 / 2;
  const width =
    sheet.kind === "cover" && wide
      ? `min(calc(${AVAILABLE_W} / 2), calc(${AVAILABLE_H} * 0.75))`
      : `min(calc(${AVAILABLE_W}), calc(${AVAILABLE_H} * ${ratio}))`;
  return { width, aspectRatio: String(ratio) };
}

/* ------------------------------------------------------------------ */

function SheetView({
  sheet,
  onOpenSpread,
  preload,
}: {
  sheet: Sheet;
  onOpenSpread: (spread: number) => void;
  preload: boolean;
}) {
  switch (sheet.kind) {
    case "cover":
      return <Cover photo={sheet.spreadData.photo} preload={preload} />;

    case "page":
      return (
        <div className="book-paper relative h-full w-full shadow-[0_18px_40px_-18px_rgba(0,0,0,0.35)]">
          <Page
            content={sheet.content}
            page={sheet.page}
            side={sheet.side}
            series={sheet.series}
            onOpenSpread={onOpenSpread}
            preload={preload}
            sizes="100vw"
          />
        </div>
      );

    case "spread": {
      const s = sheet.spreadData;
      return (
        <div className="relative grid h-full w-full grid-cols-2 shadow-[0_24px_50px_-20px_rgba(0,0,0,0.4)]">
          <div className="book-paper relative">
            <Page content={s.left} page={s.leftPage} side="left" series={s.series} onOpenSpread={onOpenSpread} preload={preload} sizes="48vw" />
          </div>
          <div className="book-paper relative">
            <Page content={s.right} page={s.rightPage} side="right" series={s.series} onOpenSpread={onOpenSpread} preload={preload} sizes="48vw" />
          </div>
          <Gutter />
        </div>
      );
    }

    case "across": {
      const s = sheet.spreadData;
      return (
        <div className="book-paper relative h-full w-full overflow-hidden shadow-[0_24px_50px_-20px_rgba(0,0,0,0.4)] [container-type:inline-size]">
          {s.bleed ? (
            <Image
              src={s.photo.src}
              alt={s.photo.alt}
              fill
              sizes="100vw"
              preload={preload}
              className="object-cover"
            />
          ) : (
            <div className="absolute inset-x-[6%] top-[9%] bottom-[13%]">
              <Image
                src={s.photo.src}
                alt={s.photo.alt}
                fill
                sizes="90vw"
                preload={preload}
                className="object-contain"
              />
            </div>
          )}
          <div
            className={`absolute inset-x-[4.5%] bottom-[4%] flex items-baseline justify-between ${
              s.bleed ? "text-white mix-blend-difference" : ""
            }`}
            style={folioStyle}
          >
            <span className="tabular-nums">{s.leftPage}</span>
            <span className="flex gap-[1.6em]">
              <span className={s.bleed ? "" : "text-muted"}>{pad(s.number)}</span>
              <span>{s.photo.caption}</span>
            </span>
            <span className="tabular-nums">{s.rightPage}</span>
          </div>
          {!s.bleed && <Gutter />}
        </div>
      );
    }
  }
}

/** The fold down the middle of an open book. */
function Gutter() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0"
      style={{
        background:
          "linear-gradient(to right, transparent 42%, rgba(0,0,0,0.025) 47%, rgba(0,0,0,0.07) 49.6%, rgba(0,0,0,0.1) 50%, rgba(0,0,0,0.07) 50.4%, rgba(0,0,0,0.025) 53%, transparent 58%)",
      }}
    />
  );
}

/* Labels inside the book scale with the page, like print would. */
const folioStyle: React.CSSProperties = {
  fontSize: "clamp(10px, 1.15cqw, 13px)",
  letterSpacing: "0.06em",
  textTransform: "uppercase",
  lineHeight: 1.4,
};
const pageLabel: React.CSSProperties = {
  fontSize: "clamp(10px, 2.3cqw, 13px)",
  letterSpacing: "0.06em",
  textTransform: "uppercase",
  lineHeight: 1.4,
};

function Cover({ photo, preload }: { photo: Photo; preload: boolean }) {
  return (
    <div className="book-paper relative h-full w-full text-ink shadow-[0_30px_60px_-22px_rgba(0,0,0,0.4)] [container-type:inline-size]">
      {/* spine edge */}
      <div className="absolute inset-y-0 left-0 w-[3.5%] bg-gradient-to-r from-black/10 to-transparent" />
      <div className="absolute inset-x-[10%] top-[8%]">
        <p style={pageLabel} className="text-muted">
          Selected photographs
        </p>
        <p
          className="mt-[0.5em] uppercase"
          style={{ fontSize: "clamp(20px, 8.2cqw, 64px)", lineHeight: 0.98, letterSpacing: "-0.04em" }}
        >
          {siteConfig.businessName}
        </p>
      </div>
      <div className="absolute inset-x-[10%] top-[34%] bottom-[12%]">
        <Image src={photo.src} alt={photo.alt} fill sizes="45vw" preload={preload} className="object-cover" />
      </div>
      <p style={pageLabel} className="absolute inset-x-[10%] bottom-[5%] flex justify-between text-muted">
        <span>Digital &amp; film</span>
        <span aria-hidden="true">Open →</span>
      </p>
    </div>
  );
}

function Page({
  content,
  page,
  side,
  series,
  onOpenSpread,
  preload,
  sizes,
}: {
  content: PageContent;
  page: number;
  side: "left" | "right";
  series?: string;
  onOpenSpread: (spread: number) => void;
  preload: boolean;
  sizes: string;
}) {
  const showRunningHead = content.kind === "photos" || content.kind === "grid";
  // Photo pages caption each photo where it sits; grids get one line here.
  const caption =
    content.kind === "grid"
        ? {
            num: `${pad(content.start)}–${pad(content.start + content.photos.length - 1)}`,
            text: content.caption ?? "",
          }
        : null;

  return (
    <div className="absolute inset-0 [container-type:inline-size]">
      {showRunningHead && (
        <p
          style={pageLabel}
          className={`absolute top-[4.5%] text-muted ${side === "left" ? "left-[10%]" : "right-[10%]"}`}
        >
          {side === "left" ? siteConfig.businessName : series}
        </p>
      )}

      <div className="absolute inset-x-[10%] top-[10%] bottom-[14%]">
        <PageBody content={content} onOpenSpread={onOpenSpread} preload={preload} sizes={sizes} />
      </div>

      {content.kind !== "blank" && (
        <div
          style={pageLabel}
          className={`absolute inset-x-[10%] bottom-[5%] flex items-baseline justify-between gap-[1em] ${
            side === "right" ? "flex-row-reverse" : ""
          }`}
        >
          <span className="tabular-nums text-muted">{page}</span>
          {caption && (
            <span className={`flex gap-[1.4em] ${side === "right" ? "" : "flex-row-reverse"}`}>
              <span className="text-muted tabular-nums">{caption.num}</span>
              {caption.text && <span>{caption.text}</span>}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

function PageBody({
  content,
  onOpenSpread,
  preload,
  sizes,
}: {
  content: PageContent;
  onOpenSpread: (spread: number) => void;
  preload: boolean;
  sizes: string;
}) {
  switch (content.kind) {
    case "blank":
      return null;

    case "photos": {
      const side = content.layout === "side";
      const stack = content.layout === "stack";
      return (
        <div
          className={`flex h-full w-full gap-[6%] ${side ? "flex-row" : "flex-col"}`}
        >
          {content.items.map(({ photo, number }, i) => {
            // Alternate pages shift the pair: side by side, the first photo
            // rides higher; stacked, the two step in from opposite edges.
            const shift = content.stagger
              ? side
                ? i === 0
                  ? "pb-[14%]"
                  : ""
                : stack
                  ? i === 0
                    ? "pr-[16%]"
                    : "pl-[16%]"
                  : ""
              : "";
            const alignRight = content.stagger && stack && i === 1;
            return (
              <figure key={photo.file} className={`flex min-h-0 min-w-0 flex-1 flex-col ${shift}`}>
                <div className="relative min-h-0 flex-1">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes={sizes}
                    preload={preload}
                    className="object-contain"
                    style={{ objectPosition: alignRight ? "right bottom" : side ? "center bottom" : "left bottom" }}
                  />
                </div>
                <figcaption
                  style={pageLabel}
                  className={`mt-[0.9em] flex gap-[1.2em] ${alignRight ? "justify-end" : side ? "justify-center" : ""}`}
                >
                  <span className="text-muted tabular-nums">{pad(number)}</span>
                  {photo.caption && <span className="truncate">{photo.caption}</span>}
                </figcaption>
              </figure>
            );
          })}
        </div>
      );
    }

    case "grid":
      return (
        <div className="grid h-full w-full grid-cols-3 grid-rows-2 gap-[4%]">
          {content.photos.map((p) => (
            <div key={p.file} className="relative">
              <Image src={p.src} alt={p.alt} fill sizes="16vw" preload={preload} className="object-contain object-bottom" />
            </div>
          ))}
        </div>
      );

    case "title":
      return (
        <div className="flex h-full flex-col justify-between">
          <p style={pageLabel} className="text-muted">
            {content.numeral}
          </p>
          <div>
            <h2
              className="uppercase"
              style={{ fontSize: "clamp(22px, 11cqw, 84px)", lineHeight: 0.96, letterSpacing: "-0.045em" }}
            >
              {content.title}
            </h2>
            <p style={pageLabel} className="mt-[1.6em] text-muted">
              {content.meta}
            </p>
            {content.note && (
              <p
                className="mt-[1.4em] max-w-[34ch]"
                style={{ fontSize: "clamp(12px, 2.9cqw, 18px)", lineHeight: 1.5, letterSpacing: "-0.01em" }}
              >
                {content.note}
              </p>
            )}
          </div>
        </div>
      );

    case "intro":
      return (
        <div className="flex h-full flex-col justify-end">
          <p
            className="uppercase"
            style={{ fontSize: "clamp(14px, 5.6cqw, 40px)", lineHeight: 1.1, letterSpacing: "-0.04em" }}
          >
            {content.text}
          </p>
        </div>
      );

    case "contents":
      return <Contents entries={content.entries} onOpenSpread={onOpenSpread} />;

    case "colophon":
      return (
        <div className="flex h-full flex-col justify-end gap-[1.2em]" style={pageLabel}>
          <p className="text-muted">Colophon</p>
          <p>{siteConfig.businessName}</p>
          <p>
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              onClick={(e) => e.stopPropagation()}
              className="underline underline-offset-4"
            >
              {siteConfig.contactEmail}
            </a>
          </p>
          <p>
            <ExternalLink
              href={siteConfig.instagramUrl}
              onClick={(e) => e.stopPropagation()}
              className="underline underline-offset-4"
            >
              Instagram {siteConfig.instagramHandle}
            </ExternalLink>
          </p>
          <p className="text-muted">Photographed on digital and film.</p>
          <p className="text-muted">
            © {siteConfig.ownerName}. All rights reserved.
          </p>
        </div>
      );
  }
}

function Contents({
  entries,
  onOpenSpread,
}: {
  entries: ContentsEntry[];
  onOpenSpread: (spread: number) => void;
}) {
  return (
    <div className="flex h-full flex-col justify-end" style={pageLabel}>
      <p className="mb-[1.4em] text-muted">Contents</p>
      <ol className="border-t border-[var(--rule)]">
        {entries.map((e) => (
          <li key={e.title} className="border-b border-[var(--rule)]">
            <button
              type="button"
              onClick={(ev) => {
                ev.stopPropagation();
                onOpenSpread(e.spread);
              }}
              className="grid w-full grid-cols-[2.6em_1fr_auto] items-baseline py-[0.8em] text-left uppercase hover:underline"
            >
              <span className="text-muted">{e.numeral}</span>
              <span>{e.title}</span>
              <span className="text-muted tabular-nums">{e.page}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
