import type { Block, Question, QuizAudio, QuizVideo } from "./quiz-types";

export type Slide =
  | { kind: "title" }
  | { kind: "break" }
  | { kind: "year-roll"; fromYear: number; toYear: number }
  | { kind: "results" }
  | { kind: "block"; block: Block }
  | { kind: "answers"; block: Block }
  | { kind: "video"; block: Block; video: QuizVideo }
  | { kind: "audio"; block: Block; audio: QuizAudio }
  | { kind: "hint"; block: Block; hint: string; stake: 1 | 2 | 3 }
  | { kind: "question"; block: Block; question: Question; index: number; reveal: boolean };

/** Derive every intro, media, question, answer, and hint slide from quiz data. */
export function buildSlides(source: Block[]): Slide[] {
  const slides: Slide[] = [{ kind: "title" }];
  for (const block of source) {
    slides.push({ kind: "block", block });
    const introFromYear = block.yearRollSequence?.[0];
    const introToYear = block.yearRollSequence?.[1];
    if (introFromYear !== undefined && introToYear !== undefined) {
      slides.push({ kind: "year-roll", fromYear: introFromYear, toYear: introToYear });
    }
    block.questions.forEach((question, index) => {
      if ((question.kind === "choice" || question.kind === "open") && question.hint && question.stake) {
        slides.push({ kind: "hint", block, hint: question.hint, stake: question.stake });
      }
      if (
        (question.kind === "choice" || question.kind === "open" || question.kind === "estimate") &&
        question.audio
      ) {
        slides.push({ kind: "audio", block, audio: question.audio });
      }
      if ((question.kind === "open" || question.kind === "choice") && question.video) {
        slides.push({ kind: "video", block, video: question.video });
      }
      slides.push({ kind: "question", block, question, index, reveal: false });
      const fromYear = block.yearRollSequence?.[index + 1];
      const toYear = block.yearRollSequence?.[index + 2];
      if (fromYear !== undefined && toYear !== undefined) {
        slides.push({ kind: "year-roll", fromYear, toYear });
      }
    });
    slides.push({ kind: "answers", block });
    block.questions.forEach((question, index) => {
      if (question.kind === "open" && question.revealVideo) {
        slides.push({ kind: "question", block, question, index, reveal: false });
        slides.push({ kind: "video", block, video: question.revealVideo });
      }
      slides.push({ kind: "question", block, question, index, reveal: true });
    });
    if (block.breakAfter) slides.push({ kind: "break" });
  }
  slides.push({ kind: "results" });
  return slides;
}
