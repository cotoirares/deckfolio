export interface ProblemEntry {
  name: string;
  contest: string;
  detail: string;
  summary: string;
  link: string;
  highlight?: boolean;
}

export type ArticleBlock =
  | { type: "paragraph"; text: string; lead?: boolean }
  | { type: "heading"; text: string }
  | { type: "quote"; text: string }
  | { type: "list"; items: string[] }
  | { type: "stats"; items: { value: string; label: string }[] }
  | { type: "problems"; items: ProblemEntry[] }
  | { type: "image"; src: string; alt: string; caption?: string }
  | { type: "divider" };

export interface Article {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  date: string;
  excerpt: string;
  content: ArticleBlock[];
}

export const articles: Article[] = [
  {
    slug: "problems-worth-having",
    title: "problems worth having.",
    subtitle: "seven problems, twelve students, one degree. the 2025/26 academic year.",
    category: "reflections",
    date: "2026-08-01",
    excerpt:
      "some years you spend solving problems. this one, i mostly spent writing them. seven, to be exact.",
    content: [
      {
        type: "paragraph",
        lead: true,
        text: "some years you spend solving problems. this one, i mostly spent writing them.",
      },
      {
        type: "paragraph",
        text: "seven, to be exact. all of them for students sitting in exam halls across the country, with a clock running.",
      },
      {
        type: "stats",
        items: [
          { value: "7", label: "problems proposed" },
          { value: "20k+", label: "students reached on youtube" },
          { value: "12", label: "students guided" },
          { value: "3", label: "perfect scores" },
        ],
      },
      { type: "heading", text: "seven problems." },
      {
        type: "paragraph",
        text: "writing a competition problem is a strange craft. you get a few hundred words to build a small world, and every one of them can betray you. an ambiguity you miss the night before becomes a room full of raised hands the next morning.",
      },
      {
        type: "list",
        items: [
          "3 at the **romanian informatics olympiad**: one for the county phase, one for the national phase, and one for the selection barrage for romania's junior national team.",
          "1 at the **\"Grigore Moisil\" national informatics & mathematics contest**.",
          "3 at the **regional mathematics olympiad** in cluj.",
        ],
      },
      {
        type: "paragraph",
        text: "the barrage problem is the one i am still quietly proud of. that round is one of four that decide who represents romania internationally at junior level. the students sitting it are among the best in the country, and they deserve a problem that is hard for the right reasons, not because it was written poorly (getting to author one of those was *not* on any plan i had made for this year).",
      },
      {
        type: "paragraph",
        text: "all four informatics problems are public, if you would like to see what the students actually opened during each competition:",
      },
      {
        type: "problems",
        items: [
          {
            name: "bonsai",
            contest: "oji 2026 — county phase",
            detail: "grade vii, problem 1",
            summary:
              "fitting a symmetric, cross-shaped bonsai onto a garden grid full of obstacles, then scoring it three different ways: simplicity, grandeur and visibility.",
            link: "https://kilonova.ro/problems/4219",
          },
          {
            name: "tricouri",
            contest: "oni 2026 — national phase",
            detail: "grade vii, problem 2",
            summary:
              "removing exactly k players from a lineup so the digits left on the remaining shirts read as the largest possible number, with a twist when every digit is a 0 or a 1.",
            link: "https://kilonova.ro/problems/4263",
          },
          {
            name: "ken",
            contest: "Grigore Moisil 2026",
            detail: "grades v–vi, problem 1",
            summary:
              "picking the kendama weight x that maximises how many other weights in the collection leave remainder k when divided by it.",
            link: "https://kilonova.ro/problems/4239",
          },
          {
            name: "iarmaroc",
            contest: "lot 2026 — barrage 4, juniors",
            detail: "problem 2",
            summary:
              "counting how many strictly increasing buying rituals a visitor completes while walking their stretch of fair stalls, left to right.",
            link: "https://kilonova.ro/problems/4461",
            highlight: true,
          },
        ],
      },
      {
        type: "quote",
        text: "a problem you write well is a conversation with a student you will never meet.",
      },
      { type: "heading", text: "twenty thousand students." },
      {
        type: "paragraph",
        text: "on the educational side, we kept publishing math videos on [youtube](https://www.youtube.com/@ZeceLaExamene) and over 20k students watched them this year. i still find that number hard to hold in my head, and i am extremely grateful to the students who follow us. i think that maybe this is a sign that we are doing something right :)",
      },
      { type: "heading", text: "twelve of them, up close." },
      {
        type: "paragraph",
        text: "then there were the twelve i worked with directly, in mathematics and informatics, for most of the year. the results are theirs, not mine. i just get to be proud of them.",
      },
      {
        type: "list",
        items: [
          "3 scored a perfect **10.00** on the romanian baccalaureate mathematics paper.",
          "**all 12** were admitted to the faculties we prepared for.",
        ],
      },
      {
        type: "paragraph",
        text: "the second line matters more to me than the first. a 10.00 is a beautiful thing, but *all of them got in* is the one i actually care about.",
      },
      { type: "heading", text: "a paper, and two rooms." },
      {
        type: "paragraph",
        text: "away from the competition world, i presented my first research paper, on urban road infrastructure, at two conferences: one in breda, the netherlands ([young talents international conference](https://ytic.eu)), and one in cluj-napoca, romania ([sesiunea de comunicări științifice a studenților](https://www.cs.ubbcluj.ro/scss/)). standing in front of a room of people who know more than you do about your own topic is its own kind of exam, and no amount of training prepares you for this.",
      },
      { type: "heading", text: "and a degree." },
      {
        type: "paragraph",
        text: "i finished my **bsc in computer science** at Babeș-Bolyai university in cluj-napoca, with a thesis supervised by lect. PhD. Mihai Nechita that the committee marked 10.00. in october i start a **master's in cybersecurity** at the same university (a domain where, for now, i mostly know how much i do not know).",
      },
      { type: "divider" },
      { type: "heading", text: "thank you." },
      {
        type: "paragraph",
        text: "i am proud of the year, but mostly i am grateful for the people who filled it: my family, my students, the scientific committee of the romanian national informatics olympiad, my colleagues from the \"Grigore Moisil\" contest and the teachers and staff at mate-info ubb. i would not have been able to do any of this without them.",
      },
      { type: "heading", text: "next." },
      {
        type: "paragraph",
        text: "the good thing about finishing a degree is that you get to be a beginner again on purpose. next year i will be the least experienced person in most rooms i walk into, which is exactly where the interesting problems tend to be.",
      },
      {
        type: "paragraph",
        text: "here's to another one.",
      },
    ],
  },
];

export const getArticle = (slug: string) =>
  articles.find((article) => article.slug === slug);

export const getReadingTime = (article: Article) => {
  const words = article.content.reduce((total, block) => {
    switch (block.type) {
      case "list":
        return total + block.items.join(" ").split(/\s+/).length;
      case "problems":
        return total + block.items.map((problem) => problem.summary).join(" ").split(/\s+/).length;
      case "stats":
        return total + block.items.length * 2;
      case "image":
      case "divider":
        return total;
      default:
        return total + block.text.split(/\s+/).length;
    }
  }, 0);

  return Math.max(1, Math.round(words / 200));
};
