import type { RefObject } from "react";

import { AlbumOrderBody, AudioSlide, HintSlide, VideoSlide } from "./MediaSlides";

import {
  quizTitle,
  type Block,
  type ChoiceQuestion,
  type EstimateQuestion,
  type OpenQuestion,
  type PairQuestion,
  type QuizImage,
  type Question,
  type Slide,
  type WagerQuestion,
} from "@/lib/quiz";

const letters = ["A", "B", "C", "D"] as const;

export function SlideView({
  slide,
  videoRef,
  audioRef,
  onVideoEnded,
}: {
  slide: Slide;
  videoRef: RefObject<HTMLVideoElement | null>;
  audioRef: RefObject<HTMLAudioElement | null>;
  onVideoEnded: () => void;
}) {
  if (slide.kind === "title") return <TitleSlide />;
  if (slide.kind === "video") {
    return <VideoSlide video={slide.video} videoRef={videoRef} onEnded={onVideoEnded} />;
  }
  if (slide.kind === "audio") {
    return <AudioSlide audio={slide.audio} audioRef={audioRef} onEnded={onVideoEnded} />;
  }
  if (slide.kind === "hint") {
    return <HintSlide hint={slide.hint} stake={slide.stake} />;
  }
  if (slide.kind === "block") return <BlockSlide block={slide.block} />;
  if (slide.kind === "answers") return <AnswersSlide block={slide.block} />;
  return (
    <QuestionSlide
      block={slide.block}
      question={slide.question}
      index={slide.index}
      reveal={slide.reveal}
    />
  );
}

/** The video alone, filling the stage: it waits for a key press to start and reports when it ends. */
function TitleSlide() {
  return (
    <div className="stage-glow flex h-full flex-col justify-center gap-[50px] p-[110px]">
      <p className="font-display text-[34px] font-semibold uppercase tracking-[0.3em] text-accent">
        Szilveszter · kvízest
      </p>
      <h1 className="font-display text-[230px] font-extrabold leading-[0.9] tracking-tight">
        {quizTitle.replace(" 2026", "")}
        <span className="block text-primary">2026</span>
      </h1>
    </div>
  );
}

function BlockSlide({ block }: { block: Block }) {
  return (
    <div className="stage-glow relative flex h-full flex-col justify-center p-[110px]">
      <span className="outline-number pointer-events-none absolute right-[70px] top-[20px] font-display text-[620px] font-extrabold leading-none">
        {block.number}
      </span>
      <p className="font-display text-[38px] font-semibold uppercase tracking-[0.3em] text-accent">
        {block.number}. blokk
      </p>
      <h2 className="mt-[24px] max-w-[1300px] font-display text-[150px] font-extrabold leading-[0.95] tracking-tight">
        {block.name}
      </h2>
      <div className="mt-[70px] flex flex-wrap items-center gap-[20px]">
        <span className="rounded-full bg-primary px-[40px] py-[16px] font-display text-[40px] font-bold text-primary-foreground">
          {block.points} pont
        </span>
      </div>
    </div>
  );
}

function AnswersSlide({ block }: { block: Block }) {
  return (
    <div className="flex h-full flex-col items-center justify-center bg-primary p-[110px] text-center text-primary-foreground">
      <p className="font-display text-[38px] font-semibold uppercase tracking-[0.3em]">
        {block.number}. blokk · {block.name}
      </p>
      <h2 className="mt-[30px] font-display text-[260px] font-extrabold leading-[0.9] tracking-tight">
        Megoldások
      </h2>
      <p className="mt-[40px] text-[44px] font-medium">Tollakat letenni!</p>
    </div>
  );
}

function QuestionSlide({
  block,
  question,
  index,
  reveal,
}: {
  block: Block;
  question: Question;
  index: number;
  reveal: boolean;
}) {
  return (
    <div className="flex h-full flex-col p-[90px] pb-[120px]">
      <header className="flex items-center justify-between font-display text-[30px] font-semibold uppercase tracking-[0.2em]">
        <span className="text-muted-foreground">
          {block.number} · {block.name}
        </span>
        <span className="flex items-center gap-[20px]">
          {reveal && (
            <span className="rounded-full bg-accent px-[26px] py-[8px] text-accent-foreground">
              Megoldás
            </span>
          )}
          <span className="text-primary">
            {getQuestionNumber(block, question, index)}
          </span>
        </span>
      </header>
      {question.kind === "choice" && <ChoiceBody question={question} reveal={reveal} />}
      {question.kind === "open" && <OpenBody question={question} reveal={reveal} />}
      {question.kind === "pair" && <PairBody question={question} reveal={reveal} />}
      {question.kind === "estimate" && <EstimateBody question={question} reveal={reveal} />}
      {question.kind === "album-order" && <AlbumOrderBody question={question} reveal={reveal} />}
      {question.kind === "wager" && <WagerBody question={question} reveal={reveal} />}
    </div>
  );
}

function getQuestionNumber(block: Block, question: Question, index: number) {
  const slotsBefore = block.questions.slice(0, index).reduce(
    (total, item) => total + (item.kind === "album-order" ? item.tracks.length : 1),
    0,
  );
  const first = slotsBefore + 1;
  const last = first + (question.kind === "album-order" ? question.tracks.length - 1 : 0);
  const total = block.questions.reduce(
    (count, item) => count + (item.kind === "album-order" ? item.tracks.length : 1),
    0,
  );
  return first === last ? `${first}. kérdés / ${total}` : `${first}–${last}. kérdés / ${total}`;
}

function ChoiceBody({ question, reveal }: { question: ChoiceQuestion; reveal: boolean }) {
  const options = (
    <ol className={question.image ? "grid gap-[22px]" : "grid grid-cols-2 gap-[28px]"}>
      {question.options.map((option, i) => {
        const isCorrect = i === question.correct;
        const state = !reveal
          ? "border-border bg-card"
          : isCorrect
            ? "answer-pop border-primary bg-primary text-primary-foreground"
            : "border-border bg-card opacity-35";
        return (
          <li
            key={option}
            data-correct={reveal && isCorrect ? "true" : undefined}
            className={`flex items-center gap-[30px] rounded-3xl border-2 px-[34px] ${
              question.image ? "py-[22px]" : "py-[34px]"
            } ${state}`}
          >
            <span
              className={`grid size-[84px] shrink-0 place-items-center rounded-2xl font-display text-[48px] font-extrabold ${
                reveal && isCorrect ? "bg-primary-foreground text-primary" : "bg-muted text-primary"
              }`}
            >
              {letters[i]}
            </span>
            <span className="text-[52px] font-semibold leading-tight">{option}</span>
          </li>
        );
      })}
    </ol>
  );

  return (
    <>
      <h2
        className={`mt-[50px] font-display font-bold leading-[1.12] tracking-tight ${
          question.image ? "text-[56px]" : "text-[72px]"
        }`}
      >
        {question.text}
      </h2>
      {reveal && question.points && (
        <p className="mt-[14px] text-[24px] font-semibold text-accent">{question.points} pont</p>
      )}
      <div className="mt-auto">
        {question.image ? (
          <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-end gap-[50px]">
            <img
              src={question.image.url}
              alt={question.image.alt}
              className="aspect-video w-full rounded-3xl border-2 border-border object-cover"
            />
            {options}
          </div>
        ) : (
          options
        )}
      </div>
    </>
  );
}

function AnswerCard({ answer }: { answer: string }) {
  return (
    <div
      data-testid="answer"
      className="answer-pop rounded-3xl bg-primary px-[50px] py-[36px] text-primary-foreground"
    >
      <p className="font-display text-[28px] font-semibold uppercase tracking-[0.25em]">Válasz</p>
      <p className="mt-[6px] font-display text-[76px] font-extrabold leading-[1.05]">{answer}</p>
    </div>
  );
}

function OpenBody({ question, reveal }: { question: OpenQuestion; reveal: boolean }) {
  const long = question.text.length > 140;
  return (
    <>
      <h2
        className={`mt-[50px] font-display font-bold leading-[1.12] tracking-tight ${
          long || question.image || question.video || question.stake ? "text-[60px]" : "text-[72px]"
        }`}
      >
        {question.text}
        {question.quote && (
          <span className="mt-[18px] block text-[48px] font-medium italic leading-[1.14]">
            {question.quote}
          </span>
        )}
      </h2>
      <div className="mt-auto">
        {question.answerParts ? (
          reveal && (
            <div className="grid grid-cols-2 gap-[28px]">
              {question.answerParts.map((part) => (
                <div
                  key={part.label}
                  className="rounded-3xl border-2 border-border bg-card px-[32px] py-[24px]"
                >
                  <p className="font-display text-[24px] font-semibold uppercase tracking-[0.16em] text-accent">
                    {part.label} · {part.points}
                  </p>
                  <p className="mt-[10px] font-display text-[54px] font-extrabold leading-tight text-primary">
                    {part.answer}
                  </p>
                </div>
              ))}
            </div>
          )
        ) : question.image ? (
          <div className="grid grid-cols-[auto_minmax(0,1fr)] items-end gap-[60px]">
            <img
              src={question.image.url}
              alt={question.image.alt}
              className="h-[560px] w-auto rounded-3xl border-2 border-border object-contain"
            />
            {reveal && <AnswerCard answer={question.answer} />}
          </div>
        ) : question.revealImage ? (
          reveal && (
            <img
              data-testid="answer"
              src={question.revealImage.url}
              alt={question.revealImage.alt}
              className="answer-pop h-[640px] w-auto rounded-3xl border-2 border-border object-contain"
            />
          )
        ) : question.video ? (
          <div className="grid grid-cols-[auto_minmax(0,1fr)] items-end gap-[60px]">
            <video
              src={question.video.url}
              aria-label={question.video.label}
              controls
              preload="metadata"
              className="aspect-video h-[560px] rounded-3xl border-2 border-border bg-black"
            />
            {reveal && <AnswerCard answer={question.answer} />}
          </div>
        ) : (
          reveal && (
            <>
              <AnswerCard answer={question.answer} />
              {question.details && (
                <ul className="mt-[28px] grid grid-cols-3 gap-[24px]">
                  {question.details.map((detail) => (
                    <li
                      key={detail.from}
                      className="rounded-3xl border-2 border-border bg-card px-[36px] py-[24px]"
                    >
                      <p className="font-display text-[26px] font-semibold uppercase tracking-[0.2em] text-accent">
                        {detail.language}
                      </p>
                      <p className="font-display text-[60px] font-extrabold leading-[1.1] text-primary">
                        {detail.word}
                      </p>
                      <p className="truncate text-[32px] text-muted-foreground">{detail.from}</p>
                    </li>
                  ))}
                </ul>
              )}
            </>
          )
        )}
      </div>
    </>
  );
}

function EstimateBody({ question, reveal }: { question: EstimateQuestion; reveal: boolean }) {
  return (
    <>
      <h2 className="mt-[50px] font-display text-[60px] font-bold leading-[1.12] tracking-tight">
        {question.text}
      </h2>
      <div
        className={`mt-auto flex items-end gap-[50px] ${
          question.image ? "justify-between" : "justify-center"
        }`}
      >
        {question.image && (
          <img
            src={question.image.url}
            alt={question.image.alt}
            className="h-[500px] max-w-[820px] rounded-3xl border-2 border-border bg-black object-contain"
          />
        )}
        {reveal && (
          <div className="w-[820px] shrink-0">
            <AnswerCard answer={question.answer} />
            <div className="mt-[20px] grid grid-cols-3 gap-[12px]">
              <ScoreRange label="3 pont (pontos)" value={question.scoreRanges.exact} />
              <ScoreRange label="2 pont" value={question.scoreRanges.twoPoints} />
              <ScoreRange label="1 pont" value={question.scoreRanges.onePoint} />
            </div>
          </div>
        )}
      </div>
    </>
  );
}

function ScoreRange({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0 rounded-2xl border-2 border-border bg-card px-[12px] py-[14px] text-center">
      <p className="font-display text-[20px] font-semibold leading-tight text-accent">{label}</p>
      <p className="mt-[8px] text-[24px] font-bold leading-tight">{value}</p>
    </div>
  );
}

function WagerBody({ question, reveal }: { question: WagerQuestion; reveal: boolean }) {
  return (
    <>
      <h2 className="mt-[50px] font-display text-[68px] font-bold leading-[1.12] tracking-tight">
        {question.text}
      </h2>
      {reveal ? (
        <div className="mt-auto">
          <AnswerCard answer={question.answer} />
          <p className="mt-[24px] text-[30px] font-semibold text-accent">
            Helyes válasz: +a választott tét · hibás válasz: −a választott tét
          </p>
        </div>
      ) : (
        <div className="mt-auto text-center">
          <p className="font-display text-[38px] font-semibold uppercase tracking-[0.18em] text-accent">
            Válasszatok tétet a válasz előtt
          </p>
          <div className="mt-[28px] grid grid-cols-3 gap-[24px]">
            {[1, 2, 3].map((stake) => (
              <div
                key={stake}
                className="rounded-3xl border-2 border-border bg-card px-[30px] py-[24px]"
              >
                <p className="font-display text-[72px] font-extrabold leading-none text-primary">
                  {stake} pont
                </p>
                <p className="mt-[14px] text-[28px] font-semibold">Helyes: +{stake} · Hibás: −{stake}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}

function PairFigure({
  image,
  name,
  country,
  reveal,
}: {
  image: QuizImage;
  name: string;
  country: string;
  reveal: boolean;
}) {
  return (
    <figure className="flex min-w-0 flex-col gap-[18px]">
      <img
        src={image.url}
        alt={reveal ? name : image.alt}
        className="h-[480px] w-full rounded-3xl border-2 border-border bg-card object-contain"
      />
      <figcaption
        className={`rounded-2xl border-2 border-border bg-card px-[28px] py-[14px] ${
          reveal ? "" : "invisible"
        }`}
      >
        <p className="truncate text-[34px] font-semibold leading-tight">{name}</p>
        <p className="font-display text-[30px] font-bold text-accent">{country}</p>
      </figcaption>
    </figure>
  );
}

function PairBody({ question, reveal }: { question: PairQuestion; reveal: boolean }) {
  return (
    <>
      <div className="mt-[34px] flex min-h-[120px] items-center justify-between gap-[40px]">
        <h2 className="font-display text-[46px] font-bold leading-[1.12] tracking-tight">
          {question.text}
        </h2>
        {reveal && (
          <div
            data-testid="answer"
            className="answer-pop shrink-0 rounded-3xl bg-primary px-[40px] py-[18px] text-primary-foreground"
          >
            <p className="font-display text-[22px] font-semibold uppercase tracking-[0.25em]">
              Válasz
            </p>
            <p className="font-display text-[54px] font-extrabold leading-[1.05]">
              {question.answer}
            </p>
          </div>
        )}
      </div>
      <div className="mt-auto grid grid-cols-[600px_minmax(0,1fr)] gap-[40px]">
        <PairFigure
          image={question.celebrity.image}
          name={question.celebrity.name}
          country={question.celebrity.country}
          reveal={reveal}
        />
        <PairFigure
          image={question.place.image}
          name={question.place.name}
          country={question.place.country}
          reveal={reveal}
        />
      </div>
    </>
  );
}
