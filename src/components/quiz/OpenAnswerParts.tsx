import type { AnswerPart, QuizImage } from "@/lib/quiz-types";

export function OpenAnswerParts({ answerParts, revealImage }: { answerParts: AnswerPart[]; revealImage?: QuizImage }) {
  return (
    <div className="flex flex-col items-center gap-[8px]">
      {revealImage && (
        <figure className="flex w-full max-w-[760px] flex-col items-center">
          <img src={revealImage.url} alt={revealImage.alt} className="answer-pop h-[420px] w-full object-contain" />
          {revealImage.credit && <figcaption className="mt-[2px] text-center text-[12px] text-muted-foreground"><a href={revealImage.credit.url} target="_blank" rel="noreferrer" className="underline underline-offset-2">{revealImage.credit.label}</a></figcaption>}
        </figure>
      )}
      <div className="grid w-full grid-cols-2 gap-[28px]">
        {answerParts.map((part) => (
          <div key={part.label} className="flex min-w-0 flex-col items-center gap-[6px]">
            {part.image && (
              <figure className="flex w-full flex-col items-center">
                <img src={part.image.url} alt={part.image.alt} className="h-[420px] w-full object-contain" />
                {part.image.credit && <figcaption className="mt-[2px] text-center text-[12px] text-muted-foreground"><a href={part.image.credit.url} target="_blank" rel="noreferrer" className="underline underline-offset-2">{part.image.credit.label}</a></figcaption>}
              </figure>
            )}
            <div className="w-full rounded-3xl border-2 border-border bg-card px-[24px] py-[18px]">
              <p className="font-display text-[24px] font-semibold uppercase tracking-[0.16em] text-accent">{part.label} · {part.points}</p>
              <p className="mt-[8px] font-display text-[42px] font-extrabold leading-tight text-primary">{part.answer}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
