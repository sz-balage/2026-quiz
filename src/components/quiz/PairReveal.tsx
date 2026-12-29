import type { PairQuestion } from "@/lib/quiz-types";

export function PairReveal({ question }: { question: PairQuestion }) {
  return (
    <div className="mt-auto grid grid-cols-[680px_minmax(0,1fr)] items-center gap-[40px]">
      <div className="flex flex-col gap-[22px]">
        <div data-testid="answer" className="answer-pop rounded-3xl bg-primary px-[28px] py-[16px] text-primary-foreground">
          <p className="font-display text-[20px] font-semibold uppercase tracking-[0.25em]">Közös szomszédos ország(ok)</p>
          <p className="font-display text-[42px] font-extrabold leading-tight">{question.answer}</p>
        </div>
        <div className="grid grid-cols-2 gap-[18px]">
          <figure className="min-w-0">
            <img src={question.celebrity.image.url} alt={question.celebrity.name} className="h-[270px] w-full rounded-2xl border-2 border-border bg-card object-contain" />
            <figcaption className="mt-[8px] rounded-xl border border-border bg-card px-[12px] py-[10px] text-center text-[25px] font-semibold leading-tight">{question.celebrity.name}</figcaption>
            <p className="mt-[8px] rounded-xl border-2 border-accent bg-card px-[12px] py-[12px] text-center text-[34px] font-extrabold leading-tight text-accent">{question.celebrity.country}</p>
          </figure>
          <figure className="min-w-0">
            <img src={question.place.image.url} alt={question.place.name} className="h-[270px] w-full rounded-2xl border-2 border-border bg-card object-contain" />
            <figcaption className="mt-[8px] rounded-xl border border-border bg-card px-[12px] py-[10px] text-center text-[25px] font-semibold leading-tight">{question.place.name}</figcaption>
            <p className="mt-[8px] rounded-xl border-2 border-accent bg-card px-[12px] py-[12px] text-center text-[34px] font-extrabold leading-tight text-accent">{question.place.country}</p>
          </figure>
        </div>
      </div>
      {question.revealMap && (
        <figure className="min-w-0">
          <img src={question.revealMap.url} alt={question.revealMap.alt} className="answer-pop h-[650px] w-full rounded-3xl border-2 border-border bg-card object-contain" />
          {question.revealMap.credit && <figcaption className="mt-[6px] text-center text-[14px] text-muted-foreground">{question.revealMap.credit.label}</figcaption>}
        </figure>
      )}
    </div>
  );
}
