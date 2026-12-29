import type { Block } from "./quiz-types";

export const connectionGridBlock: Omit<Block, "number"> = {
  name: "4×4",
  points: 8,
  questions: [
    {
      kind: "connection-grid",
      text: "A 16 szó között négy-négy összetartozik. Keressétek meg a négy csoportot!",
      words: [
        "Máté", "Zseb", "Ellie", "Kád",
        "Köd", "Geralt", "Vezeték", "Komár",
        "Kratos", "Kutya", "Lovasi", "Fej",
        "Burgonya", "Fenyő", "Elem", "Arthur",
      ],
      numberedWords: [
        "Máté", "Zseb", "Ellie", "Kád",
        "Köd", "Geralt", "Vezeték", "Komár",
        "Kratos", "Kutya", "Lovasi", "Fej",
        "Burgonya", "Fenyő", "Elem", "Arthur",
      ],
      groups: [
        { name: "Magyar énekesek vezetéknevei", words: ["Fenyő", "Máté", "Lovasi", "Komár"] },
        { name: "Lámpatípusok előtagjai", words: ["Köd", "Zseb", "Fej", "Elem"] },
        { name: "Videójátékok főhősei", words: ["Geralt", "Arthur", "Ellie", "Kratos"] },
        {
          name: "A „hot” szóval alkotott angol kifejezések magyar megfelelői",
          words: ["Kutya", "Burgonya", "Kád", "Vezeték"],
        },
      ],
      details: {
        Máté: "Péter",
        Komár: "László",
        Lovasi: "András",
        Fenyő: "Miklós",
        Köd: "lámpa",
        Zseb: "lámpa",
        Fej: "lámpa",
        Elem: "lámpa",
        Geralt: "The Witcher",
        Kratos: "God of War",
        Arthur: "Red Dead Redemption 2",
        Ellie: "The Last of Us",
        Kutya: "dog",
        Burgonya: "potato",
        Kád: "tub",
        Vezeték: "wire",
      },
    },
  ],
};
