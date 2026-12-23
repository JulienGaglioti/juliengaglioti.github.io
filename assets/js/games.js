// The list of games shown on the home page and on the section pages.
// To add a game: copy one block, change the fields, and create its page in the "games" folder.
//
// section: "professional", "personal" or "jams"
// image:   path to the card picture (leave "" to show a grey placeholder)
// page:    the game's own page, inside the "games" folder
// hidden:  true hides the game everywhere (cards and menus); delete the line to show it again.
//          A section with no visible games is hidden too (home section and menu).

const GAMES = [
  {
    section: "professional",
    title: "Candy Luna Park",
    meta: "Sole game designer & programmer - 2021–2026",
    summary: "Candy-themed park management game, coming to Steam in 2027.",
    image: "assets/img/games/candy-luna-park.jpg",
    page: "games/candy-luna-park.html"
  },
  {
    section: "personal",
    title: "KORAMA",
    meta: "Solo project - in development",
    summary: "Roguelike engine-builder inspired by Balatro and tabletop games.",
    image: "assets/img/games/korama/capsule.jpg",
    page: "games/korama.html"
  },
  {
    section: "personal",
    title: "Color Hex",
    meta: "Solo project - prototype",
    summary: "A tactical RPG where every hex is a source of mana.",
    image: "assets/img/games/color-hex/capsule.jpg",
    page: "games/color-hex.html"
  },
  {
    section: "personal",
    title: "Personal project 3",
    meta: "Placeholder",
    summary: "Short description of the project.",
    image: "",
    page: "games/game-template.html",
    hidden: true
  },
  {
    section: "jams",
    title: "Sparrrkling Depths",
    meta: "Global Game Jam - 2025",
    summary: "A base defense game where you protect your bubble of safety from sea creatures.",
    image: "assets/img/games/sparrrkling-depths/capsule.png",
    page: "games/sparrrkling-depths.html"
  },
  {
    section: "jams",
    title: "ÜberTuber",
    meta: "Global Game Jam - 2023",
    summary: "A first-person shooter with farming mechanics, where crops grow into ammo.",
    image: "assets/img/games/uber-tuber/capsule.jpg",
    page: "games/uber-tuber.html"
  },
  {
    section: "jams",
    title: "Dice Tactics",
    meta: "GMTK Game Jam - 2022",
    summary: "A tactics game where the dice you roll each round set your characters' stats.",
    image: "assets/img/games/dice-tactics/capsule.jpg",
    page: "games/dice-tactics.html"
  }
];

const SECTIONS = {
  professional: { title: "Professional", page: "professional.html" },
  personal: { title: "Personal projects", page: "personal.html" },
  jams: { title: "Game jams", page: "jams.html" }
};
