import { gameRules, quizTitle, type Block, type Question, type Slide } from "@/lib/quiz";

const letters = ["A", "B", "C", "D"] as const;

export function SlideView({ slide }: { slide: Slide }) {
  if (slide.kind === "title") return <TitleSlide />;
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

function TitleSlide() {
  return (
    <div className="stage-glow flex h-full flex-col justify-between p-[110px]">
      <p className="font-display text-[34px] font-semibold uppercase tracking-[0.3em] text-accent">
        Szilveszter · kvízest
      </p>
      <h1 className="font-display text-[190px] font-extrabold leading-[0.9] tracking-tight">
        {quizTitle.replace(" 2026", "")}
        <span className="block text-primary">2026</span>
      </h1>
      <ul className="grid grid-cols-4 gap-[28px]">
        {gameRules.map((rule, i) => (
          <li key={rule} className="rounded-3xl border-2 border-border bg-card p-[30px]">
            <span className="font-display text-[30px] font-bold text-primary">0{i + 1}</span>
            <p className="mt-[10px] text-[30px] leading-snug">{rule}</p>
          </li>
        ))}
      </ul>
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
        {block.rules.map((rule) => (
          <span
            key={rule}
            className="rounded-full border-2 border-border bg-card px-[36px] py-[16px] text-[34px]"
          >
            {rule}
          </span>
        ))}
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
                reveal && isCorrect
                  ? "bg-primary-foreground text-primary"
                  : "bg-muted text-primary"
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
            {index + 1}. kérdés / {block.questions.length}
          </span>
        </span>
      </header>

      <h2
        className={`mt-[50px] font-display font-bold leading-[1.12] tracking-tight ${
          question.image ? "text-[56px]" : "text-[72px]"
        }`}
      >
        {question.text}
      </h2>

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
    </div>
  );
}
