// ===================================================================
//  Everything shown on the home page comes from this file.
//  To add something: copy an entry, change the fields, commit. Done.
//
//  Fields
//    title   name on the tile
//    blurb   one short line under the title
//    href    where the tile goes (a folder in /public, ending with "/")
//    emoji   tile picture
//    color   tile background (any CSS color)
//    isNew   true -> shows a "new" badge
//    soon    true -> greyed out, not clickable
//
//  Projects also have:
//    id      short name used in the link: dazzlingleone.com/#projects/<id>
//    repo    GitHub link
//    tags    list of technologies
//    what    paragraph: what it is
//    how     list of steps: how to use it
//    code    optional: commands shown in a code box
// ===================================================================

window.SITE = {
  name: "dazzlingLeone",
  tagline: "school notes, small games and side projects",
  defaultTab: "games", // which tab opens first: "school", "games" or "projects"

  school: [
    {
      title: "420-313 · Cybersécurité",
      blurb: "Révision examen 2 : fiches, quiz, cartes (ch. 6, 7, 8).",
      href: "/school/420-313/",
      emoji: "🛡️",
      color: "#d9f2e6",
    },
    {
      title: "420-xxx · Prochain cours",
      blurb: "Bientôt.",
      emoji: "📚",
      color: "#ececec",
      soon: true,
    },
  ],

  games: [
    {
      title: "Imposteur",
      blurb: "Un joueur ne connaît pas le mot secret. Démasquez-le.",
      href: "/games/impostor/",
      emoji: "🕵️",
      color: "#fde0e3",
      isNew: true,
    },
    {
      title: "Who Am I?",
      blurb: "Ask questions, earn points, guess your secret character. FR / EN / ES.",
      href: "/games/who-am-i/",
      emoji: "🤔",
      color: "#fff0c9",
      isNew: true,
    },
    {
      title: "Next game",
      blurb: "Coming soon.",
      emoji: "🎲",
      color: "#ececec",
      soon: true,
    },
  ],

  // Descriptions below are placeholders: replace "what" and "how" with the real thing.
  projects: [
    {
      id: "valk-camera-irl",
      title: "Valk-camera-IRL",
      blurb: "TODO: one-line summary.",
      repo: "https://github.com/daxyman/Valk-camera-IRL",
      emoji: "📷",
      color: "#e3ecff",
      tags: [],
      what: "TODO: what this project is and why you made it.",
      how: ["TODO: step 1", "TODO: step 2"],
    },
    {
      id: "linux-bash-programs",
      title: "linux-bash-programs",
      blurb: "TODO: one-line summary.",
      repo: "https://github.com/daxyman/linux-bash-programs",
      emoji: "🐧",
      color: "#fff1cc",
      tags: ["Bash", "Linux"],
      what: "TODO: what these scripts do.",
      how: ["Clone the repo.", "Make a script executable, then run it."],
      code: "git clone https://github.com/daxyman/linux-bash-programs\ncd linux-bash-programs\nchmod +x <script>.sh\n./<script>.sh",
    },
    {
      id: "leetcode-problems",
      title: "Leetcode-problems",
      blurb: "TODO: one-line summary.",
      repo: "https://github.com/daxyman/Leetcode-problems",
      emoji: "🧩",
      color: "#efe3ff",
      tags: [],
      what: "TODO: which problems, which language.",
      how: ["TODO"],
    },
  ],
};
