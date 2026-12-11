"use client";

import {
  Children,
  createContext,
  isValidElement,
  useCallback,
  useContext,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ComponentProps,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
  type RefObject,
} from "react";
import { ChevronIcon, PauseIcon, PlayIcon } from "./_lib/icons";
import { CommerceScope } from "./_lib/scope";
import { useControllableState } from "./_lib/utils";
import { toneStyle } from "./tokens";
import "./carousel.css";

/* ---------------------------------------------------------------------------------------------
 * Carousel: a row of slides the shopper swipes, scrolls or steps through. The track is a native
 * scroll-snap row, so touch, trackpad, wheel and momentum belong to the browser and the row works
 * before any script runs (and in the HTML target, which shares this markup). The script
 * adds what scrolling cannot: arrows, dots, thumbnails, a counter, the current slide, mouse drag,
 * keyboard steps, rewind and infinite loop, autoplay with a pause button, and pausing videos that
 * leave the view.
 *
 *   <Carousel aria-label="Product images" loop="rewind">
 *     <CarouselViewport>
 *       <CarouselTrack>{images.map((image) => <CarouselSlide key={image.id}>…</CarouselSlide>)}</CarouselTrack>
 *       <CarouselPrevious /> <CarouselNext />
 *     </CarouselViewport>
 *     <CarouselThumbs>{images.map((image, i) => <CarouselThumb key={image.id} index={i}>…</CarouselThumb>)}</CarouselThumbs>
 *   </Carousel>
 *
 * The current slide is the one nearest the track's snap point, read from the layout on every scroll
 * frame, so it is right however the row moved: a swipe, an arrow, a thumbnail or the host's `index`.
 * ------------------------------------------------------------------------------------------- */

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** What the arrows do at the ends: stop, jump back to the other end, or go round without an end. */
export type CarouselLoop = "none" | "rewind" | "infinite";

/** A value for every width, or one per container width: `base`, then from 768px (`md`) and from 1024px (`lg`). */
export type CarouselResponsive<T> = T | { base: T; md?: T | undefined; lg?: T | undefined };

/** How wide a slide is: a number of slides per view (fractions show the next one peeking in), `"auto"` for the slide's own width, or a CSS length. */
export type CarouselSlideSize = number | "auto" | (string & {});

export type CarouselLabels = {
  /** The role the region announces: “carousel”. */
  carousel: string;
  /** Names the scrolling row, a tab stop the arrow keys step through. */
  track: string;
  /** The role each slide announces: “slide”. */
  slide: string;
  /** Names a slide by its place: “2 of 5”. */
  slideOf: (position: number, count: number) => string;
  /** Announced after the shopper moves to a slide: “Slide 2 of 5”. */
  announce: (position: number, count: number) => string;
  previous: string;
  next: string;
  /** Names a dot: “Go to slide 2”. */
  goTo: (position: number) => string;
  /** Names the thumbnails' group. */
  thumbs: string;
  /** Names a thumbnail: “Show image 2”. */
  thumb: (position: number) => string;
  /** Names the dots' group. */
  dots: string;
  /** The slides in view and the total, for `CarouselCounter format="range"`: “1–3 of 8”. */
  range: (from: number, to: number, count: number) => string;
  pause: string;
  play: string;
};

export const CAROUSEL_LABELS: CarouselLabels = {
  carousel: "carousel",
  track: "Slides",
  slide: "slide",
  slideOf: (position, count) => `${position} of ${count}`,
  announce: (position, count) => `Slide ${position} of ${count}`,
  previous: "Previous slide",
  next: "Next slide",
  goTo: (position) => `Go to slide ${position}`,
  thumbs: "Choose an image",
  thumb: (position) => `Show image ${position}`,
  dots: "Choose a slide",
  range: (from, to, count) => (from === to ? `${from} of ${count}` : `${from}–${to} of ${count}`),
  pause: "Pause slideshow",
  play: "Play slideshow",
};

/**
 * Where the previous or next control goes from `index`, or null when it goes nowhere. `atStart` and `atEnd` are the
 * row's scroll position, not the index: a row showing three cards reaches its end while its current card is the third
 * from last. `"infinite"` never reaches an end; the track steps to the adjacent copy instead.
 */
export function carouselStep({
  index,
  count,
  direction,
  loop,
  atStart,
  atEnd,
}: {
  index: number;
  count: number;
  direction: 1 | -1;
  loop: CarouselLoop;
  atStart: boolean;
  atEnd: boolean;
}): number | null {
  if (count < 2) return null;
  if (direction > 0 && atEnd) return loop === "none" ? null : 0;
  if (direction < 0 && atStart) return loop === "none" ? null : count - 1;
  return Math.min(count - 1, Math.max(0, index + direction));
}

/** The CSS width a slide size stands for; a number of slides per view shares the row minus its gaps. */
export function carouselSlideWidth(size: CarouselSlideSize): string {
  if (typeof size !== "number") return size;
  if (!(size > 0)) throw new Error(`slidesPerView must be above 0, not ${size}.`);
  return size === 1 ? "100%" : `calc((100% - ${size - 1} * var(--_gap)) / ${size})`;
}

function responsive<T>(value: CarouselResponsive<T> | undefined): { base?: T; md?: T; lg?: T } {
  if (value === undefined) return {};
  if (typeof value === "object" && value !== null && "base" in value) return value as { base: T; md?: T; lg?: T };
  return { base: value as T };
}

/** The value that applies at a container `width` in px (`md` from 48rem, `lg` from 64rem); `base` before it is measured. */
export function carouselResponsiveValue<T>(value: CarouselResponsive<T> | undefined, width: number | null, remPx = 16): T | undefined {
  const { base, md, lg } = responsive(value);
  if (width === null || width < 48 * remPx) return base;
  return width < 64 * remPx ? (md ?? base) : (lg ?? md ?? base);
}

/* -------------------------------------------- Geometry ------------------------------------------- */

type Align = "start" | "center";
type Edges = { index: number; atStart: boolean; atEnd: boolean; scrollable: boolean };

const SLIDES = ":scope > [data-slot=carousel-slide]";

function slidesOf(track: HTMLElement): HTMLElement[] {
  return Array.from(track.querySelectorAll<HTMLElement>(SLIDES));
}

/**
 * Screen pixels per CSS pixel of `node`: 1 unless an ancestor is scaled with a transform, as a scaled-down preview is.
 * Rects are in screen pixels and scrolling is in the node's own, so every rect distance is divided by this.
 */
function scaleOf(node: HTMLElement): number {
  const width = node.offsetWidth;
  return width > 0 ? node.getBoundingClientRect().width / width || 1 : 1;
}

/** Physical pixels the track scrolls so `slide` sits on its snap point. Rect-based, so right-to-left rows need no special case. */
function snapDelta(track: HTMLElement, slide: HTMLElement, align: Align): number {
  const t = track.getBoundingClientRect();
  const s = slide.getBoundingClientRect();
  const scale = scaleOf(track);
  if (align === "center") return (s.left + s.width / 2 - (t.left + t.width / 2)) / scale;
  const style = getComputedStyle(track);
  const inset = (parseFloat(style.scrollPaddingInlineStart) || 0) * scale;
  return (style.direction === "rtl" ? s.right - (t.right - inset) : s.left - (t.left + inset)) / scale;
}

function closestSlide(track: HTMLElement, align: Align): HTMLElement | undefined {
  let best: HTMLElement | undefined;
  let distance = Infinity;
  for (const slide of slidesOf(track)) {
    const d = Math.abs(snapDelta(track, slide, align));
    // A tie keeps the earlier slide, so a row showing several whole cards names the first one.
    if (d < distance - 0.5) [best, distance] = [slide, d];
  }
  return best;
}

function readEdges(track: HTMLElement, align: Align): Edges {
  const max = track.scrollWidth - track.clientWidth;
  // Right-to-left rows scroll into negative positions; the distance from the start is what matters.
  const position = Math.abs(track.scrollLeft);
  const current = closestSlide(track, align);
  return {
    index: current ? Number(current.dataset.index) : 0,
    atStart: position <= 1,
    atEnd: position >= max - 1,
    scrollable: max > 1,
  };
}

/** A looping row that came to rest on a copy jumps, without motion, to the same place on the original. */
function normalizeLoop(track: HTMLElement, align: Align) {
  const current = closestSlide(track, align);
  if (!current?.dataset.clone) return;
  const twin = track.querySelector<HTMLElement>(`${SLIDES}[data-index="${current.dataset.index}"]:not([data-clone])`);
  if (!twin) return;
  track.scrollBy({ left: (twin.getBoundingClientRect().left - current.getBoundingClientRect().left) / scaleOf(track), behavior: "instant" });
}

/** A video whose slide has left the row stops, so sound never plays from a slide nobody sees. */
function pauseHiddenVideos(track: HTMLElement) {
  const t = track.getBoundingClientRect();
  for (const video of Array.from(track.querySelectorAll("video"))) {
    if (video.paused) continue;
    const v = video.getBoundingClientRect();
    if (v.right <= t.left + 1 || v.left >= t.right - 1) video.pause();
  }
}

function reducedMotion(node: Element | null): boolean {
  if (typeof window === "undefined") return false;
  return node?.closest(".cui-root")?.getAttribute("data-motion") === "off" || !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}

/* --------------------------------------------- Context ------------------------------------------- */

type CarouselContextValue = {
  trackRef: RefObject<HTMLDivElement | null>;
  trackId: string;
  labels: CarouselLabels;
  loop: CarouselLoop;
  align: Align;
  draggable: boolean;
  /** Slides counted by the layout; 0 until the track mounts. Parts read `slideCount(c)`, which knows the server's count too. */
  count: number;
  /** The track writes its slide count here while it renders, so parts after it (arrows, dots, counter) draw right in the server's HTML. */
  counted: RefObject<number>;
  index: number;
  /** The slide the row rests on, or is on its way to at a host's word: the one `--cui-carousel-active-slide` widens, copies included. */
  active: number;
  /** The index the row last came to rest on. */
  shown: RefObject<number>;
  edges: { atStart: boolean; atEnd: boolean; scrollable: boolean };
  autoplay: number | undefined;
  playing: boolean;
  layout: { slidesPerView: CarouselResponsive<CarouselSlideSize> | undefined; gap: CarouselResponsive<string> | undefined; inset: string | undefined };
  setCount: (count: number) => void;
  report: (edges: Edges) => void;
  settle: () => void;
  interact: () => void;
  scrollTo: (index: number, options?: { behavior?: ScrollBehavior | undefined }) => void;
  step: (direction: 1 | -1) => void;
  setPlaying: (playing: boolean) => void;
};

const CarouselContext = createContext<CarouselContextValue | null>(null);

function slideCount(c: CarouselContextValue): number {
  return c.count || c.counted.current;
}

function canMove(c: CarouselContextValue, direction: 1 | -1): boolean {
  const { atStart, atEnd, scrollable } = c.edges;
  return slideCount(c) > 1 && scrollable && (c.loop !== "none" || !(direction > 0 ? atEnd : atStart));
}

function useCarouselContext(part: string): CarouselContextValue {
  const context = useContext(CarouselContext);
  if (!context) throw new Error(`<${part}> must be inside <Carousel>.`);
  return context;
}

/** What a part needs to drive the carousel from outside the kit's own controls: a custom arrow, a "3 / 8" badge, a variant picker that shows its image. */
export type CarouselApi = {
  index: number;
  count: number;
  canPrevious: boolean;
  canNext: boolean;
  scrollTo: (index: number) => void;
  previous: () => void;
  next: () => void;
  playing: boolean;
  setPlaying: (playing: boolean) => void;
};

/** The carousel around the calling component. */
export function useCarousel(): CarouselApi {
  const c = useCarouselContext("useCarousel");
  return useMemo(
    () => ({
      index: c.index,
      count: slideCount(c),
      canPrevious: canMove(c, -1),
      canNext: canMove(c, 1),
      scrollTo: (index: number) => {
        c.interact();
        c.scrollTo(index);
      },
      previous: () => {
        c.interact();
        c.step(-1);
      },
      next: () => {
        c.interact();
        c.step(1);
      },
      playing: c.playing,
      setPlaying: c.setPlaying,
    }),
    [c],
  );
}

/** How many whole slides the row shows at once, measured from the track: 1 until measured. */
function usePerView(c: CarouselContextValue): number {
  const [perView, setPerView] = useState(1);
  useEffect(() => {
    const track = c.trackRef.current;
    if (!track || typeof ResizeObserver !== "function") return;
    const observer = new ResizeObserver(() => {
      const slide = track.querySelector<HTMLElement>(`${SLIDES}:not([data-clone])`);
      if (!slide?.offsetWidth) return;
      const style = getComputedStyle(track);
      const gap = parseFloat(style.columnGap) || 0;
      const room = track.clientWidth - (parseFloat(style.paddingInlineStart) || 0) - (parseFloat(style.paddingInlineEnd) || 0);
      setPerView(Math.max(1, Math.floor((room + gap + 1) / (slide.offsetWidth + gap))));
    });
    observer.observe(track);
    return () => observer.disconnect();
  }, [c.trackRef]);
  return perView;
}

/** The slides in view, first and last, counted from 0: from the current slide, or the last `perView` at the row's end. */
function inView(c: CarouselContextValue, perView: number): [number, number] {
  const count = slideCount(c);
  const from = c.edges.atEnd ? Math.max(0, count - perView) : Math.min(c.index, Math.max(0, count - perView));
  return [from, Math.min(count, from + perView) - 1];
}

/* ---------------------------------------------- Root --------------------------------------------- */

export type CarouselProps = Omit<ComponentProps<"div">, "onChange" | "defaultValue"> & {
  /** The current slide when the host controls it, such as the image of the chosen variant. */
  index?: number | undefined;
  defaultIndex?: number | undefined;
  /** Called when the current slide changes, however it changed. */
  onIndexChange?: ((index: number) => void) | undefined;
  /** Slides per view (fractions peek the next one), `"auto"`, or a CSS width; or one per container width. Default 1. */
  slidesPerView?: CarouselResponsive<CarouselSlideSize> | undefined;
  /** Space between slides, a CSS length; or one per container width. Default `--cui-carousel-gap`. */
  gap?: CarouselResponsive<string> | undefined;
  /** Space before the first slide and after the last, where they rest: a page gutter for a full-bleed row. */
  inset?: string | undefined;
  /** Where a slide rests: the row's start, or its middle with its neighbours peeking on both sides. Default `"start"`. */
  align?: Align | undefined;
  /** What the arrows do at the ends. Default `"none"`. */
  loop?: CarouselLoop | undefined;
  /** From this container width the slides stop scrolling and wrap into a grid, and the controls leave. */
  gridFrom?: "md" | "lg" | undefined;
  /** What `gridFrom` and the per-width `slidesPerView` and `gap` measure: the carousel's width (default) or the screen's, for a gallery in a column. */
  gridBasis?: "container" | "viewport" | undefined;
  /**
   * What the per-width `slidesPerView`, `gap` and `CarouselThumbs perView` measure, apart from `gridFrom`: the
   * carousel's width (default) or the screen's, for a row in a column narrower than 48rem that changes with the screen.
   */
  slidesBasis?: "container" | "viewport" | undefined;
  /**
   * Milliseconds each slide stays before the next, or one per container width (`{ base: false, md: 5000 }` plays from
   * 768px only). Off by default; never runs under reduced motion; pauses on hover, focus and when off screen; stops
   * for good when the shopper steps.
   */
  autoplay?: CarouselResponsive<number | false> | undefined;
  /** Lets a mouse drag the row, as a finger does. Default true. */
  draggable?: boolean | undefined;
  /** `inverse` sits the controls on a dark band: arrows, dots, counter and thumbnails take the kit's on-dark scope (`onDarkRoles`). */
  tone?: "default" | "inverse" | undefined;
  labels?: Partial<CarouselLabels> | undefined;
};

export function Carousel({
  index: indexProp,
  defaultIndex = 0,
  onIndexChange,
  slidesPerView,
  gap,
  inset,
  align = "start",
  loop = "none",
  gridFrom,
  gridBasis = "container",
  slidesBasis = "container",
  autoplay,
  draggable = true,
  tone = "default",
  labels: labelsProp,
  className,
  style,
  children,
  onPointerMove,
  onPointerLeave,
  onFocus,
  ...props
}: CarouselProps) {
  const labels = useMemo(() => ({ ...CAROUSEL_LABELS, ...labelsProp }), [labelsProp]);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const trackId = `${useId()}-track`;
  const [index, setIndex] = useControllableState({ value: indexProp, defaultValue: defaultIndex, onChange: onIndexChange });
  const [count, setCount] = useState(0);
  const counted = useRef(0);
  // Until the row is measured it is assumed to scroll from its start, as the server drew it.
  const [edges, setEdges] = useState({ atStart: true, atEnd: false, scrollable: true });
  // A per-width autoplay follows the carousel's width; until it is measured the base value applies, as the server drew it.
  const perWidth = typeof autoplay === "object" && autoplay !== null;
  const [width, setWidth] = useState<number | null>(null);
  const delayAt = carouselResponsiveValue(autoplay, width);
  const delay = typeof delayAt === "number" ? delayAt : undefined;
  const autoplayOn = Object.values(responsive(autoplay)).some((value) => typeof value === "number");
  const [playing, setPlaying] = useState(autoplayOn);
  const [paused, setPaused] = useState({ hover: false, hidden: false });
  const [announced, setAnnounced] = useState<number | null>(null);
  // The slide on screen, updated every frame for the dots and thumbnails. `index` (and `onIndexChange`) follows it
  // only when the row comes to rest, so a scroll past three slides reports one change, not three.
  const [current, setCurrent] = useState(index);

  // The index the row last rested on, so a host's `index` that only echoes it does not scroll the row again.
  const shown = useRef(index);
  const onScreen = useRef(index);
  // Where a step already sent the row while it is still gliding: the next step starts from there, so quick clicks add up.
  const pending = useRef<{ index: number; slide: HTMLElement } | null>(null);
  const interacted = useRef(false);
  const live = useRef({ count, loop, align, edges });
  live.current = { count, loop, align, edges };

  const glide = useCallback((slide: HTMLElement, behavior: ScrollBehavior) => {
    const track = trackRef.current;
    if (!track) return;
    const delta = snapDelta(track, slide, live.current.align);
    // A glide that goes nowhere never ends with a scrollend, so it leaves nothing pending.
    pending.current = behavior === "smooth" && Math.abs(delta) >= 1 ? { index: Number(slide.dataset.index), slide } : null;
    track.scrollTo({ left: track.scrollLeft + delta, behavior });
  }, []);

  const scrollTo = useCallback(
    (target: number, options: { behavior?: ScrollBehavior | undefined } = {}) => {
      const track = trackRef.current;
      const slide = track?.querySelector<HTMLElement>(`${SLIDES}[data-index="${target}"]:not([data-clone])`);
      if (track && slide) glide(slide, options.behavior ?? (reducedMotion(track) ? "instant" : "smooth"));
    },
    [glide],
  );

  const step = useCallback(
    (direction: 1 | -1) => {
      const track = trackRef.current;
      const { count: total, loop: mode, align: where, edges: at } = live.current;
      if (!track || total < 2) return;
      const behavior = reducedMotion(track) ? "instant" : "smooth";
      const going = pending.current;
      if (mode === "infinite") {
        // Step to the neighbouring slide in the DOM, copy or not; the row moves back onto the originals once it rests.
        const from = going?.slide ?? closestSlide(track, where);
        let next = from ? (direction > 0 ? from.nextElementSibling : from.previousElementSibling) : null;
        while (next && (next as HTMLElement).dataset.slot !== "carousel-slide") next = direction > 0 ? next.nextElementSibling : next.previousElementSibling;
        if (next) glide(next as HTMLElement, behavior);
        return;
      }
      const from = going ? going.index : onScreen.current;
      const target = carouselStep({
        index: from,
        count: total,
        direction,
        loop: mode,
        atStart: going ? from <= 0 : at.atStart,
        atEnd: going ? from >= total - 1 : at.atEnd,
      });
      if (target !== null) scrollTo(target, { behavior });
    },
    [glide, scrollTo],
  );

  const report = useCallback((next: Edges) => {
    setEdges((at) =>
      at.atStart === next.atStart && at.atEnd === next.atEnd && at.scrollable === next.scrollable
        ? at
        : { atStart: next.atStart, atEnd: next.atEnd, scrollable: next.scrollable },
    );
    onScreen.current = next.index;
    setCurrent(next.index);
  }, []);

  const settle = useCallback(() => {
    pending.current = null;
    if (onScreen.current !== shown.current) {
      shown.current = onScreen.current;
      setIndex(onScreen.current);
    }
    if (interacted.current) setAnnounced(onScreen.current);
  }, [setIndex]);

  const interact = useCallback(() => {
    interacted.current = true;
    setPlaying(false);
  }, []);

  // A resting slide of its own width (--cui-carousel-active-slide) changes the row as it comes to rest: before the
  // paint, the slide goes back onto its snap point. Only with the token set; any other row rests where it stopped.
  useIsoLayoutEffect(() => {
    const track = trackRef.current;
    if (track && index === shown.current && getComputedStyle(track).getPropertyValue("--cui-carousel-active-slide").trim()) scrollTo(index, { behavior: "instant" });
  }, [index, scrollTo]);

  // A host's index that the row is not resting on: move there.
  useEffect(() => {
    if (index === shown.current) return;
    shown.current = index;
    scrollTo(index);
  }, [index, scrollTo]);

  useEffect(() => {
    const root = rootRef.current;
    if (!perWidth || !root || typeof ResizeObserver !== "function") return;
    // Width in 16px rems, as the container queries measure it.
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    const observer = new ResizeObserver(([entry]) => setWidth(entry ? (entry.contentRect.width / rem) * 16 : null));
    observer.observe(root);
    return () => observer.disconnect();
  }, [perWidth]);

  // Autoplay never starts under reduced motion; the shopper can still start it with the play button.
  useEffect(() => {
    if (autoplayOn && reducedMotion(rootRef.current)) setPlaying(false);
  }, [autoplayOn]);

  useEffect(() => {
    if (!autoplayOn) return;
    const root = rootRef.current;
    const onVisibility = () => setPaused((p) => ({ ...p, hidden: document.hidden }));
    document.addEventListener("visibilitychange", onVisibility);
    const observer =
      root && typeof IntersectionObserver === "function"
        ? new IntersectionObserver(([entry]) => setPaused((p) => ({ ...p, hidden: document.hidden || !entry?.isIntersecting })))
        : undefined;
    if (root) observer?.observe(root);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      observer?.disconnect();
    };
  }, [autoplayOn]);

  const running = playing && delay !== undefined && !paused.hover && !paused.hidden && count > 1;
  useEffect(() => {
    if (!running) return;
    // The delay restarts whenever the slide changes, so a slide the shopper moved to gets its full time.
    const timer = window.setTimeout(() => {
      const { edges: at, loop: mode } = live.current;
      // Autoplay always goes round: at the end of a row that does not loop it rewinds.
      if (mode === "none" && at.atEnd) scrollTo(0);
      else step(1);
    }, delay);
    return () => window.clearTimeout(timer);
  }, [running, delay, current, step, scrollTo]);

  const value = useMemo<CarouselContextValue>(
    () => ({
      trackRef,
      trackId,
      labels,
      loop,
      align,
      draggable,
      count,
      counted,
      index: current,
      active: index,
      shown,
      edges,
      autoplay: delay,
      playing,
      layout: { slidesPerView, gap, inset },
      setCount,
      report,
      settle,
      interact,
      scrollTo,
      step,
      setPlaying: (on: boolean) => {
        interacted.current = true;
        setPlaying(on);
      },
    }),
    [trackId, labels, loop, align, draggable, count, current, index, edges, delay, playing, slidesPerView, gap, inset, report, settle, interact, scrollTo, step],
  );

  return (
    <CommerceScope>
      <CarouselContext.Provider value={value}>
        <div
          ref={rootRef}
          role="region"
          aria-roledescription={labels.carousel}
          data-slot="carousel"
          part="carousel"
          data-align={align}
          data-loop={loop}
          data-grid-from={gridFrom}
          data-grid-basis={gridBasis === "viewport" ? "viewport" : undefined}
          data-slides-basis={slidesBasis === "viewport" ? "viewport" : undefined}
          data-scrollable={edges.scrollable ? undefined : "false"}
          data-tone={tone === "inverse" ? tone : undefined}
          className={className}
          style={toneStyle(tone, style)}
          {...props}
          // A mouse resting on the slides pauses autoplay; one on the play button does not, so pressing Play plays.
          onPointerMove={(event) => {
            onPointerMove?.(event);
            if (event.pointerType !== "mouse") return;
            const hover = !(event.target as Element).closest("[data-slot=carousel-play]");
            setPaused((p) => (p.hover === hover ? p : { ...p, hover }));
          }}
          onPointerLeave={(event) => {
            onPointerLeave?.(event);
            setPaused((p) => (p.hover ? { ...p, hover: false } : p));
          }}
          // Focus moving into the slides or controls stops autoplay until the play button restarts it (the APG carousel).
          onFocus={(event) => {
            onFocus?.(event);
            if (!(event.target as Element).closest("[data-slot=carousel-play]")) setPlaying(false);
          }}
        >
          {children}
          {/* Silent while the slides move on their own, so autoplay never talks over the page. */}
          <span className="cui-sr-only" aria-live={running ? "off" : "polite"} aria-atomic="true" data-slot="carousel-status">
            {announced !== null && count > 0 ? labels.announce(announced + 1, count) : ""}
          </span>
        </div>
      </CarouselContext.Provider>
    </CommerceScope>
  );
}

/* --------------------------------------------- Viewport ------------------------------------------ */

export type CarouselViewportProps = ComponentProps<"div">;

/** The frame around the track: the overlaid arrows, dots and counter are placed against it. */
export function CarouselViewport({ className, ...props }: CarouselViewportProps) {
  useCarouselContext("CarouselViewport");
  return <div data-slot="carousel-viewport" part="carousel-viewport" className={className} {...props} />;
}

/* ---------------------------------------------- Track -------------------------------------------- */

type SlideContextValue = { index: number; count: number; clone: "before" | "after" | undefined };
const SlideContext = createContext<SlideContextValue | null>(null);

export type CarouselTrackProps = ComponentProps<"div">;

/** The scrolling row. Its children are the slides, each a `CarouselSlide`. */
export function CarouselTrack({
  className,
  style,
  children,
  onKeyDown,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onPointerCancel,
  onClickCapture,
  onDragStart,
  ...props
}: CarouselTrackProps) {
  const c = useCarouselContext("CarouselTrack");
  const { trackRef, setCount, report, settle, interact, step, scrollTo, align, loop, draggable, layout } = c;
  const items = Children.toArray(children).filter(isValidElement);
  const count = items.length;
  const looping = loop === "infinite" && count > 1;
  c.counted.current = count;

  useIsoLayoutEffect(() => setCount(count), [count, setCount]);

  // Before the first paint: a looping row starts on the originals, and a row with a later first slide starts on it. A
  // row with no width yet (in a hidden tab, or laid out later) is placed by the resize observer once it has one.
  // A row whose slides change (a variant swap) is placed again on the slide it rests on.
  const { shown } = c;
  const placed = useRef(false);
  const place = useCallback(() => {
    const track = trackRef.current;
    if (placed.current || !track || track.clientWidth === 0) return;
    placed.current = true;
    if (looping || shown.current > 0) scrollTo(Math.min(shown.current, count - 1), { behavior: "instant" });
  }, [looping, scrollTo, trackRef, shown, count]);
  useIsoLayoutEffect(() => {
    placed.current = false;
    place();
  }, [place]);

  const drag = useRef<{ x: number; scroll: number; moved: boolean; from: HTMLElement | undefined } | null>(null);
  const swallowClick = useRef(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame = 0;
    let timer = 0;
    const measure = () => {
      frame = 0;
      report(readEdges(track, align));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    const onRest = () => {
      // A held mouse drag rests between moves; the row only comes to rest once the button is up and the glide is over.
      if (drag.current) return;
      if (looping) normalizeLoop(track, align);
      pauseHiddenVideos(track);
      track.removeAttribute("data-dragging");
      measure();
      settle();
    };
    const onScrollFallback = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(onRest, 120);
    };
    const hasScrollEnd = "onscrollend" in window;
    track.addEventListener("scroll", onScroll, { passive: true });
    if (hasScrollEnd) track.addEventListener("scrollend", onRest);
    else track.addEventListener("scroll", onScrollFallback, { passive: true });
    const resize =
      typeof ResizeObserver === "function"
        ? new ResizeObserver(() => {
            place();
            if (looping) normalizeLoop(track, align);
            measure();
          })
        : undefined;
    resize?.observe(track);
    measure();
    return () => {
      track.removeEventListener("scroll", onScroll);
      track.removeEventListener("scrollend", onRest);
      track.removeEventListener("scroll", onScrollFallback);
      resize?.disconnect();
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, [trackRef, report, settle, place, align, looping, count]);

  // Mouse drag: the row follows the pointer with snapping off, then glides to a slide. A drag of 40px or more always
  // moves at least one slide, and the click that ends a drag never reaches a link or button under the pointer.

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    onPointerDown?.(event);
    interact();
    if (!draggable || event.pointerType !== "mouse" || event.button !== 0) return;
    const track = event.currentTarget;
    drag.current = { x: event.clientX, scroll: track.scrollLeft, moved: false, from: closestSlide(track, align) };
  };
  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(event);
    const d = drag.current;
    if (!d) return;
    // The button came up somewhere this row never heard about: the drag is over.
    if ((event.buttons & 1) === 0) {
      drag.current = null;
      if (d.moved) event.currentTarget.removeAttribute("data-dragging");
      return;
    }
    const dx = event.clientX - d.x;
    if (!d.moved) {
      if (Math.abs(dx) < 6) return;
      d.moved = true;
      event.currentTarget.setPointerCapture(event.pointerId);
      event.currentTarget.setAttribute("data-dragging", "");
    }
    event.currentTarget.scrollLeft = d.scroll - dx / scaleOf(event.currentTarget);
  };
  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (event.type === "pointercancel") onPointerCancel?.(event);
    else onPointerUp?.(event);
    const d = drag.current;
    drag.current = null;
    if (!d?.moved) return;
    const track = event.currentTarget;
    if (track.hasPointerCapture(event.pointerId)) track.releasePointerCapture(event.pointerId);
    // The click this release fires comes before any timer; a click may never come (the pointer left the row), so the
    // guard lasts only this gesture.
    swallowClick.current = true;
    window.setTimeout(() => (swallowClick.current = false), 0);
    const rtl = getComputedStyle(track).direction === "rtl";
    const dx = (event.clientX - d.x) * (rtl ? -1 : 1);
    let target = closestSlide(track, align);
    if (target && target === d.from && Math.abs(dx) >= 40) {
      let next = dx < 0 ? target.nextElementSibling : target.previousElementSibling;
      while (next && (next as HTMLElement).dataset.slot !== "carousel-slide") next = dx < 0 ? next.nextElementSibling : next.previousElementSibling;
      target = (next as HTMLElement | null) ?? target;
    }
    if (!target) return track.removeAttribute("data-dragging");
    const delta = snapDelta(track, target, align);
    // Snapping stays off until the glide ends (the scroll's rest handler turns it back on), so it cannot cut the glide short.
    if (Math.abs(delta) < 1) track.removeAttribute("data-dragging");
    else track.scrollBy({ left: delta, behavior: reducedMotion(track) ? "instant" : "smooth" });
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event);
    if (event.defaultPrevented || event.target !== event.currentTarget) return;
    const rtl = getComputedStyle(event.currentTarget).direction === "rtl";
    const forward = rtl ? "ArrowLeft" : "ArrowRight";
    const back = rtl ? "ArrowRight" : "ArrowLeft";
    if (event.key === forward || event.key === back) {
      event.preventDefault();
      interact();
      step(event.key === forward ? 1 : -1);
    } else if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      interact();
      scrollTo(event.key === "Home" ? 0 : count - 1);
    }
  };

  const vars: Record<string, string> = {};
  const sizes = responsive(layout.slidesPerView);
  const gaps = responsive(layout.gap);
  for (const bp of ["base", "md", "lg"] as const) {
    const suffix = bp === "base" ? "" : `-${bp}`;
    const size = sizes[bp];
    if (size !== undefined) vars[`--cui-carousel-slide${suffix}`] = carouselSlideWidth(size);
    const space = gaps[bp];
    if (space !== undefined) vars[`--cui-carousel-gap${suffix}`] = space;
  }
  if (layout.inset !== undefined) vars["--cui-carousel-inset"] = layout.inset;

  const render = (set: SlideContextValue["clone"]) =>
    items.map((child, i) => (
      <SlideContext.Provider key={`${set ?? "slide"}-${child.key ?? i}`} value={{ index: i, count, clone: set }}>
        {child}
      </SlideContext.Provider>
    ));

  return (
    <div
      ref={trackRef}
      id={c.trackId}
      tabIndex={0}
      role="group"
      aria-label={c.labels.track}
      data-slot="carousel-track"
      part="carousel-track"
      data-draggable={draggable ? "" : undefined}
      className={className}
      style={{ ...vars, ...style } as CSSProperties}
      {...props}
      onKeyDown={handleKeyDown}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onDragStart={(event) => {
        onDragStart?.(event);
        if (draggable) event.preventDefault();
      }}
      onClickCapture={(event) => {
        if (swallowClick.current) {
          swallowClick.current = false;
          event.preventDefault();
          event.stopPropagation();
          return;
        }
        onClickCapture?.(event);
      }}
    >
      {looping ? render("before") : null}
      {render(undefined)}
      {looping ? render("after") : null}
    </div>
  );
}

/* ---------------------------------------------- Slide -------------------------------------------- */

export type CarouselSlideProps = ComponentProps<"div">;

/** One slide: a group named by its place, “2 of 5”. Copies made for an infinite loop are inert and hidden from assistive tech. */
export function CarouselSlide({ className, ...props }: CarouselSlideProps) {
  const c = useCarouselContext("CarouselSlide");
  const slide = useContext(SlideContext);
  if (!slide) throw new Error("<CarouselSlide> must be a direct child of <CarouselTrack>.");
  const { index, count, clone } = slide;
  return (
    <div
      role="group"
      aria-roledescription={c.labels.slide}
      aria-label={c.labels.slideOf(index + 1, count)}
      data-slot="carousel-slide"
      part="carousel-slide"
      data-index={index}
      data-clone={clone}
      data-current={!clone && c.index === index ? "" : undefined}
      data-active={c.active === index ? "" : undefined}
      aria-hidden={clone ? true : undefined}
      inert={clone ? true : undefined}
      className={className}
      {...props}
    />
  );
}

/* --------------------------------------------- Controls ------------------------------------------ */

type Placement = { placement?: "overlay" | "inline" | undefined };

export type CarouselArrowProps = Omit<ComponentProps<"button">, "type"> &
  Placement & {
    /**
     * `ring` is a transparent circle edged in `--cui-carousel-control-border` (the text colour by default), `plain` a
     * bare chevron with no fill or edge. Both keep the 44px tap area. Default: a filled circle with a hairline.
     */
    look?: "default" | "ring" | "plain" | undefined;
  };

function Arrow({ direction, placement = "overlay", look = "default", className, children, onClick, disabled, ...props }: CarouselArrowProps & { direction: 1 | -1 }) {
  const c = useCarouselContext(direction > 0 ? "CarouselNext" : "CarouselPrevious");
  const slot = direction > 0 ? "carousel-next" : "carousel-previous";
  const enabled = canMove(c, direction);
  return (
    <button
      type="button"
      data-slot={slot}
      part={slot}
      data-placement={placement}
      data-look={look === "default" ? undefined : look}
      aria-controls={c.trackId}
      aria-label={direction > 0 ? c.labels.next : c.labels.previous}
      // aria-disabled, not disabled: an arrow that runs out keeps the focus the shopper put on it.
      aria-disabled={(disabled ?? !enabled) || undefined}
      className={className}
      onClick={(event) => {
        if (disabled ?? !enabled) return;
        onClick?.(event);
        if (event.defaultPrevented) return;
        c.interact();
        c.step(direction);
      }}
      {...props}
    >
      {children ?? <ChevronIcon direction={direction > 0 ? "next" : "previous"} />}
    </button>
  );
}

/** Steps back one slide. `overlay` sits on the viewport's start edge; `inline` stays where it is placed, such as beside a heading. */
export function CarouselPrevious(props: CarouselArrowProps) {
  return <Arrow direction={-1} {...props} />;
}

/** Steps forward one slide. */
export function CarouselNext(props: CarouselArrowProps) {
  return <Arrow direction={1} {...props} />;
}

export type CarouselDotsProps = ComponentProps<"div"> &
  Placement & {
    /** Where the dots sit in their row. Default `center`. With `placement="overlay"`, `start` puts the dots' pill in the viewport's bottom-start corner. */
    align?: "center" | "start" | undefined;
    /** `page`: one dot per view of slides (8 slides, 3 in view: 3 dots), for a row that shows several at once. Default `slide`. */
    step?: "slide" | "page" | undefined;
  };

/** A dot per slide (or per page of slides); the current one is marked. Its row keeps its height before the slides are counted. */
export function CarouselDots({ placement = "inline", align = "center", step = "slide", className, ...props }: CarouselDotsProps) {
  const c = useCarouselContext("CarouselDots");
  const measured = usePerView(c);
  const count = slideCount(c);
  const perView = step === "page" ? Math.min(measured, Math.max(1, count)) : 1;
  const pages = Math.ceil(count / perView);
  const current = step === "page" && c.edges.atEnd ? pages - 1 : Math.floor(c.index / perView);
  return (
    <div
      role="group"
      aria-label={c.labels.dots}
      data-slot="carousel-dots"
      part="carousel-dots"
      data-placement={placement}
      data-align={align === "center" ? undefined : align}
      className={className}
      {...props}
    >
      {pages > 1
        ? Array.from({ length: pages }, (_, i) => {
            const target = Math.min(i * perView, count - perView);
            return (
              <button
                key={i}
                type="button"
                data-slot="carousel-dot"
                part="carousel-dot"
                data-index={target}
                aria-controls={c.trackId}
                aria-label={c.labels.goTo(target + 1)}
                aria-current={current === i ? "true" : undefined}
                onClick={() => {
                  c.interact();
                  c.scrollTo(target);
                }}
              />
            );
          })
        : null}
    </div>
  );
}

export type CarouselCounterProps = ComponentProps<"span"> &
  Placement & {
    /** `range` counts the slides in view, “1–3 of 8” (the `range` label), for a row that shows several. Default `index`, “2 / 5”. */
    format?: "index" | "range" | undefined;
  };

/** “2 / 5”, or “1–3 of 8”. Seen, not read: the carousel announces the slide in words when the shopper moves. */
export function CarouselCounter({ placement = "inline", format = "index", className, ...props }: CarouselCounterProps) {
  const c = useCarouselContext("CarouselCounter");
  const perView = usePerView(c);
  const count = slideCount(c);
  const [from, to] = inView(c, format === "range" ? perView : 1);
  return (
    <span aria-hidden="true" data-slot="carousel-counter" part="carousel-counter" data-placement={placement} className={className} {...props}>
      {count > 0 ? (format === "range" ? c.labels.range(from + 1, to + 1, count) : `${c.index + 1} / ${count}`) : null}
    </span>
  );
}

export type CarouselProgressProps = ComponentProps<"div">;

/**
 * A segment per slide, the slides in view filled: where the row is and how much is left, at a glance. Seen, not read,
 * like the counter. Height `--cui-carousel-progress-height`.
 */
export function CarouselProgress({ className, ...props }: CarouselProgressProps) {
  const c = useCarouselContext("CarouselProgress");
  const perView = usePerView(c);
  const count = slideCount(c);
  const [from, to] = inView(c, perView);
  return (
    <div aria-hidden="true" data-slot="carousel-progress" part="carousel-progress" className={className} {...props}>
      {count > 1
        ? Array.from({ length: count }, (_, i) => <span key={i} data-slot="carousel-progress-segment" data-filled={i >= from && i <= to ? "" : undefined} />)
        : null}
    </div>
  );
}

export type CarouselPlayButtonProps = Omit<ComponentProps<"button">, "type"> & Placement;

/** Pauses and restarts autoplay: moving content must be stoppable. Renders nothing while `autoplay` is off at the carousel's width. */
export function CarouselPlayButton({ placement = "inline", className, children, onClick, ...props }: CarouselPlayButtonProps) {
  const c = useCarouselContext("CarouselPlayButton");
  if (c.autoplay === undefined) return null;
  return (
    <button
      type="button"
      data-slot="carousel-play"
      part="carousel-play"
      data-placement={placement}
      data-playing={c.playing ? "" : undefined}
      aria-label={c.playing ? c.labels.pause : c.labels.play}
      className={className}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) c.setPlaying(!c.playing);
      }}
      {...props}
    >
      {children ?? (c.playing ? <PauseIcon /> : <PlayIcon />)}
    </button>
  );
}

/* --------------------------------------------- Thumbs -------------------------------------------- */

export type CarouselThumbsProps = ComponentProps<"div"> & {
  /**
   * How many thumbnails the rail shows across before it scrolls, or one per width (`{ base: 6.5, md: 8.75 }`, measured
   * like the slides). Default 5. Ignored by a vertical rail, whose thumbnails take its width.
   */
  perView?: CarouselResponsive<number> | undefined;
  /** A row under the slides, or a column beside them (lay the two out in a grid; the column takes the slides' height). */
  orientation?: "horizontal" | "vertical" | undefined;
  /** A horizontal rail's thumbnails at this fixed size (a CSS length, e.g. `90px`) at every width, instead of `perView` across. Sets `--cui-carousel-thumb-size`. */
  thumbSize?: string | undefined;
  /** `false`: thumbnails draw no hairline edge, at rest or on hover. Default `true`. */
  edge?: boolean | undefined;
  /** `false`: the current thumbnail gets no selected ring and is marked by full opacity only (pair it with `--cui-carousel-thumb-opacity`). Default `true`. */
  ring?: boolean | undefined;
};

/** `perView` as the rail's count per width: `--cui-carousel-thumbs`, `-md` and `-lg`. */
function thumbsPerView(perView: CarouselResponsive<number> | undefined): Record<string, number> {
  const vars: Record<string, number> = {};
  for (const [bp, count] of Object.entries(responsive(perView))) {
    if (count) vars[bp === "base" ? "--cui-carousel-thumbs" : `--cui-carousel-thumbs-${bp}`] = count;
  }
  return vars;
}

/**
 * The thumbnails: each shows its slide. The rail scrolls itself to keep the current thumbnail and its neighbours in
 * view, so the next one is always there to tap.
 */
export function CarouselThumbs({ perView, orientation = "horizontal", thumbSize, edge = true, ring = true, className, style, onClick, ...props }: CarouselThumbsProps) {
  const c = useCarouselContext("CarouselThumbs");
  const rail = useRef<HTMLDivElement | null>(null);
  const first = useRef(true);
  useEffect(() => {
    const node = rail.current;
    if (!node) return;
    const thumbs = Array.from(node.querySelectorAll<HTMLElement>(":scope > [data-slot=carousel-thumb]"));
    const from = thumbs[Math.max(0, c.index - 1)];
    const to = thumbs[Math.min(thumbs.length - 1, c.index + 1)];
    if (!from || !to) return;
    const r = node.getBoundingClientRect();
    const a = from.getBoundingClientRect();
    const b = to.getBoundingClientRect();
    const vertical = orientation === "vertical";
    const [lo, hi, min, max] = vertical ? [a.top, b.bottom, r.top, r.bottom] : [Math.min(a.left, b.left), Math.max(a.right, b.right), r.left, r.right];
    const delta = lo < min ? lo - min : hi > max ? hi - max : 0;
    if (Math.abs(delta) < 1) return;
    const behavior = first.current || reducedMotion(node) ? "instant" : "smooth";
    const local = delta / scaleOf(node);
    node.scrollBy(vertical ? { top: local, behavior } : { left: local, behavior });
    first.current = false;
  }, [c.index, orientation]);
  // Thumbnails drawn under 44px get room above and below them, inside the rail and given back by its margin, so a
  // press that misses one by a little still lands in the rail. Taller thumbnails get none, and the rail is as it was.
  useEffect(() => {
    const node = rail.current;
    if (!node || orientation === "vertical" || typeof ResizeObserver !== "function") return;
    const observer = new ResizeObserver(() => {
      const height = node.querySelector<HTMLElement>(":scope > [data-slot=carousel-thumb]")?.offsetHeight;
      const room = height ? Math.max(0, Math.ceil((44 - height) / 2)) : 0;
      if (room) node.style.setProperty("--_cui-carousel-thumb-room", `${room}px`);
      else node.style.removeProperty("--_cui-carousel-thumb-room");
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, [orientation]);
  return (
    <div
      ref={rail}
      role="group"
      aria-label={c.labels.thumbs}
      data-slot="carousel-thumbs"
      part="carousel-thumbs"
      data-orientation={orientation}
      data-edge={edge ? undefined : "none"}
      data-ring={ring ? undefined : "none"}
      className={className}
      style={{ ...thumbsPerView(perView), ...(thumbSize ? { "--cui-carousel-thumb-size": thumbSize } : null), ...style } as CSSProperties}
      {...props}
      // A thumbnail drawn under 44px still answers 44px around its centre: a press in the rail's own room, above,
      // below or between thumbnails, goes to the nearest one it reaches. The thumbnail keeps its clipped box.
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented || event.target !== event.currentTarget) return;
        const reach = 22 * scaleOf(event.currentTarget);
        let nearest: HTMLElement | undefined;
        let distance = Infinity;
        for (const thumb of event.currentTarget.querySelectorAll<HTMLElement>(":scope > [data-slot=carousel-thumb]")) {
          const box = thumb.getBoundingClientRect();
          const dx = Math.abs(event.clientX - (box.left + box.width / 2));
          const dy = Math.abs(event.clientY - (box.top + box.height / 2));
          if (dx > Math.max(reach, box.width / 2) || dy > Math.max(reach, box.height / 2)) continue;
          if (Math.hypot(dx, dy) < distance) [nearest, distance] = [thumb, Math.hypot(dx, dy)];
        }
        nearest?.click();
      }}
    />
  );
}

export type CarouselThumbProps = Omit<ComponentProps<"button">, "type"> & {
  /** The slide this thumbnail shows, counted from 0. */
  index: number;
};

/** A thumbnail button; put the image inside. The current one is marked with `aria-current`. */
export function CarouselThumb({ index, className, onClick, ...props }: CarouselThumbProps) {
  const c = useCarouselContext("CarouselThumb");
  return (
    <button
      type="button"
      data-slot="carousel-thumb"
      part="carousel-thumb"
      data-index={index}
      aria-controls={c.trackId}
      aria-label={c.labels.thumb(index + 1)}
      aria-current={c.index === index ? "true" : undefined}
      className={className}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented) return;
        c.interact();
        c.scrollTo(index);
      }}
      {...props}
    />
  );
}
