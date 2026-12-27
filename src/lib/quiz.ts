import aotWalls from "@/assets/aot-walls.jpg.asset.json";
import atomium from "@/assets/atomium-wide.jpg.asset.json";
import capeTown from "@/assets/cape-town.jpg.asset.json";
import bran from "@/assets/bran.jpg.asset.json";
import carlsen from "@/assets/carlsen.jpg.asset.json";
import dali from "@/assets/dali.jpg.asset.json";
import doncic from "@/assets/doncic.jpg.asset.json";
import doomsdayStream from "@/assets/doomsday-stream.png.asset.json";
import gta6Poster from "@/assets/gta6-poster.jpg.asset.json";
import gta6Scene from "@/assets/gta6-scene.mp4.asset.json";
import genghis from "@/assets/genghis.jpg.asset.json";
import keanu from "@/assets/keanu.jpg.asset.json";
import mercury from "@/assets/mercury.jpg.asset.json";
import minimap from "@/assets/minimap.png.asset.json";
import petra from "@/assets/petra.jpg.asset.json";

export type QuizImage = { url: string; alt: string };
export type QuizVideo = { url: string; poster: string; label: string };
/** One line of an answer breakdown, shown under the answer on the reveal slide. */
export type AnswerDetail = { word: string; language: string; from: string };

/** Four options, one correct. */
export type ChoiceQuestion = {
  kind: "choice";
  text: string;
  options: [string, string, string, string];
  /** Index of the correct option (0 = A, 3 = D). */
  correct: 0 | 1 | 2 | 3;
  image?: QuizImage;
};

/** Open-ended: the answer is shown only on the reveal slide. */
export type OpenQuestion = {
  kind: "open";
  text: string;
  answer: string;
  image?: QuizImage;
  video?: QuizVideo;
  details?: AnswerDetail[];
};

/** Celebrity + landmark: name the countries bordering both of their countries. */
export type PairQuestion = {
  kind: "pair";
  text: string;
  celebrity: { name: string; country: string; image: QuizImage };
  place: { name: string; country: string; image: QuizImage };
  answer: string;
};

export type Question = ChoiceQuestion | OpenQuestion | PairQuestion;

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

const pairText =
  "Mely ország(ok) szomszédos(ak) a híresség szülőhazájával és a helyszín országával is?";

/** Blocks in playing order; their numbers are assigned from this order. */
const blockList: Omit<Block, "number">[] = [
  {
    name: "Feleletválasztós kérdések",
    points: 10,
    rules: ["10 kérdés", "4 válaszlehetőség", "1 helyes válasz", "Helyes válaszonként 1 pont"],
    questions: [
      {
        kind: "choice",
        text: "A dupla kiszállós (double out) dartsban melyik a legkisebb háromjegyű pontszám, amelyből nem lehet 3 nyíllal kiszállni?",
        options: ["129", "149", "159", "169"],
        correct: 2,
      },
      {
        kind: "choice",
        text: "Mi a neve annak a bolygónak Christopher Nolan Interstellar c. filmjében, ahol az idő rendkívül lassan telik a Földhöz képest?",
        options: ["Mann bolygója", "Edmunds bolygója", "Miller bolygója", "Gargantua"],
        correct: 2,
      },
      {
        kind: "choice",
        text: "Melyik producer használta fel Homelander The Boys című sorozatból származó beszédét az egyik saját albumának nyitó dalában?",
        options: ["Kanye West", "Metro Boomin", "DJ Khaled", "Dr. Dre"],
        correct: 1,
      },
      {
        kind: "choice",
        text: "Melyik streamer hihetetlenül kínos élő közvetítése terjedt el az interneten, amit az „Avengers: Doomsday” szereplőgárdájával készített?",
        options: ["IShowSpeed", "Kai Cenat", "N3on", "MrBeast"],
        correct: 1,
        image: {
          url: doomsdayStream.url,
          alt: "Az Avengers: Doomsday szereplői egy élő közvetítésen, a streamer kitakarva",
        },
      },
      {
        kind: "choice",
        text: "Melyik híresség adta össze Taylor Swiftet és Travis Kelce-t az esküvőjükön?",
        options: ["Jimmy Fallon", "Ed Sheeran", "Ryan Reynolds", "Adam Sandler"],
        correct: 3,
      },
      {
        kind: "choice",
        text: "Mi volt a neve az idei Spotify Wrapped új funkciójának, amely egy másik országból származó, hozzád hasonló zenei ízlésű felhasználóval párosított össze?",
        options: ["Sound Soulmate", "Audio Twin", "Listening Match", "Music Twin"],
        correct: 1,
      },
      {
        kind: "choice",
        text: "Melyik brit zenekarról készült 2026-ban a Don't Look Back in Anger című dokumentumfilm, amely a zenekar tagjainak újraegyesülését és visszatérő turnéját mutatja be?",
        options: ["Blur", "Oasis", "Radiohead", "Arctic Monkeys"],
        correct: 1,
      },
      {
        kind: "choice",
        text: "Az Attack on Titan c. anime világában melyik fal található a három nagy fal közül a legkülső pozícióban?",
        options: ["Wall Rose", "Wall Fritz", "Wall Sina", "Wall Maria"],
        correct: 3,
        image: { url: aotWalls.url, alt: "Három koncentrikus fal felülnézetből" },
      },
    ],
  },
  {
    name: "Celebföldrajz",
    points: 10,
    rules: ["Balra egy híresség, jobbra egy helyszín", "Melyik ország szomszédos mindkettővel?", "Feladványonként 2 pont"],
    questions: [
      {
        kind: "pair",
        text: pairText,
        celebrity: { name: "Luka Dončić", country: "Szlovénia", image: { url: doncic.url, alt: "Egy híresség portréja" } },
        place: { name: "Törcsvári („Drakula”) kastély", country: "Románia", image: { url: bran.url, alt: "Egy kastély egy erdős dombon" } },
        answer: "Magyarország",
      },
      {
        kind: "pair",
        text: pairText,
        celebrity: { name: "Salvador Dalí", country: "Spanyolország", image: { url: dali.url, alt: "Egy híresség portréja" } },
        place: { name: "Atomium, Brüsszel", country: "Belgium", image: { url: atomium.url, alt: "Egy gömbökből álló építmény" } },
        answer: "Franciaország",
      },
      {
        kind: "pair",
        text: pairText,
        celebrity: { name: "Keanu Reeves", country: "Libanon", image: { url: keanu.url, alt: "Egy híresség portréja" } },
        place: { name: "Petra", country: "Jordánia", image: { url: petra.url, alt: "Sziklába vájt épület" } },
        answer: "Szíria, Izrael",
      },
      {
        kind: "pair",
        text: pairText,
        celebrity: { name: "Magnus Carlsen", country: "Norvégia", image: { url: carlsen.url, alt: "Egy híresség portréja" } },
        place: { name: "Dzsingisz kán lovasszobra", country: "Mongólia", image: { url: genghis.url, alt: "Egy óriási lovasszobor" } },
        answer: "Oroszország",
      },
      {
        kind: "pair",
        text: pairText,
        celebrity: { name: "Freddie Mercury", country: "Tanzánia", image: { url: mercury.url, alt: "Egy híresség a színpadon" } },
        place: { name: "Fokváros", country: "Dél-afrikai Köztársaság", image: { url: capeTown.url, alt: "Egy nagyváros felhőkarcolói és kikötője felülről" } },
        answer: "Mozambik",
      },
    ],
  },
  {
    name: "Kapcsolat kör",
    points: 11,
    rules: ["A válaszok között közös kapcsolat van", "Helyes válaszonként 1 pont", "A kapcsolat megnevezése 2 pont"],
    questions: [
      {
        kind: "open",
        text: "Melyik faj csontváza – amelyet Barnum „Mr. Bones” Brown fedezett fel 1902-ben – szerepel a kitalált Jurassic Park logójában?",
        answer: "T. rex",
      },
      {
        kind: "open",
        text: "1938-ban a seattle-i Mountaineers hegymászóklub két tagja, Lloyd és Mary Anderson lett az első és második tagja egy szövetkezetnek, amely ma már egész Amerikában működtet üzleteket. Mi a neve?",
        answer: "REI",
      },
      {
        kind: "open",
        text: "Melyik író regényeiből készült a legtöbb filmadaptáció? Többek között A menekülő ember, A fűnyíróember és A remény rabjai is az ő művéből született.",
        answer: "Stephen King",
      },
      {
        kind: "open",
        text: "Amerikai énekesnő, akinek a művészneve latinosan cseng. Egyik slágere egy nyári szomorúságról szól, és ő énekli A nagy Gatsby betétdalát is. Ki ő?",
        answer: "Lana Del Rey",
      },
      {
        kind: "open",
        text: "Hogy hívják Jázmin hercegnő tigrisét a Disney Aladdinjában?",
        answer: "Rajah",
      },
      {
        kind: "open",
        text: "A jelenet alatt szóló dalt játszó zenekarnak melyik a legtöbbször meghallgatott száma Spotifyon? (~2 milliárd lejátszással)",
        answer: "Sultans of Swing",
        video: { url: gta6Scene.url, poster: gta6Poster.url, label: "Jelenet a GTA 6-ból" },
      },
      {
        kind: "open",
        text: "Mi a kapcsolat az előző 6 válasz között?",
        answer: "„Király” különböző nyelveken",
        details: [
          { word: "Rex", language: "latin", from: "T. rex" },
          { word: "Rei", language: "portugál", from: "REI" },
          { word: "King", language: "angol", from: "Stephen King" },
          { word: "Rey", language: "spanyol", from: "Lana Del Rey" },
          { word: "Rajah", language: "hindi", from: "Rajah" },
          { word: "Sultan", language: "arab", from: "Sultans of Swing" },
        ],
      },
    ],
  },
  {
    name: "Általános kérdések",
    points: 10,
    rules: ["Nyílt végű kérdések", "Helyes válaszonként 1 pont"],
    questions: [
      {
        kind: "open",
        text: "Melyik játék minimapja látható a képen?",
        answer: "GTA IV",
        image: { url: minimap.url, alt: "Egy játék kör alakú minimapja" },
      },
      {
        kind: "open",
        text: "Az Office amerikai változata 2005-ben indult az NBC-n. Melyik pennsylvaniai városban játszódik a sorozat?",
        answer: "Scranton",
      },
      {
        kind: "open",
        text: "A Better Call Saul fekete-fehér jeleneteiben Saul Goodman Gene Takavic álnéven bujkál Omahában. Melyik üzletlánc egyik boltját vezeti?",
        answer: "Cinnabon",
      },
      {
        kind: "open",
        text: "Melyik magyar úszó nyerte a legtöbb olimpiai aranyérmet?",
        answer: "Egerszegi Krisztina (5 arany)",
      },
      {
        kind: "open",
        text: "A One Piece-ben mi Luffy ördöggyümölcsének valódi neve, amelyet a Világkormány évszázadokon át Gomu Gomu no Mi néven rejtegetett?",
        answer: "Hito Hito no Mi, Nika modell",
      },
      {
        kind: "open",
        text: "Mit üzen a szerver a 418-as HTTP státuszkóddal?",
        answer: "„I'm a teapot” – Teáskanna vagyok",
      },
      {
        kind: "open",
        text: "Melyik állat ujjlenyomata hasonlít annyira az emberére, hogy még mikroszkóp alatt is alig lehet megkülönböztetni tőle?",
        answer: "Koala",
      },
      {
        kind: "open",
        text: "Melyik rapper kapott elsőként zenei Pulitzer-díjat, 2018-ban?",
        answer: "Kendrick Lamar (DAMN.)",
      },
    ],
  },
];

export const blocks: Block[] = blockList.map((block, i) => ({
  ...block,
  number: String(i + 1).padStart(2, "0"),
}));

export type Slide =
  | { kind: "title" }
  | { kind: "block"; block: Block }
  | { kind: "answers"; block: Block }
  | { kind: "video"; block: Block; video: QuizVideo }
  | { kind: "question"; block: Block; question: Question; index: number; reveal: boolean };

/**
 * Each block: intro, every question, a divider, then every question again with the answer shown.
 * A question with a video gets the video on a slide of its own right before it, in the first pass only.
 */
export function buildSlides(source: Block[]): Slide[] {
  const slides: Slide[] = [{ kind: "title" }];
  for (const block of source) {
    slides.push({ kind: "block", block });
    block.questions.forEach((question, index) => {
      if (question.kind === "open" && question.video) {
        slides.push({ kind: "video", block, video: question.video });
      }
      slides.push({ kind: "question", block, question, index, reveal: false });
    });
    slides.push({ kind: "answers", block });
    block.questions.forEach((question, index) => {
      slides.push({ kind: "question", block, question, index, reveal: true });
    });
  }
  return slides;
}
