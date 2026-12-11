"use client";

import { useCallback, useLayoutEffect, useRef, useState, useSyncExternalStore, type ComponentProps, type CSSProperties } from "react";
import { CommerceScope } from "./_lib/scope";
import "./product-image.css";

type State = "empty" | "loading" | "revealed" | "failed";
type Source = { key: string; src: string; srcSet: string | undefined; sizes: string | undefined };

export type ProductImageProps = Omit<ComponentProps<"img">, "className" | "style"> & {
  /** The image. Without it the frame shows the placeholder mark; `srcSet` and `sizes` only refine it. */
  src?: string | undefined;
  /** The frame's aspect ratio, such as `"3 / 2"`: the frame takes its container's width and its height from the ratio. Without it the frame fills a container that has a height, and is square otherwise. */
  ratio?: string | undefined;
  className?: string | undefined;
  style?: CSSProperties | undefined;
};

const subscribe = () => () => undefined;

/**
 * A product image in a fixed frame. While the image loads the frame holds its place; once it has decoded the image
 * fades in. An image the browser already has shows at once, with no fade. When the source changes, the picture on
 * screen stays until the next one has decoded and the two cross-fade, so choosing another variant never flashes an
 * empty frame. Without a source, or after a failed load, the frame shows the placeholder mark, so the layout never
 * shows a broken image.
 */
export function ProductImage({ src, srcSet, sizes, alt = "", ratio, className, style, ref, onLoad, onError, ...props }: ProductImageProps) {
  const source: Source | undefined = src ? { key: `${src} ${srcSet ?? ""} ${sizes ?? ""}`, src, srcSet, sizes } : undefined;
  // Until this script runs the image paints the way a plain <img> does, so a server-rendered page never waits for
  // hydration to show its product photo.
  const [state, setState] = useState<State>(source ? "revealed" : "empty");
  // True only while React hydrates server markup. The image in that markup is already on screen, painting as it
  // downloads, and stays there: only an image this script mounts, or a later source, starts hidden and fades in.
  const hydrating = useSyncExternalStore(subscribe, () => false, () => true);
  const [fromServer, setFromServer] = useState(hydrating);
  const [current, setCurrent] = useState(source);
  const [previous, setPrevious] = useState<Source>();
  // A new source keeps what the shopper is looking at under it: the revealed picture, or the one already kept while
  // another source loaded. Each source is its own keyed <img>, so the kept picture is the same node, never reloaded.
  if (source?.key !== current?.key) {
    setCurrent(source);
    setFromServer(false);
    const onScreen = state === "revealed" ? current : state === "loading" ? previous : undefined;
    setPrevious(source && onScreen?.key !== source.key ? onScreen : undefined);
  }

  const image = useRef<HTMLImageElement | null>(null);
  // The frame keeps the image's node to read its load state and still hands it to the caller's ref.
  const attach = useCallback(
    (node: HTMLImageElement | null) => {
      image.current = node;
      if (typeof ref === "function") ref(node);
      else if (ref) ref.current = node;
    },
    [ref],
  );

  // Read before the first paint, and again for every new source: an image the browser already has (cached, or
  // loaded or failed before hydration) fires no event after mount, and must not flash the empty frame or fade.
  useLayoutEffect(() => {
    const node = image.current;
    if (!node) setState("empty");
    else if (node.complete) setState(node.naturalWidth > 0 ? "revealed" : "failed");
    else setState(fromServer ? "revealed" : "loading");
  }, [source?.key, fromServer]);

  // The replaced picture leaves when its fade-out ends. A fade that cannot run, or is cut off, never ends: the frame
  // is in a part of the page that is not rendered (a closed tab, a sticky bar before it shows, the hidden copy of a
  // gallery). There it leaves as soon as the new picture is ready, so the frame shows the current one when it appears
  // and has no old cross-fade to replay. A current image that has not finished loading still needs it.
  const kept = useRef<HTMLImageElement | null>(null);
  const keptKey = previous?.key;
  useLayoutEffect(() => {
    const node = kept.current;
    if (!node || state === "loading" || (image.current && !image.current.complete)) return;
    const drop = () => setPrevious((held) => (held?.key === keptKey ? undefined : held));
    if (typeof node.getAnimations !== "function") return;
    if (node.getAnimations().length === 0) return drop();
    node.addEventListener("animationcancel", drop);
    return () => node.removeEventListener("animationcancel", drop);
  }, [state, keptKey]);

  return (
    <CommerceScope as="span">
      <span
        data-slot="product-image" part="product-image"
      data-state={state}
      className={className}
      style={{ ...(ratio ? { aspectRatio: ratio, blockSize: "auto" } : null), ...style }}
    >
      <svg data-slot="product-image-placeholder" part="product-image-placeholder" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <path d="m14 2 11 6v12l-11 6-11-6V8L14 2Z" stroke="currentColor" strokeWidth="1.6" />
        <path d="m3 8 11 6 11-6M14 14v12M8.5 5l11 6v6l-5.5 3" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
      {previous ? (
        <img
          key={previous.key}
          ref={kept}
          data-slot="product-image-previous" part="product-image-previous"
          src={previous.src}
          srcSet={previous.srcSet}
          sizes={previous.sizes}
          crossOrigin={props.crossOrigin}
          referrerPolicy={props.referrerPolicy}
          alt=""
          aria-hidden="true"
          decoding="async"
          // While the next one loads it is the picture on screen and stays. Its fade-out runs only once that has
          // been revealed, or has failed; when the fade ends it is done.
          onAnimationEnd={() => setPrevious(undefined)}
        />
      ) : null}
      {source ? (
        <img
          key={source.key}
          ref={attach}
          data-slot="product-image-img" part="product-image-img"
          src={source.src}
          srcSet={srcSet}
          sizes={sizes}
          alt={alt}
          decoding="async"
          {...props}
          onLoad={(event) => {
            const node = event.currentTarget;
            void node
              .decode()
              .catch(() => undefined)
              .then(() => {
                // A frame that has moved on to another source waits for that one's load.
                if (image.current !== node) return;
                // The fade starts from the hidden image. A load can end before the browser has styled the image at
                // all (a data URI, the disk cache), and it would then show at once, so its hidden style is read first.
                void getComputedStyle(node).opacity;
                setState("revealed");
              });
            onLoad?.(event);
          }}
          onError={(event) => {
            setState("failed");
            onError?.(event);
          }}
        />
      ) : null}
    </span>
    </CommerceScope>
  );
}
