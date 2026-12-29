export type QuizImage = { url: string; alt: string; credit?: { label: string; url: string } };
export type QuizVideo = { url: string; label: string };
export type QuizAudio = { url: string; label: string; displayTitle?: string };
export type AnswerPart = { label: string; answer: string; points: string; image?: QuizImage };
/** One line of an answer breakdown, shown under the answer on the reveal slide. */
export type AnswerDetail = { word: string; language: string; from: string };

/** Four options, one correct. */
export type ChoiceQuestion = {
  kind: "choice";
  text: string;
  options: [string, string, string, string];
  /** Index of the correct option (0 = A, 3 = D). */
  correct: 0 | 1 | 2 | 3;
  points?: number;
  followUp?: { text: string; answer: string; points: number };
  revealNote?: { before: string; highlight: string };
  image?: QuizImage;
  video?: QuizVideo;
  hint?: string;
  stake?: 1 | 2 | 3;
  audio?: QuizAudio;
};

/** Open-ended: the answer is shown only on the reveal slide. */
export type OpenQuestion = {
  kind: "open";
  text: string;
  quote?: string;
  answer: string;
  points?: number;
  hint?: string;
  stake?: 1 | 2 | 3;
  audio?: QuizAudio;
  answerParts?: AnswerPart[];
  image?: QuizImage;
  video?: QuizVideo;
  details?: AnswerDetail[];
  /** Played full screen in the answers pass, between the question again and its answer. */
  revealVideo?: QuizVideo;
  /** Shown under the question in the answers pass instead of the written answer. */
  revealImage?: QuizImage;
  revealImageCredit?: { label: string; url: string };
};

/** Celebrity + landmark: name the countries bordering both of their countries. */
export type PairQuestion = {
  kind: "pair";
  text: string;
  celebrity: { name: string; country: string; image: QuizImage };
  place: { name: string; country: string; image: QuizImage };
  answer: string;
  revealMap?: QuizImage;
};

export type EstimateQuestion = {
  kind: "estimate";
  text: string;
  answer: string;
  image?: QuizImage;
  audio?: QuizAudio;
  scoreRanges: { exact: string; twoPoints: string; onePoint: string };
};

export type AlbumTrack = {
  letter: "A" | "B" | "C" | "D" | "E" | "F";
  songTitle: string;
  artist: string;
  album: string;
  releaseDate: string;
  releaseOrder: number;
  audio: QuizAudio;
  cover: QuizImage;
};

export type AlbumOrderQuestion = { kind: "album-order"; text: string; tracks: AlbumTrack[] };

export type ConnectionGridQuestion = {
  kind: "connection-grid";
  text: string;
  words: string[];
  numberedWords: string[];
  groups: { name: string; words: string[] }[];
  details: Record<string, string>;
};

export type WagerQuestion = { kind: "wager"; text: string; answer: string };

export type Question =
  | ChoiceQuestion
  | OpenQuestion
  | PairQuestion
  | EstimateQuestion
  | AlbumOrderQuestion
  | ConnectionGridQuestion
  | WagerQuestion;

export type Block = {
  number: string;
  name: string;
  points: number;
  questions: Question[];
  breakAfter?: boolean;
  yearRollSequence?: number[];
};
