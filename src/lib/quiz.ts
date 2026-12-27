import doomsdayStream from "@/assets/doomsday-stream.png.asset.json";

export type Question = {
  text: string;
  options: [string, string, string, string];
  /** Index of the correct option (0 = A, 3 = D). */
  correct: 0 | 1 | 2 | 3;
  image?: { url: string; alt: string };
};

export type Block = {
  number: string;
  name: string;
  points: number;
  rules: string[];
  questions: Question[];
};

export const quizTitle = "Szilveszteri Kvíz 2026";

export const gameRules = [
  "Egymást követő feladatblokkok",
  "Minden blokk végén jönnek a helyes válaszok",
  "Összesen 100 megszerezhető pont",
  "Döntetlennél végső tipp dönt",
];

export const blocks: Block[] = [
  {
    number: "01",
    name: "Feleletválasztós kérdések",
    points: 10,
    rules: ["10 kérdés", "4 válaszlehetőség", "1 helyes válasz", "Helyes válaszonként 1 pont"],
    questions: [
      {
        text: "A dupla kiszállós (double out) dartsban melyik a legkisebb háromjegyű pontszám, amelyből nem lehet 3 nyíllal kiszállni?",
        options: ["129", "149", "159", "169"],
        correct: 2,
      },
      {
        text: "Mi a neve annak a bolygónak Christopher Nolan Interstellar c. filmjében, ahol az idő rendkívül lassan telik a Földhöz képest?",
        options: ["Mann bolygója", "Edmunds bolygója", "Miller bolygója", "Gargantua"],
        correct: 2,
      },
      {
        text: "Melyik producer használta fel Homelander The Boys című sorozatból származó beszédét az egyik saját albumának nyitányában?",
        options: ["Kanye West", "Metro Boomin", "DJ Khaled", "Dr. Dre"],
        correct: 1,
      },
      {
        text: "Melyik streamer hihetetlenül kínos élő közvetítése terjedt el az interneten, amit az „Avengers: Doomsday” szereplőgárdájával készített?",
        options: ["IShowSpeed", "Kai Cenat", "N3on", "MrBeast"],
        correct: 1,
        image: {
          url: doomsdayStream.url,
          alt: "Az Avengers: Doomsday szereplői egy élő közvetítésen, a streamer kitakarva",
        },
      },
      {
        text: "Melyik híresség adta össze Taylor Swiftet és Travis Kelce-t az esküvőjükön?",
        options: ["Jimmy Fallon", "Ed Sheeran", "Ryan Reynolds", "Adam Sandler"],
        correct: 3,
      },
      {
        text: "Mi volt a neve az idei Spotify Wrapped új funkciójának, amely egy másik országból származó, hozzád hasonló zenei ízlésű felhasználóval párosított össze?",
        options: ["Sound Soulmate", "Audio Twin", "Listening Match", "Music Twin"],
        correct: 1,
      },
      {
        text: "Melyik brit zenekarról készült 2026-ban a Don't Look Back in Anger című dokumentumfilm, amely a zenekar tagjainak újraegyesülését és visszatérő turnéját mutatja be?",
        options: ["Blur", "Oasis", "Radiohead", "Arctic Monkeys"],
        correct: 1,
      },
    ],
  },
];

export type Slide =
  | { kind: "title" }
  | { kind: "block"; block: Block }
  | { kind: "answers"; block: Block }
  | { kind: "question"; block: Block; question: Question; index: number; reveal: boolean };

/** Each block: intro, every question, a divider, then every question again with the answer shown. */
export function buildSlides(source: Block[]): Slide[] {
  const slides: Slide[] = [{ kind: "title" }];
  for (const block of source) {
    slides.push({ kind: "block", block });
    block.questions.forEach((question, index) => {
      slides.push({ kind: "question", block, question, index, reveal: false });
    });
    slides.push({ kind: "answers", block });
    block.questions.forEach((question, index) => {
      slides.push({ kind: "question", block, question, index, reveal: true });
    });
  }
  return slides;
}
