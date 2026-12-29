import ebGoalScreenshot from "@/assets/ebgol.png.jpg";
import ebGoalAudio from "@/assets/ebgol.mp4";
import aranybula from "@/assets/aranybula.mp4";
import charliAudio from "@/assets/charlixcx.mp4";
import charliCover from "@/assets/charlixcx_albumcover.png";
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
import startingFromZero from "@/assets/startingfromzero.mp4";
import walesiBardok from "@/assets/walesibardok.mp4";
import { quizRevealAssets } from "./quiz-reveal-assets";
import type { Block } from "./quiz-types";

export const soundQuestionsBlock: Omit<Block, "number"> = {
  name: "Hangos kérdések",
  points: 13,
  questions: [
    {
      kind: "open",
      text: "Ki szavalja, és kinek a versét halljuk?",
      answer: "Sinkovits Imre szavalja Arany János versét.",
      answerParts: [
        {
          label: "Szavalja",
          answer: "Sinkovits Imre",
          points: "0,5 pont",
          image: quizRevealAssets.quizSinkovits,
        },
        {
          label: "A vers szerzője",
          answer: "Arany János",
          points: "0,5 pont",
          image: quizRevealAssets.quizAranyJanos,
        },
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
        {
          label: "A film címe",
          answer: "A Jó, a Rossz és a Csúf",
          points: "0,5 pont",
          image: quizRevealAssets.quizGoodBadUglyPoster,
        },
        {
          label: "A „Jó” szerepében",
          answer: "Clint Eastwood",
          points: "0,5 pont",
          image: quizRevealAssets.quizClintEastwood,
        },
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
        {
          label: "A film eredeti címe",
          answer: "Az elveszett frigyláda fosztogatói (Raiders of the Lost Ark)",
          points: "0,5 pont",
          image: quizRevealAssets.quizIndianaJones,
        },
        {
          label: "A zeneszerző",
          answer: "John Williams",
          points: "0,5 pont",
          image: quizRevealAssets.quizJohnWilliams,
        },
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
          cover: {
            url: oliviaCover,
            alt: "A You Seem Pretty Sad for a Girl So in Love albumborítója",
          },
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
};
