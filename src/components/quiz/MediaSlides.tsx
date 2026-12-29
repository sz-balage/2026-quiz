import { Play } from "lucide-react";
import { useEffect, useRef, useState, type RefObject } from "react";

import type { AlbumOrderQuestion, QuizAudio, QuizVideo } from "@/lib/quiz";

const audioBars = [28, 54, 38, 74, 46, 90, 56, 38, 68, 42, 84, 48, 96, 54, 36, 76, 46, 62, 34, 82, 44, 70, 32] as const;
export function VideoSlide({
  video,
  videoRef,
  onEnded,
}: {
  video: QuizVideo;
  videoRef: RefObject<HTMLVideoElement | null>;
  onEnded: () => void;
}) {
  const [started, setStarted] = useState(false);
  return (
    <div className="relative h-full bg-black">
      <video
        ref={videoRef}
        data-testid="scene-video"
        src={video.url}
        aria-label={video.label}
        preload="auto"
        playsInline
        onPlay={() => setStarted(true)}
        onEnded={onEnded}
        className="h-full w-full object-contain"
      />
      {started ? (
        <p className="font-display text-[44px] font-bold text-primary-foreground">
          Hang lejátszása…
        </p>
      ) : (
        <div className="pointer-events-none absolute inset-0 grid place-items-center">
          <span className="flex items-center gap-[24px] rounded-full bg-primary px-[48px] py-[24px] font-display text-[44px] font-bold text-primary-foreground">
            <Play className="size-[48px] fill-current" />
            Szóköz: indítás
          </span>
        </div>
      )}
    </div>
  );
}

export function AudioSlide({
  audio,
  audioRef,
  onEnded,
}: {
  audio: QuizAudio;
  audioRef: RefObject<HTMLAudioElement | null>;
  onEnded: () => void;
}) {
  const [started, setStarted] = useState(false);
  return (
    <div className="audio-ambience relative h-full overflow-hidden">
      <audio
        ref={audioRef}
        src={audio.url}
        aria-label={audio.label}
        preload="auto"
        onPlay={() => setStarted(true)}
        onEnded={onEnded}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/20" />
      <div className="absolute inset-x-0 bottom-[100px] flex flex-col items-center text-center text-white">
        <p className="font-display text-[64px] font-extrabold leading-none">
          {audio.displayTitle ?? "Hangrészlet"}
        </p>
        <div className="mt-[38px] flex h-[100px] items-center gap-[10px]" aria-hidden="true">
          {audioBars.map((height, index) => (
            <span
              key={index}
              className={`audio-wave-bar ${started ? "is-playing" : ""}`}
              style={{ height, animationDelay: `${index * 55}ms` }}
            />
          ))}
        </div>
        <p className="mt-[26px] text-[32px] font-semibold">
          {started ? "Most szól" : "Szóköz: hang indítása"}
        </p>
        {!started && <Play className="mt-[18px] size-[44px] fill-current" />}
      </div>
    </div>
  );
}

export function HintSlide({ hint, stake }: { hint: string; stake: 1 | 2 | 3 }) {
  return (
    <div className="stage-glow flex h-full flex-col items-center justify-center text-center">
      <p className="font-display text-[38px] font-semibold uppercase tracking-[0.3em] text-accent">
        Hint
      </p>
      <h2 className="mt-[30px] font-display text-[150px] font-extrabold leading-none">{hint}</h2>
      <p className="mt-[46px] text-[34px] font-semibold">
        Tét: {stake} pont · jó válasz +{stake} · rossz válasz −{stake} · passz 0
      </p>
    </div>
  );
}

export function AlbumOrderBody({ question, reveal }: { question: AlbumOrderQuestion; reveal: boolean }) {
  const audioRefs = useRef<Array<HTMLAudioElement | null>>([]);
  const nextTrackIndex = useRef(0);
  const [playingIndex, setPlayingIndex] = useState<number | null>(null);
  const orderedTracks = question.tracks.toSorted((left, right) => left.releaseOrder - right.releaseOrder);

  const playTrack = (index: number) => {
    nextTrackIndex.current = Math.max(nextTrackIndex.current, index + 1);
    const selected = audioRefs.current[index];
    if (!selected) return;
    if (!selected.paused) {
      selected.pause();
      return;
    }
    for (const [otherIndex, audio] of audioRefs.current.entries()) {
      if (audio && otherIndex !== index) {
        audio.pause();
        audio.currentTime = 0;
      }
    }
    selected.currentTime = 0;
    void selected.play().catch(() => setPlayingIndex(null));
  };

  useEffect(() => {
    if (reveal) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (!["ArrowRight", "PageDown", " ", "Enter"].includes(event.key)) return;
      if (nextTrackIndex.current >= question.tracks.length) return;
      event.preventDefault();
      event.stopPropagation();
      const index = nextTrackIndex.current;
      nextTrackIndex.current += 1;
      const selected = audioRefs.current[index];
      if (!selected) return;
      for (const [otherIndex, audio] of audioRefs.current.entries()) {
        if (audio && otherIndex !== index) {
          audio.pause();
          audio.currentTime = 0;
        }
      }
      selected.currentTime = 0;
      void selected.play().catch(() => setPlayingIndex(null));
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [question.tracks.length, reveal]);

  return (
    <>
      <h2 className="mt-[40px] font-display text-[52px] font-bold leading-[1.12] tracking-tight">
        {question.text}
      </h2>
      {reveal ? (
        <div className="mt-auto grid grid-cols-6 gap-[12px]">
          {orderedTracks.map((track, index) => (
            <figure
              key={track.letter}
              className="flex min-w-0 flex-col rounded-3xl border-2 border-border bg-card p-[12px] text-center"
            >
              <p className="font-display text-[22px] font-bold uppercase tracking-[0.1em] text-accent">
                {index + 1}. hely · {track.letter} · {track.releaseDate}
              </p>
              <img
                src={track.cover.url}
                alt={track.cover.alt}
                className="mt-[10px] h-[190px] w-full rounded-2xl object-contain"
              />
              <figcaption className="mt-[12px] min-w-0">
                <p className="font-display text-[26px] font-extrabold leading-tight">{track.artist}</p>
                <p className="mt-[8px] line-clamp-2 text-[20px] font-semibold leading-tight">
                  {track.album}
                </p>
                <p className="mt-[8px] truncate text-[18px] text-muted-foreground">
                  {track.songTitle}
                </p>
              </figcaption>
            </figure>
          ))}
          <p className="col-span-6 text-center text-[24px] font-semibold text-accent">
            Dalonként 0,5 pont a sorrendért, és 0,5 pont az előadó és az album címének megnevezéséért.
          </p>
        </div>
      ) : (
        <>
          <p className="mt-[20px] text-[28px] font-semibold text-accent">
            Dalonként 0,5 pont a sorrendért, és 0,5 pont az előadó és az album címének megnevezéséért.
          </p>
          <p className="mt-[10px] text-[23px] text-muted-foreground">
            Enter / szóköz / →: dalok lejátszása A-tól F-ig.
          </p>
          <div className="mt-auto grid grid-cols-6 gap-[18px]">
            {question.tracks.map((track, index) => {
              const isPlaying = playingIndex === index;
              return (
                <div key={track.letter} className="relative">
                  <button
                    type="button"
                    aria-label={`${track.letter} hanganyag lejátszása`}
                    onClick={() => playTrack(index)}
                    className={`flex h-[150px] w-full items-center justify-between rounded-3xl border-2 px-[24px] transition-colors ${
                      isPlaying
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-card hover:border-primary"
                    }`}
                  >
                    <span className="font-display text-[64px] font-extrabold leading-none">
                      {track.letter}
                    </span>
                    <span className="flex h-[54px] items-center gap-[5px]" aria-hidden="true">
                      {isPlaying ? (
                        audioBars.slice(0, 7).map((height, barIndex) => (
                          <span
                            key={barIndex}
                            className="audio-wave-bar is-playing"
                            style={{ height: Math.min(height, 48), animationDelay: `${barIndex * 50}ms` }}
                          />
                        ))
                      ) : (
                        <Play className="size-[36px] fill-current" />
                      )}
                    </span>
                    <span className="w-[74px] text-right text-[18px] font-semibold">
                      {isPlaying ? "Most szól" : "Lejátszás"}
                    </span>
                  </button>
                  <audio
                    ref={(element) => {
                      audioRefs.current[index] = element;
                    }}
                    src={track.audio.url}
                    aria-label={track.audio.label}
                    preload="metadata"
                    onPlay={() => setPlayingIndex(index)}
                    onPause={() => setPlayingIndex((current) => (current === index ? null : current))}
                    onEnded={() => setPlayingIndex(null)}
                    className="hidden"
                  />
                </div>
              );
            })}
          </div>
        </>
      )}
    </>
  );
}

