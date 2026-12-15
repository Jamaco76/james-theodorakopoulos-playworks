import Conveluted_Dungeon from "@/assets/projects/Conveluted_Dungeon_img01.png";
import Conveluted_Dungeon_1 from "@/assets/projects/Conveluted_Dungeon_img02.png";
import Conveluted_Dungeon_2 from "@/assets/projects/Conveluted_Dungeon_img03.png";
import Conveluted_Dungeon_3 from "@/assets/projects/Conveluted_Dungeon_img04.png";

export type Project = {
  slug: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  moreInfo: string;
  /** Optional store or download page. Projects without one hide the button after More info. */
  link?: { label: string; href: string };
  details: { label: string; value: string }[];
  cover: string;
  gallery: string[];
};

// Placeholder projects: replace with the owner's real work.
export const projects: Project[] = [
  {
    slug: "Project-Shutter-Paradox",
    title: "Project Shutter Paradox",
    category: "Video Game (WIP)",
    year: "2027",
    summary: "A investigative interactive puzzle-adventure game featuring non-Euclidean environments and a custom camera controller.",
    moreInfo: `Shutter Paradox is a first-person, 3D investigative puzzle-adventure game developed in Unreal Engine 5. The game follows a disgraced investigative journalist who, while photographing a mysterious site, is unexpectedly transported into a strange and distorted world. Stripped of his physical body and left with only his camera which has taken on strange new capabilities. You must aid the journalist in surpassing the challenges in the world laid in front of him in order to escape and return back home.

The gameplay revolves around non-Euclidean environments and impossible spaces that challenge the player's understanding of the world around them. Through the use of a camera equipped with interchangeable lenses each with a unique ability, the player will solve a series of different puzzles laid out in the world around them.

Shutter Paradox uses a physical camera controller for the players to interact with the virtual world. The controller allows for gyro aiming, physical lens rotation, and pressable buttons like a real camera. Combining the narrative-driven exploration, with unconventional spatial mechanics, our project aims to create an interactive experience that tests the players' problem solving skills while delivering an unique and engaging experience.`,
    details: [
      { label: "Role", value: "Team Lead, Game Design, Programming, Level/Environment Design" },
      { label: "Tools", value: "Unreal Engine 5, Blueprint, Maya" },
      { label: "Platform", value: "PC" },
    ],
    cover: Conveluted_Dungeon,
    gallery: [Conveluted_Dungeon_1, Conveluted_Dungeon_2, Conveluted_Dungeon_3],
  },
  {
    slug: "arrestocrat",
    title: "Arrestocrat",
    category: "LARP/Puzzle Game",
    year: "2026",
    summary: "Arrestocrat is a social Deduction LARP puzzle game where players must outs the guilty member of the party.",
    moreInfo:
      "",
    details: [
      { label: "Role", value: "Game Design, Programming" },
      { label: "Tools", value: "Unity" },
      { label: "Platform", value: "IRL game" },
    ],
    cover: Conveluted_Dungeon,
    gallery: [Conveluted_Dungeon_1, Conveluted_Dungeon_2, Conveluted_Dungeon_3],
  },
  {
    slug: "snow-exterminator",
    title: "Snow Exterminator",
    category: "Video Game",
    year: "2026",
    summary: "Using your dads old flamethrower Melt the snow around town freeing your neighbourhood from the snow.",
    moreInfo:
      "",
    link: { label: "Itch.io", href: "https://egan-li.itch.io/snow-exterminator" },
      details: [
      { label: "Role", value: "Game Design, Level Design, Programming" },
      { label: "Tools", value: "TouchDesigner, Arduino" },
      { label: "Platform", value: "Gallery installation" },
    ],
    cover: Conveluted_Dungeon,
    gallery: [Conveluted_Dungeon_1, Conveluted_Dungeon_2, Conveluted_Dungeon_3],
  },
  {
    slug: "a-view-throught-the-window",
    title: "A View Through the Window",
    category: "Conceptualized Installation",
    year: "2026",
    summary: "",
    moreInfo:
      "",
    details: [
      { label: "Role", value: "" },
      { label: "Tools", value: "" },
      { label: "Platform", value: "" },
    ],
    cover: Conveluted_Dungeon,
    gallery: [Conveluted_Dungeon_1, Conveluted_Dungeon_2, Conveluted_Dungeon_3],
  },
  {
    slug: "project-ipad-cat",
    title: "Project iPad Cat",
    category: "Experimental Cat Game",
    year: "2026",
    summary: "",
    moreInfo:
      "",
    details: [
      { label: "Role", value: "" },
      { label: "Tools", value: "" },
      { label: "Platform", value: "" },
    ],
    cover: Conveluted_Dungeon,
    gallery: [Conveluted_Dungeon_1, Conveluted_Dungeon_2, Conveluted_Dungeon_3],
  },
  {
    slug: "race-golf",
    title: "Race Golf",
    category: "Video Game",
    year: "2025",
    summary: "",
    moreInfo:
      "",
    link: { label: "Itch.io", href: "https://jamaco76.itch.io/racegolf" },
      details: [
      { label: "Role", value: "" },
      { label: "Tools", value: "" },
      { label: "Platform", value: "" },
    ],
    cover: Conveluted_Dungeon,
    gallery: [Conveluted_Dungeon_1, Conveluted_Dungeon_2, Conveluted_Dungeon_3],
  },
  {
    slug: "breaking-banana",
    title: "Breaking Banana",
    category: "VideoGame",
    year: "2025",
    summary: "",
    moreInfo:
      "",
    link: { label: "Itch.io", href: "https://egan-li.itch.io/breaking-banana" },
      details: [
      { label: "Role", value: "" },
      { label: "Tools", value: "" },
      { label: "Platform", value: "" },
    ],
    cover: Conveluted_Dungeon,
    gallery: [Conveluted_Dungeon_1, Conveluted_Dungeon_2, Conveluted_Dungeon_3],
  },
  {
    slug: "convoluted-dungeon",
    title: "Convoluted Dungeon",
    category: "Video Game",
    year: "2024",
    summary: "",
    moreInfo:
      "",
    link: { label: "Itch.io", href: "https://jamaco76.itch.io/ddd" },
      details: [
      { label: "Role", value: "" },
      { label: "Tools", value: "" },
      { label: "Platform", value: "" },
    ],
    cover: Conveluted_Dungeon,
    gallery: [Conveluted_Dungeon_1, Conveluted_Dungeon_2, Conveluted_Dungeon_3],
  },
];

export function getProject(slug: string) {
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];
  if (!project) return null;
  const next = projects[(index + 1) % projects.length] ?? project;
  return { project, next: { slug: next.slug, title: next.title } };
}
