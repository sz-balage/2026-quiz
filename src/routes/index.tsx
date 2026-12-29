import { createFileRoute } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, Maximize } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { z } from "zod";

import { SlideView } from "@/components/quiz/SlideView";
import { blocks, buildSlides, quizTitle } from "@/lib/quiz";

const STAGE_W = 1920;
const STAGE_H = 1080;
const slides = buildSlides(blocks);

const searchSchema = z.object({
  s: z.number().default(0).catch(0),
});

export const Route = createFileRoute("/")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: quizTitle },
      { name: "description", content: "Szilveszteri kvízest – 100 pont, feladatblokkok, megoldások." },
      { property: "og:title", content: quizTitle },
      { property: "og:description", content: "Szilveszteri kvízest – 100 pont, feladatblokkok, megoldások." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { s } = Route.useSearch();
  const navigate = Route.useNavigate();
  const last = slides.length - 1;
  const current = Math.min(Math.max(Math.round(s), 0), last);
  const slide = slides[current];
  const [scale, setScale] = useState<number | null>(null);
  const [revealedGridGroups, setRevealedGridGroups] = useState(0);

  const go = useCallback(
    (target: number) => {
      const next = Math.min(Math.max(target, 0), last);
      void navigate({ to: ".", search: { s: next }, replace: true });
    },
    [navigate, last],
  );

  const videoRef = useRef<HTMLVideoElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const isVideo = slide?.kind === "video";
  const isAudio = slide?.kind === "audio";

  useEffect(() => {
    setRevealedGridGroups(
      slide?.kind === "question" && slide.reveal && slide.question.kind === "connection-grid" ? 1 : 0,
    );
  }, [current, slide]);

  /** Media starts on the first press; 4×4 answers reveal one group at a time. */
  const forward = useCallback(() => {
    if (
      slide?.kind === "question" &&
      slide.reveal &&
      slide.question.kind === "connection-grid" &&
      revealedGridGroups < slide.question.groups.length
    ) {
      setRevealedGridGroups((count) => Math.min(count + 1, slide.question.groups.length));
      return;
    }
    const media = isVideo ? videoRef.current : isAudio ? audioRef.current : null;
    if (media && media.paused && !media.ended) void media.play();
    else go(current + 1);
  }, [isVideo, isAudio, go, current, revealedGridGroups, slide]);

  const toggleFullscreen = useCallback(() => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void document.documentElement.requestFullscreen();
  }, []);

  useEffect(() => {
    const fit = () =>
      setScale(Math.min(window.innerWidth / STAGE_W, window.innerHeight / STAGE_H));
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (["ArrowRight", "PageDown", " ", "Enter"].includes(e.key)) {
        e.preventDefault();
        forward();
      } else if (["ArrowLeft", "PageUp", "Backspace"].includes(e.key)) {
        e.preventDefault();
        go(current - 1);
      } else if (e.key === "Home") go(0);
      else if (e.key === "End") go(last);
      else if (e.key.toLowerCase() === "f") toggleFullscreen();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [current, forward, go, last, toggleFullscreen]);

  return (
    <main className="fixed inset-0 flex items-center justify-center overflow-hidden bg-black">
      <div
        data-testid="stage"
        className="relative shrink-0 overflow-hidden bg-background text-foreground"
        style={{
          width: STAGE_W,
          height: STAGE_H,
          transform: `scale(${scale ?? 1})`,
          opacity: scale === null ? 0 : 1,
        }}
      >
        <div key={current} className="slide-in h-full">
          {slide ? (
            <SlideView
              slide={slide}
              videoRef={videoRef}
              audioRef={audioRef}
              revealedGridGroups={revealedGridGroups}
              onVideoEnded={() => go(current + 1)}
            />
          ) : null}
        </div>

        <div className="absolute inset-x-0 bottom-0 h-[8px] bg-muted">
          <div
            className="h-full bg-primary transition-[width] duration-300"
            style={{ width: `${(current / last) * 100}%` }}
          />
        </div>

        <nav className="absolute bottom-[28px] right-[40px] flex items-center gap-[12px] rounded-full border-2 border-border bg-card/90 p-[8px] text-[26px] opacity-40 transition-opacity hover:opacity-100 focus-within:opacity-100">
          <button
            type="button"
            aria-label="Előző dia"
            onClick={() => go(current - 1)}
            disabled={current === 0}
            className="grid size-[56px] place-items-center rounded-full hover:bg-muted disabled:opacity-30"
          >
            <ChevronLeft className="size-[34px]" />
          </button>
          <span data-testid="counter" className="min-w-[110px] text-center font-display font-semibold tabular-nums">
            {current + 1} / {slides.length}
          </span>
          <button
            type="button"
            aria-label="Következő dia"
            onClick={forward}
            disabled={current === last}
            className="grid size-[56px] place-items-center rounded-full hover:bg-muted disabled:opacity-30"
          >
            <ChevronRight className="size-[34px]" />
          </button>
          <button
            type="button"
            aria-label="Teljes képernyő"
            onClick={toggleFullscreen}
            className="grid size-[56px] place-items-center rounded-full hover:bg-muted"
          >
            <Maximize className="size-[28px]" />
          </button>
        </nav>
      </div>
    </main>
  );
}
