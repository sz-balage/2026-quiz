import snotVideo from "@/assets/snot.mp4";

import type { Block } from "./quiz-types";

export const throwbackBlock: Omit<Block, "number"> = {
  name: "Throwback",
  points: 10,
  yearRollSequence: [2026, 2021, 2016, 2011, 2006, 2001],
  questions: [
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
      kind: "choice",
      text: "Ki lőtte a 2016-os foci-Eb döntőjének győztes gólját?",
      options: ["Cristiano Ronaldo", "Nani", "Éder", "Ricardo Quaresma"],
      correct: 2,
      points: 2,
    },
    {
      kind: "choice",
      text: "Melyik dal lett a Billboard 2011-es éves Hot 100-as listájának első helyezettje, miután hét egymást követő héten át vezette a heti listát?",
      options: [
        "LMFAO: Party Rock Anthem",
        "Adele: Rolling in the Deep",
        "Pitbull: Give Me Everything",
        "Katy Perry: Firework",
      ],
      correct: 1,
      points: 2,
    },
    {
      kind: "choice",
      text: "Melyik közösségi oldal indult el nyilvánosan 2006-ban?",
      options: ["Facebook", "MySpace", "Instagram", "Twitter"],
      correct: 3,
      points: 2,
    },
    {
      kind: "choice",
      text: "Melyik kultikus magyar vígjáték jelent meg 2001-ben egy útszéli büfé törzsvendégeiről?",
      options: ["Valami Amerika", "Üvegtigris", "Kontroll", "Csak szex és más semmi"],
      correct: 1,
      points: 2,
    },
  ],
};
