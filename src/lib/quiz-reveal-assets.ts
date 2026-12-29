import quizAranyJanos from "@/assets/quiz-arany-janos.jpg";
import quizCinnabon from "@/assets/quiz-cinnabon-user.png";
import quizClintEastwood from "@/assets/quiz-clint-eastwood-user.png";
import quizDerrickRose from "@/assets/quiz-derrick-rose.jpg";
import quizEgerszegi from "@/assets/quiz-egerszegi-user.png";
import quizIndianaJones from "@/assets/quiz-indiana-jones-user.png";
import quizGoodBadUglyPoster from "@/assets/quiz-good-bad-ugly-poster-user.png";
import quizJohnWilliams from "@/assets/quiz-john-williams.jpg";
import quizKoala from "@/assets/quiz-koala.jpg";
import quizLana from "@/assets/quiz-lana-del-rey.jpg";
import quizMarshmello from "@/assets/quiz-marshmello-user.png";
import quizRei from "@/assets/quiz-rei-user.png";
import quizScranton from "@/assets/quiz-scranton-office.jpg";
import quizSinkovits from "@/assets/quiz-sinkovits-user.png";
import quizStephenKing from "@/assets/quiz-stephen-king.jpg";
import quizStrangerThings from "@/assets/quiz-stranger-things-user.png";
import quizRajah from "@/assets/quiz-rajah-optimized.jpg";
import quizTrex from "@/assets/quiz-trex.jpg";
import quizSultansCover from "@/assets/quiz-sultans-cover.png";
import celebfoldrajz01 from "@/assets/celebfoldrajz-01.jpg";
import celebfoldrajz02 from "@/assets/celebfoldrajz-02.jpg";
import celebfoldrajz03 from "@/assets/celebfoldrajz-03.jpg";
import celebfoldrajz04 from "@/assets/celebfoldrajz-04.jpg";
import celebfoldrajz05 from "@/assets/celebfoldrajz-05.jpg";
import celebfoldrajz06 from "@/assets/celebfoldrajz-06.jpg";
import celebfoldrajz07 from "@/assets/celebfoldrajz-07.jpg";
import celebfoldrajz08 from "@/assets/celebfoldrajz-08.jpg";
import celebfoldrajz09 from "@/assets/celebfoldrajz-09.jpg";
import celebfoldrajz10 from "@/assets/celebfoldrajz-10.jpg";
import type { QuizImage } from "./quiz-types";

const commonsImage = (url: string, alt: string, label: string, source: string): QuizImage => ({
  url,
  alt,
  credit: { label, url: `https://commons.wikimedia.org/wiki/File:${source}` },
});

export const quizRevealAssets = {
  quizAranyJanos: commonsImage(quizAranyJanos, "Arany János portréja", "Miklós Barabás / Wikimedia Commons", "Arany_J%C3%A1nos_k%C3%B6lt%C5%91.jpg"),
  quizCinnabon: { url: quizCinnabon, alt: "Bob Odenkirk Cinnabon-sapkában, a Better Call Saulhoz kapcsolódó kép" },
  quizClintEastwood: { url: quizClintEastwood, alt: "Clint Eastwood a Jó szerepében" },
  quizDerrickRose: commonsImage(quizDerrickRose, "Derrick Rose kosárlabdázó", "Wikimedia Commons", "Derrick_Rose_2011.jpg"),
  quizEgerszegi: { url: quizEgerszegi, alt: "Egerszegi Krisztina olimpiai aranyérmével" },
  quizIndianaJones: { url: quizIndianaJones, alt: "Az elveszett frigyláda fosztogatói plakátja" },
  quizGoodBadUglyPoster: { url: quizGoodBadUglyPoster, alt: "A Jó, a Rossz és a Csúf plakátja" },
  quizJohnWilliams: commonsImage(quizJohnWilliams, "John Williams vezényel a Hollywood Bowlban", "Alec McNayr / Wikimedia Commons", "John_Williams_Hollywood_Bowl.jpg"),
  quizKoala: commonsImage(quizKoala, "Koala egy fa törzsén", "Wikimedia Commons", "Koala_climbing_tree.jpg"),
  quizLana: commonsImage(quizLana, "Lana Del Rey fellépés közben", "Dana Edelson / Wikimedia Commons", "Lana_del_rey_in_2012.jpg"),
  quizMarshmello: { url: quizMarshmello, alt: "Marshmello Fortnite-koncertje" },
  quizRei: { url: quizRei, alt: "A REI üzletének külső képe, a Recreation Equipment, Inc. felirattal" },
  quizScranton: commonsImage(quizScranton, "A Scrantonban található Dunder Mifflin-tábla és az épület külső része", "Ajay Suresh / Wikimedia Commons", "The_Office_-_Dunder_Mifflin_(48472735581).jpg"),
  quizSinkovits: { url: quizSinkovits, alt: "Sinkovits Imre portréja" },
  quizStephenKing: commonsImage(quizStephenKing, "Stephen King író portréja", "Kevin Payravi / WikiPortraits / Wikimedia Commons", "Stephen_King_(cropped).jpg"),
  quizStrangerThings: { url: quizStrangerThings, alt: "A Stranger Things egyik plakátja" },
  quizRajah: { url: quizRajah, alt: "Rajah, Jázmin hercegnő rajzfilmfigurája" },
  quizTrex: commonsImage(quizTrex, "Tyrannosaurus rex csontváza az Amerikai Természettudományi Múzeumban", "J.M. Luijt / Wikimedia Commons", "T-Rex.jpg"),
  quizSultansCover: { url: quizSultansCover, alt: "A Dire Straits Sultans of Swing kislemezének borítója" },
  celebfoldrajz01: { url: celebfoldrajz01, alt: "A Celebföldrajz első kérdésének kiemelt országokat mutató térképe" },
  celebfoldrajz02: { url: celebfoldrajz02, alt: "A Celebföldrajz második kérdésének kiemelt országokat mutató térképe" },
  celebfoldrajz03: { url: celebfoldrajz03, alt: "A Celebföldrajz harmadik kérdésének kiemelt országokat mutató térképe" },
  celebfoldrajz04: { url: celebfoldrajz04, alt: "A Celebföldrajz negyedik kérdésének kiemelt országokat mutató térképe" },
  celebfoldrajz05: { url: celebfoldrajz05, alt: "A Celebföldrajz ötödik kérdésének kiemelt országokat mutató térképe" },
  celebfoldrajz06: { url: celebfoldrajz06, alt: "A Celebföldrajz hatodik kérdésének kiemelt országokat mutató térképe" },
  celebfoldrajz07: { url: celebfoldrajz07, alt: "A Celebföldrajz hetedik kérdésének kiemelt országokat mutató térképe" },
  celebfoldrajz08: { url: celebfoldrajz08, alt: "A Celebföldrajz nyolcadik kérdésének kiemelt országokat mutató térképe" },
  celebfoldrajz09: { url: celebfoldrajz09, alt: "A Celebföldrajz kilencedik kérdésének kiemelt országokat mutató térképe" },
  celebfoldrajz10: { url: celebfoldrajz10, alt: "A Celebföldrajz tizedik kérdésének kiemelt országokat mutató térképe" },
};
