"use client";

import ExpandIcon from "@components/Icons/Expand";
import classNames from "classnames";
import { useEffect, useRef, useState } from "react";

interface EmbedFrameProps {
  src: string;
  title: string;
  isLandscape?: boolean;
}

async function lockLandscape() {
  try {
    await screen.orientation.lock("landscape");
  } catch {
    // Only Android allows the lock (older Safari has no screen.orientation), the frame is fullscreen either way.
  }
}

export default function EmbedFrame({ src, title, isLandscape }: EmbedFrameProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isNativeFullscreen, setIsNativeFullscreen] = useState(false);
  // iPhone Safari can't fullscreen anything but video, so it gets a viewport-sized overlay.
  const [isOverlay, setIsOverlay] = useState(false);

  useEffect(() => {
    const handleChange = () => {
      setIsNativeFullscreen(document.fullscreenElement === containerRef.current);
    };

    document.addEventListener("fullscreenchange", handleChange);
    return () => document.removeEventListener("fullscreenchange", handleChange);
  }, []);

  useEffect(() => {
    if (!isOverlay) {
      return;
    }

    const root = document.documentElement;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = "";
    };
  }, [isOverlay]);

  const enterFullscreen = async () => {
    const container = containerRef.current;
    if (!container) {
      return;
    }

    if (document.fullscreenEnabled) {
      try {
        await container.requestFullscreen({ navigationUI: "hide" });
        if (isLandscape) {
          await lockLandscape();
        }
      } catch {
        setIsOverlay(true);
      }
    } else {
      setIsOverlay(true);
    }

    iframeRef.current?.focus();
  };

  const isFullscreen = isNativeFullscreen || isOverlay;

  return (
    <>
      <div className="mx-auto flex w-full max-w-4xl items-center justify-between gap-4">
        <h1 className="font-display text-xl font-bold">{title}</h1>
        <button
          type="button"
          onClick={enterFullscreen}
          className="inline-flex shrink-0 items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-sm text-muted transition-colors hover:text-ink"
        >
          Fullscreen
          <ExpandIcon className="size-4" />
        </button>
      </div>

      <div
        ref={containerRef}
        className={classNames(
          isOverlay ? "fixed inset-0 z-50 h-dvh w-screen" : "h-[75vh] w-full",
          isFullscreen ? "bg-black" : "border border-line",
        )}
      >
        <iframe
          ref={iframeRef}
          src={src}
          title={title}
          className="size-full"
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
        />
        {isOverlay && (
          <button
            type="button"
            onClick={() => setIsOverlay(false)}
            aria-label="Exit fullscreen"
            className="absolute right-2 top-2 inline-flex size-9 items-center justify-center rounded-full bg-black/60 text-white"
          >
            ✕
          </button>
        )}
      </div>
    </>
  );
}
