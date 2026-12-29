import snotVideo from "@/assets/snot.mp4";

import type { Block } from "./quiz-types";

export const throwbackBlock: Omit<Block, "number"> = {
  name: "Throwback",
  points: 10,
  questions: [
    {
      kind: "choice",
      text: "Melyik lett 2021-ben a Netflix addigi legnézettebb sorozata?",
      options: ["Bridgerton", "A nagy pénzrablás", "Lupin", "Squid Game"],
      correct: 3,
      points: 2,
    },
    {
      kind: "choice",
      text: "Ki kapta a legjobb férfi főszereplő Oscarját a 2021-es gálán?",
      options: ["Chadwick Boseman", "Anthony Hopkins", "Riz Ahmed", "Gary Oldman"],
      correct: 1,
      points: 2,
    },
    {
      kind: "choice",
      text: "Ki lépett fel a 2021-es Super Bowl félidei show-jában?",
      options: ["Shakira és Jennifer Lopez (2020)", "The Weeknd", "Rihanna (2023)", "Usher (2024)"],
      correct: 1,
      points: 2,
    },
    {
      kind: "choice",
      text: "Melyik testnedv angol neve olvasható ki a most hallott/látott rapper művésznevéből?",
      options: ["Nyál", "Vér", "Takony", "Vizelet"],
      correct: 2,
      points: 2,
      video: { url: snotVideo, label: "$NOT: Tell Em videórészlet" },
      revealNote: { before: "Cochise – Tell Em ft. ", highlight: "$NOT" },
    },
    {
      kind: "open",
      text: "Melyik cég részvényeinek árfolyama lőtt ki 2021 elején, miután redditezők tömegesen kezdték vásárolni?",
      answer: "GameStop",
      points: 2,
      revealImage: {
        url: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/GameStop_store_Ypsilanti.JPG/1280px-GameStop_store_Ypsilanti.JPG",
        alt: "GameStop üzlet bejárata Ypsilanti településen",
      },
      revealImageCredit: {
        label: "Dwight Burdette · CC BY 3.0",
        url: "https://commons.wikimedia.org/wiki/File:GameStop_store_Ypsilanti.JPG",
      },
    },
  ],
};
