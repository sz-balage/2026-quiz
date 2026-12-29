import deutschPost from "@/assets/deutsch-post.png";
import ebGoalScreenshot from "@/assets/ebgol.png.jpg";
import { connectionGridBlock } from "./quiz-connection-grid";
import { throwbackBlock } from "./quiz-throwback";
import { quizRevealAssets } from "./quiz-reveal-assets";
import ebGoalAudio from "@/assets/ebgol.mp4";
import aLot from "@/assets/a_lot.mp4";
import aranybula from "@/assets/aranybula.mp4";
import charliAudio from "@/assets/charlixcx.mp4";
import charliCover from "@/assets/charlixcx_albumcover.png";
import kosaQuote from "@/assets/kosa-quote.mp4";
import lazarQuote from "@/assets/lazar-quote.mp4";
import donToliverAudio from "@/assets/dontoliver.mp4";
import donToliverCover from "@/assets/dontoliver_albumcover.jpg";
import drakeAudio from "@/assets/drake.mp4";
import drakeCover from "@/assets/drake_albumcover.jpg";
import fontainesAudio from "@/assets/fontainesdc.mp4";
import fontainesCover from "@/assets/fontainesdc_albumcover.jpg";
import gta6AlbumCover from "@/assets/gta6_albumcover.jpg";
import gta6Audio from "@/assets/flowerinahurricane.mp4";
import goodBadUglyAudio from "@/assets/joarusszesacsuf.mp4";
import indianaJonesAudio from "@/assets/indianajones.mp4";
import oliviaAudio from "@/assets/oliviarodrigo.mp4";
import oliviaCover from "@/assets/oliviarodrigo_albumcover.png";
import pocsQuote from "@/assets/pocs-quote.mp4";
import orbanImage from "@/assets/orban.jpg";
import rendszerbontoImage from "@/assets/rendszerbonto.jpeg";
import startingFromZero from "@/assets/startingfromzero.mp4";
import trumpQuote from "@/assets/trump-quote.mp4";
import gyongyhajuImage from "@/assets/gyongyhaju.jpg";
import utahJazzImage from "@/assets/utahjazz.jpg";
import walesiBardok from "@/assets/walesibardok.mp4";
import agiaTriada from "@/assets/agia-triada.jpg";
import aotWalls from "@/assets/aot-walls.jpg";
import atomium from "@/assets/atomium-wide.jpg";
import capeTown from "@/assets/cape-town.jpg";
import bran from "@/assets/bran.jpg";
import carlsen from "@/assets/carlsen.jpg";
import dali from "@/assets/dali.jpg";
import doncic from "@/assets/doncic.jpg";
import doomsdayStream from "@/assets/doomsday-stream.webp";
import gta6Scene from "@/assets/gta6-scene.mp4";
import genghis from "@/assets/genghis.jpg";
import houdini from "@/assets/houdini.jpg";
import kimJongIl from "@/assets/kim-jong-il.jpg";
import machuPicchu from "@/assets/machu-picchu.jpg";
import maduro from "@/assets/maduro.jpg";
import keanu from "@/assets/keanu.jpg";
import mercury from "@/assets/mercury.jpg";
import minimap from "@/assets/minimap.png";
import petra from "@/assets/petra.jpg";
import ritaOra from "@/assets/rita-ora.jpg";
import saintPetersburg from "@/assets/peterhof.png";
import sunnyBeach from "@/assets/sunny-beach-aerial.png";
import tesla from "@/assets/tesla.jpg";
import vittoriano from "@/assets/vittoriano.jpg";

import type { Block } from "./quiz-types";
export type { AlbumOrderQuestion, AlbumTrack, AnswerDetail, AnswerPart, Block, ChoiceQuestion, EstimateQuestion, OpenQuestion, PairQuestion, Question, QuizAudio, QuizImage, QuizVideo, WagerQuestion } from "./quiz-types";

export const quizTitle = "Szilveszteri Kvíz 2026";

const pairText = "Mely ország(ok) szomszédos(ak) a híresség szülőhazájával és a helyszín országával is?";

const blockList: Omit<Block, "number">[] = [
  {
    name: "Feleletválasztós kérdések",
    points: 10,
    questions: [
      {
        kind: "choice",
        text: "A dupla kiszállós (double out) dartsban melyik a legkisebb háromjegyű pontszám, amelyből nem lehet 3 nyíllal kiszállni?",
        options: ["129", "149", "169", "159"],
        correct: 3,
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
          url: doomsdayStream,
          alt: "Az Avengers: Doomsday szereplői egy élő közvetítésen, a streamer kitakarva",
        },
      },
      {
        kind: "choice",
        text: "Melyik híresség adta össze Taylor Swiftet és Travis Kelce-t az esküvőjükön?",
        options: ["Adam Sandler", "Ed Sheeran", "Ryan Reynolds", "Jimmy Fallon"],
        correct: 0,
      },
      {
        kind: "choice",
        text: "Mi volt a neve az idei Spotify Wrapped új funkciójának, amely egy másik országból származó, hozzád hasonló zenei ízlésű felhasználóval párosított össze?",
        options: ["Audio Twin", "Sound Soulmate", "Listening Match", "Music Twin"],
        correct: 0,
      },
      {
        kind: "choice",
        text: "Melyik brit zenekarról készült 2026-ban a Don't Look Back in Anger című dokumentumfilm, amely a zenekar tagjainak újraegyesülését és visszatérő turnéját mutatja be?",
        options: ["Blur", "Radiohead", "Oasis", "Arctic Monkeys"],
        correct: 2,
      },
      {
        kind: "choice",
        text: "Az Attack on Titan c. anime világában melyik fal található a három nagy fal közül a legkülső pozícióban?",
        options: ["Wall Rose", "Wall Fritz", "Wall Sina", "Wall Maria"],
        correct: 3,
        image: { url: aotWalls, alt: "Három koncentrikus fal felülnézetből" },
      },
      {
        kind: "choice",
        text: "Milyen második leleplezés vezetett Jensen Huang lemondásához 2026. november 12-én?",
        options: ["Az amerikai tőzsdefelügyelet (SEC) bennfentes kereskedelemmel kapcsolatos vizsgálata", "Egy cégen belüli, közvetlen beosztottjával folytatott, eltitkolt viszonyról szóló beszámolók", "Egy kiszivárgott e-mail, amely az Nvidia székhelyének külföldre költöztetését tervezte", "Egy csoportos per a hibás Blackwell AI szerverchipek miatt"],
        correct: 1,
      },
      {
        kind: "choice",
        text: "Melyik legendás magyar zenekar két egykori tagja (zeneszerzőként és szövegíróként) jegyzi az István, a király rockoperát?",
        options: ["Omega", "P. Mobil", "Locomotiv GT", "Illés"], correct: 3,
        revealNote: { before: "Szörényi Levente · ", highlight: "Bródy János" },
      },
    ],
  },
  {
    name: "Celebföldrajz",
    points: 10,
    questions: [
      {
        kind: "pair",
        text: pairText,
        celebrity: { name: "Luka Dončić", country: "Szlovénia", image: { url: doncic, alt: "Egy híresség portréja" } },
        place: { name: "Törcsvári („Drakula”) kastély", country: "Románia", image: { url: bran, alt: "Egy kastély egy erdős dombon" } },
        answer: "Magyarország",
        revealMap: quizRevealAssets.celebfoldrajz01,
      },
      {
        kind: "pair",
        text: pairText,
        celebrity: { name: "Salvador Dalí", country: "Spanyolország", image: { url: dali, alt: "Egy híresség portréja" } },
        place: { name: "Atomium, Brüsszel", country: "Belgium", image: { url: atomium, alt: "Egy gömbökből álló építmény" } },
        answer: "Franciaország",
        revealMap: quizRevealAssets.celebfoldrajz02,
      },
      {
        kind: "pair",
        text: pairText,
        celebrity: { name: "Keanu Reeves", country: "Libanon", image: { url: keanu, alt: "Egy híresség portréja" } },
        place: { name: "Petra", country: "Jordánia", image: { url: petra, alt: "Sziklába vájt épület" } },
        answer: "Szíria, Izrael",
        revealMap: quizRevealAssets.celebfoldrajz03,
      },
      {
        kind: "pair",
        text: pairText,
        celebrity: { name: "Magnus Carlsen", country: "Norvégia", image: { url: carlsen, alt: "Egy híresség portréja" } },
        place: { name: "Dzsingisz kán lovasszobra", country: "Mongólia", image: { url: genghis, alt: "Egy óriási lovasszobor" } },
        answer: "Oroszország",
        revealMap: quizRevealAssets.celebfoldrajz04,
      },
      {
        kind: "pair",
        text: pairText,
        celebrity: { name: "Freddie Mercury", country: "Tanzánia", image: { url: mercury, alt: "Egy híresség a színpadon" } },
        place: { name: "Fokváros", country: "Dél-afrikai Köztársaság", image: { url: capeTown, alt: "Egy nagyváros felhőkarcolói és kikötője felülről" } },
        answer: "Mozambik",
        revealMap: quizRevealAssets.celebfoldrajz05,
      },
      {
        kind: "pair",
        text: pairText,
        celebrity: { name: "Nikola Tesla", country: "Horvátország", image: { url: tesla, alt: "Egy híresség portréja" } },
        place: { name: "Il Vittoriano (Viktor Emánuel-emlékmű)", country: "Olaszország", image: { url: vittoriano, alt: "Egy fehér márvány emlékmű oszlopsorral" } },
        answer: "Szlovénia",
        revealMap: quizRevealAssets.celebfoldrajz06,
      },
      {
        kind: "pair",
        text: pairText,
        celebrity: { name: "Kim Dzsongil", country: "Észak-Korea", image: { url: kimJongIl, alt: "Egy híresség portréja" } },
        place: { name: "Szentpétervár", country: "Oroszország", image: { url: saintPetersburg, alt: "Egy sárga palota aranyszobros szökőkútsorral" } },
        answer: "Kína",
        revealMap: quizRevealAssets.celebfoldrajz07,
      },
      {
        kind: "pair",
        text: pairText,
        celebrity: { name: "Nicolás Maduro", country: "Venezuela", image: { url: maduro, alt: "Egy híresség portréja" } },
        place: { name: "Machu Picchu", country: "Peru", image: { url: machuPicchu, alt: "Romváros egy hegygerincen" } },
        answer: "Kolumbia, Brazília",
        revealMap: quizRevealAssets.celebfoldrajz08,
      },
      {
        kind: "pair",
        text: pairText,
        celebrity: { name: "Rita Ora", country: "Koszovó", image: { url: ritaOra, alt: "Egy híresség portréja" } },
        place: { name: "Szentháromság-kolostor (Agia Triada)", country: "Görögország", image: { url: agiaTriada, alt: "Kolostor egy sziklaszirt tetején" } },
        answer: "Albánia, Észak-Macedónia",
        revealMap: quizRevealAssets.celebfoldrajz09,
      },
      {
        kind: "pair",
        text: pairText,
        celebrity: { name: "Harry Houdini", country: "Magyarország", image: { url: houdini, alt: "Egy híresség portréja" } },
        place: { name: "Napospart (Sunny Beach)", country: "Bulgária", image: { url: sunnyBeach, alt: "Tengerparti üdülőváros szállodái és strandja felülről" } },
        answer: "Románia, Szerbia",
        revealMap: quizRevealAssets.celebfoldrajz10,
      },
    ],
  },
  {
    name: "Politikusok mondatai",
    points: 10,
    questions: [
      {
        kind: "open",
        text: "Ki mondta?",
        quote: "„Ilyen mellbőséggel kételkedek benne, hogy valaki kiskorú.”",
        answer: "Pócs János",
        revealVideo: { url: pocsQuote, label: "Videó az elhangzott mondatról" },
      },
      {
        kind: "open",
        text: "Ki mondta?",
        quote: "„Megeszik a kutyákat, megeszik a macskákat…”",
        answer: "Donald Trump",
        revealVideo: { url: trumpQuote, label: "Videó az elhangzott mondatról" },
      },
      {
        kind: "open",
        text: "Ki mondta?",
        quote: "„Aki erre nem képes, akinek nincs semmije, az annyit is ér.”",
        answer: "Lázár János",
        revealVideo: { url: lazarQuote, label: "Videó az elhangzott mondatról" },
      },
      {
        kind: "open",
        text: "Ki mondta?",
        quote: "„Ennyi.”",
        answer: "Deutsch Tamás",
        revealImage: { url: deutschPost, alt: "Deutsch Tamás Facebook-posztja: „Ennyi.”" },
      },
      {
        kind: "open",
        text: "Ki mondta?",
        quote: "„Próbálja ki, aki nem hisz nekem, igyon meg egy üveg kólát, ki fogja böfögni.”",
        answer: "Kósa Lajos",
        revealVideo: { url: kosaQuote, label: "Videó az elhangzott mondatról" },
      },
    ],
  },
  {
    name: "Kapcsolat kör",
    points: 8,
    questions: [
      {
        kind: "open",
        text: "Melyik faj csontváza – amelyet Barnum „Mr. Bones” Brown fedezett fel 1902-ben – szerepel a kitalált Jurassic Park logójában?",
        answer: "T. rex",
        revealImage: quizRevealAssets.quizTrex,
      },
      {
        kind: "open",
        text: "1938-ban a seattle-i Mountaineers hegymászóklub két tagja, Lloyd és Mary Anderson lett az első és második tagja egy szövetkezetnek, amely ma már egész Amerikában működtet üzleteket. Mi a neve?",
        answer: "REI (Recreational Equipment, Inc.)",
        revealImage: quizRevealAssets.quizRei,
      },
      {
        kind: "open",
        text: "Melyik író regényeiből készült a legtöbb filmadaptáció? Többek között A menekülő ember, A fűnyíróember és A remény rabjai is az ő művéből született.",
        answer: "Stephen King",
        revealImage: quizRevealAssets.quizStephenKing,
      },
      {
        kind: "open",
        text: "Amerikai énekesnő, akinek a művészneve latinosan cseng. Egyik slágere egy nyári szomorúságról szól, és ő énekli A nagy Gatsby betétdalát is. Ki ő?",
        answer: "Lana Del Rey",
        revealImage: quizRevealAssets.quizLana,
      },
      {
        kind: "open",
        text: "Hogy hívják Jázmin hercegnő tigrisét a Disney Aladdinjában?",
        answer: "Rajah",
        revealImage: quizRevealAssets.quizRajah,
      },
      {
        kind: "open",
        text: "A jelenet alatt szóló dalt játszó zenekarnak melyik a legtöbbször meghallgatott száma Spotifyon? (~2 milliárd lejátszással)",
        answer: "Sultans of Swing",
        revealImage: quizRevealAssets.quizSultansCover,
        video: { url: gta6Scene, label: "Jelenet a GTA 6-ból" },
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
    points: 8,
    questions: [
      {
        kind: "open",
        text: "Melyik játék minimapja látható a képen?",
        answer: "GTA IV",
        image: { url: minimap, alt: "Egy játék kör alakú minimapja" },
      },
      {
        kind: "open",
        text: "Az Office amerikai változata 2005-ben indult az NBC-n. Melyik pennsylvaniai városban játszódik a sorozat?",
        answer: "Scranton",
        revealImage: quizRevealAssets.quizScranton,
      },
      {
        kind: "open",
        text: "A Better Call Saul fekete-fehér jeleneteiben Saul Goodman Gene Takavic álnéven bujkál Omahában. Melyik üzletlánc egyik boltját vezeti?",
        answer: "Cinnabon",
        revealImage: quizRevealAssets.quizCinnabon,
      },
      {
        kind: "open",
        text: "Melyik magyar úszó nyerte a legtöbb olimpiai aranyérmet?",
        answer: "Egerszegi Krisztina (5 arany)",
        revealImage: quizRevealAssets.quizEgerszegi,
      },
      {
        kind: "open",
        text: "Melyik állat ujjlenyomata hasonlít annyira az emberére, hogy még mikroszkóp alatt is alig lehet megkülönböztetni tőle?",
        answer: "Koala",
        revealImage: quizRevealAssets.quizKoala,
      },
      {
        kind: "open",
        text: "Ki volt a legfiatalabb játékos, aki valaha elnyerte az NBA legértékesebb játékosának (MVP) járó díjat?",
        answer: "Derrick Rose",
        revealImage: quizRevealAssets.quizDerrickRose,
      },
      {
        kind: "open",
        text: "Ki volt az az előadó, aki a Fortnite történetének első élő koncertjét adta a játékban?",
        answer: "Marshmello (2019)",
        revealImage: quizRevealAssets.quizMarshmello,
      },
      {
        kind: "open",
        text: "A Spotify éves listáját az End of Beginning című dal vezette. A dal előadója színészként is ismert. Melyik népszerű, 2016-ban indult sorozatban játszott?",
        answer: "Stranger Things",
        revealImage: quizRevealAssets.quizStrangerThings,
      },
    ],
  },
  {
    name: "Tippelős kör",
    points: 15,
    questions: [
      {
        kind: "estimate",
        text: "Hányszor hangzik el az „a lot” kifejezés 21 Savage „a lot” című számában?",
        answer: "49 alkalommal",
        audio: {
          url: aLot,
          label: "Részlet a 21 Savage „a lot” című számából",
        },
        scoreRanges: { exact: "49", twoPoints: "47–51", onePoint: "40–58" },
      },
      {
        kind: "estimate",
        text: "Hány napja született Orbán Viktor?",
        answer: "23 225 napja",
        image: { url: orbanImage, alt: "Orbán Viktor" },
        scoreRanges: { exact: "23 225", twoPoints: "23 125–23 325", onePoint: "22 725–23 725" },
      },
      {
        kind: "estimate",
        text: "Mennyi a legkevesebb pont, amit egy csapat valaha szerzett egy NBA-döntő mérkőzésén?",
        answer: "54 pont (Utah Jazz, 1998)",
        image: { url: utahJazzImage, alt: "Utah Jazz" },
        scoreRanges: { exact: "54", twoPoints: "52–56", onePoint: "44–64" },
      },
      {
        kind: "estimate",
        text: "Legalább hány dollár kártérítést követelt Presser Gábor Kanye Westtől a Gyöngyhajú lány engedély nélküli felhasználása miatt?",
        answer: "2 500 000 dollárt",
        image: { url: gyongyhajuImage, alt: "Az Omega Gyöngyhajú lány című lemeze" },
        scoreRanges: {
          exact: "2 500 000 $",
          twoPoints: "2 375 000–2 625 000 $",
          onePoint: "2 000 000–3 000 000 $",
        },
      },
      {
        kind: "estimate",
        text: "Hány zenei fellépés szerepelt a 2026. április 10-i Rendszerbontó Nagykoncert programjában a Hősök terén?",
        answer: "52 fellépés",
        image: { url: rendszerbontoImage, alt: "A Rendszerbontó Nagykoncert plakátja" },
        scoreRanges: { exact: "52", twoPoints: "50–54", onePoint: "42–62" },
      },
    ],
  },
  {
    name: "Stay Positive",
    points: 6,
    questions: [
      {
        kind: "choice",
        hint: "Lobogó",
        stake: 1,
        text: "Melyik ország zászlaja egyszínű zöld, közepén egy nagy piros körrel?",
        options: ["Algéria", "Zaire", "Japán", "Banglades"],
        correct: 3,
      },
      {
        kind: "choice",
        hint: "Vallás",
        stake: 2,
        text: "Az alábbi diktátorok közül melyik nem volt ateista?",
        options: ["Joszif Sztálin", "Mao Ce-tung", "Adolf Hitler", "Mindhárom ateista volt"],
        correct: 2,
      },
      {
        kind: "open",
        hint: "Gender",
        stake: 3,
        text: "Melyik az egyetlen olyan olimpiai sportág, amelyben a nők és a férfiak egyéni szinten is közvetlenül egymás ellen versenyeznek?",
        answer: "Lovaglás",
      },
    ],
  },
  {
    name: "Hangos kérdések",
    points: 13,
    questions: [
      {
        kind: "open",
        text: "Ki szavalja, és kinek a versét halljuk?",
        answer: "Sinkovits Imre szavalja Arany János versét.",
        answerParts: [
          { label: "Szavalja", answer: "Sinkovits Imre", points: "0,5 pont", image: quizRevealAssets.quizSinkovits },
          { label: "A vers szerzője", answer: "Arany János", points: "0,5 pont", image: quizRevealAssets.quizAranyJanos },
        ],
        audio: { url: walesiBardok, label: "A walesi bárdok versrészlete" },
      },
      {
        kind: "choice",
        text: "Első rész: Mikor adták ki a dalban is említett, a magyar nemesség jogait először rögzítő okiratot?",
        options: ["1456", "1000", "1222", "1526"],
        correct: 2,
        points: 0.5,
        followUp: {
          text: "Hány alkalommal töltötte meg a youtuber páros az MVM Dome-ot a 2026 tavaszi koncertsorozat során?",
          answer: "7 alkalommal",
          points: 0.5,
        },
        audio: { url: aranybula, label: "Részlet az Aranybula című dalból" },
      },
      {
        kind: "choice",
        text: "A dal énekese, Michael McDonald melyik zenekarban szerepelt az 1970-es és 1980-as években?",
        options: [
          "Derek and the Dominos",
          "The Doobie Brothers",
          "Creedence Clearwater Revival",
          "KC and the Sunshine Band",
        ],
        correct: 1,
        points: 1,
        audio: { url: startingFromZero, label: "Részlet a Starting from Zero című dalból" },
      },
      {
        kind: "open",
        text: "Mi a film címe, és ki alakította benne a „Jó” karaktert?",
        answer: "A Jó, a Rossz és a Csúf; Clint Eastwood.",
        answerParts: [
          { label: "A film címe", answer: "A Jó, a Rossz és a Csúf", points: "0,5 pont", image: quizRevealAssets.quizGoodBadUglyPoster },
          { label: "A „Jó” szerepében", answer: "Clint Eastwood", points: "0,5 pont", image: quizRevealAssets.quizClintEastwood },
        ],
        audio: { url: goodBadUglyAudio, label: "Részlet A Jó, a Rossz és a Csúf filmzenéjéből" },
      },
      {
        kind: "open",
        text: "A most hallott gólt ki ellen, melyik tornán és melyik évben lőtte a magyar válogatott?",
        answer: "Skócia ellen, az Eb-n, 2024-ben.",
        revealImage: { url: ebGoalScreenshot, alt: "Képkocka a magyar–skót mérkőzés góljáról" },
        answerParts: [
          { label: "Ellenfél", answer: "Skócia", points: "1 pont" },
          { label: "Torna és évszám", answer: "Eb, 2024", points: "1 pont" },
        ],
        audio: { url: ebGoalAudio, label: "Gólrészlet a 2024-es labdarúgó-Európa-bajnokságról" },
      },
      {
        kind: "open",
        text: "Mi az eredeti címe annak a filmnek, amiben először megjelent az előbb hallott filmzene? Ki a filmzene szerzője?",
        answer: "Az elveszett frigyláda fosztogatói (Raiders of the Lost Ark); John Williams.",
        answerParts: [
          { label: "A film eredeti címe", answer: "Az elveszett frigyláda fosztogatói (Raiders of the Lost Ark)", points: "0,5 pont", image: quizRevealAssets.quizIndianaJones },
          { label: "A zeneszerző", answer: "John Williams", points: "0,5 pont", image: quizRevealAssets.quizJohnWilliams },
        ],
        audio: { url: indianaJonesAudio, label: "Részlet az Indiana Jones filmzenéjéből" },
      },
      {
        kind: "album-order",
        text: "Az A–F jelű dalrészletek hat 2026-os albumról szólnak. Tegyétek az albumokat megjelenés szerint időrendbe, majd nevezzétek meg az előadót és az album címét!",
        tracks: [
          {
            letter: "A",
            songTitle: "Japan",
            artist: "Fontaines D.C.",
            album: "Dopamine Chamber",
            releaseDate: "2026. október 12.",
            releaseOrder: 4,
            audio: { url: fontainesAudio, label: "A betűjelű dalrészlet" },
            cover: { url: fontainesCover, alt: "A Dopamine Chamber albumborítója" },
          },
          {
            letter: "B",
            songTitle: "Whisper My Name",
            artist: "Drake",
            album: "ICEMAN",
            releaseDate: "2026. május 15.",
            releaseOrder: 1,
            audio: { url: drakeAudio, label: "B betűjelű dalrészlet" },
            cover: { url: drakeCover, alt: "Az ICEMAN albumborítója" },
          },
          {
            letter: "C",
            songTitle: "Vogue",
            artist: "Don Toliver",
            album: "NITROUS",
            releaseDate: "2026. december 4.",
            releaseOrder: 6,
            audio: { url: donToliverAudio, label: "C betűjelű dalrészlet" },
            cover: { url: donToliverCover, alt: "A NITROUS albumborítója" },
          },
          {
            letter: "D",
            songTitle: "The Cure",
            artist: "Olivia Rodrigo",
            album: "You Seem Pretty Sad for a Girl So in Love",
            releaseDate: "2026. június 12.",
            releaseOrder: 2,
            audio: { url: oliviaAudio, label: "D betűjelű dalrészlet" },
            cover: { url: oliviaCover, alt: "A You Seem Pretty Sad for a Girl So in Love albumborítója" },
          },
          {
            letter: "E",
            songTitle: "SS26",
            artist: "Charli XCX",
            album: "Music, Fashion, Film",
            releaseDate: "2026. július 24.",
            releaseOrder: 3,
            audio: { url: charliAudio, label: "E betűjelű dalrészlet" },
            cover: { url: charliCover, alt: "A Music, Fashion, Film albumborítója" },
          },
          {
            letter: "F",
            songTitle: "Flower In A Hurricane",
            artist: "Grand Theft Auto VI",
            album: "Grand Theft Auto VI: The Album",
            releaseDate: "2026. november 20.",
            releaseOrder: 5,
            audio: { url: gta6Audio, label: "F betűjelű dalrészlet" },
            cover: { url: gta6AlbumCover, alt: "A Grand Theft Auto VI: The Album borítóképe" },
          },
        ],
      },
    ],
  },
  connectionGridBlock,
  throwbackBlock,
  {
    name: "Záró bónuszkérdés",
    points: 2,
    questions: [
      {
        kind: "wager",
        text: "A 2026-os országgyűlési választás után hány nő szerzett mandátumot az új Országgyűlésben?",
        answer: "54 nő.",
      },
    ],
  },
];
export const blocks: Block[] = blockList.map((block, i) => ({ ...block, number: String(i + 1).padStart(2, "0") }));
export { buildSlides, type Slide } from "./quiz-slides";
