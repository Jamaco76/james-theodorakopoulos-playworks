import hollow_tide from "@/assets/projects/hollow-tide.jpg.asset.json";
import hollow_tide_2 from "@/assets/projects/hollow-tide-2.jpg.asset.json";
import hollow_tide_3 from "@/assets/projects/hollow-tide-3.jpg.asset.json";
import pixel_orchard from "@/assets/projects/pixel-orchard.jpg.asset.json";
import pixel_orchard_2 from "@/assets/projects/pixel-orchard-2.jpg.asset.json";
import pixel_orchard_3 from "@/assets/projects/pixel-orchard-3.jpg.asset.json";
import signal_room from "@/assets/projects/signal-room.jpg.asset.json";
import signal_room_2 from "@/assets/projects/signal-room-2.jpg.asset.json";
import signal_room_3 from "@/assets/projects/signal-room-3.jpg.asset.json";
import neon_drift from "@/assets/projects/neon-drift.jpg.asset.json";
import neon_drift_2 from "@/assets/projects/neon-drift-2.jpg.asset.json";
import neon_drift_3 from "@/assets/projects/neon-drift-3.jpg.asset.json";
import echo_garden from "@/assets/projects/echo-garden.jpg.asset.json";
import echo_garden_2 from "@/assets/projects/echo-garden-2.jpg.asset.json";
import echo_garden_3 from "@/assets/projects/echo-garden-3.jpg.asset.json";
import paper_knights from "@/assets/projects/paper-knights.jpg.asset.json";
import paper_knights_2 from "@/assets/projects/paper-knights-2.jpg.asset.json";
import paper_knights_3 from "@/assets/projects/paper-knights-3.jpg.asset.json";
import deep_current from "@/assets/projects/deep-current.jpg.asset.json";
import deep_current_2 from "@/assets/projects/deep-current-2.jpg.asset.json";
import deep_current_3 from "@/assets/projects/deep-current-3.jpg.asset.json";
import tilt_cabinet from "@/assets/projects/tilt-cabinet.jpg.asset.json";
import tilt_cabinet_2 from "@/assets/projects/tilt-cabinet-2.jpg.asset.json";
import tilt_cabinet_3 from "@/assets/projects/tilt-cabinet-3.jpg.asset.json";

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
    summary: "A quiet adventure about keeping a lighthouse lit through one long, foggy winter.",
    moreInfo:
      "You tend the lamp through storms that rewrite the coastline each night. The fog hides wrecks, visitors, and a tide that remembers who left the light on. Built as a slow exploration game where the weather is the level design.",
    link: { label: "Itch.io", href: "https://itch.io" },
    details: [
      { label: "Role", value: "Game Director, Design" },
      { label: "Tools", value: "Unity, Blender" },
      { label: "Platform", value: "PC, Switch" },
    ],
    cover: hollow_tide.url,
    gallery: [hollow_tide_2.url, hollow_tide_3.url],
  },
  {
    slug: "arrestocrat",
    title: "Arrestocrat",
    category: "LARP/Puzzle Game",
    year: "2026",
    summary: "A cozy farming game where every tree remembers who planted it.",
    moreInfo:
      "Each grove keeps a short history of the hands that tended it. Seasons shift the palette more than the pace, and the work is watering, grafting, and listening to what last year’s trees still want.",
    details: [
      { label: "Role", value: "Design, Pixel Art" },
      { label: "Tools", value: "Godot, Aseprite" },
      { label: "Platform", value: "PC, Mobile" },
    ],
    cover: pixel_orchard.url,
    gallery: [pixel_orchard_2.url, pixel_orchard_3.url],
  },
  {
    slug: "snow-exterminator",
    title: "Snow Exterminator",
    category: "Video Game",
    year: "2026",
    summary: "A room of light columns that answer back when visitors move through them.",
    moreInfo:
      "Columns brighten and dim as people cross the floor, passing a signal from one to the next. The piece is less a display than a conversation: stay still and the room settles, move and it answers in light.",
    details: [
      { label: "Role", value: "Concept, Electronics" },
      { label: "Tools", value: "TouchDesigner, Arduino" },
      { label: "Platform", value: "Gallery installation" },
    ],
    cover: signal_room.url,
    gallery: [signal_room_2.url, signal_room_3.url],
  },
  {
    slug: "a-view-throught-the-window",
    title: "A View Through the Window",
    category: "Conceptualized Installation",
    year: "2026",
    summary: "An arcade racer built around one perfect, endless drift.",
    moreInfo:
      "The track never straightens. Scoring comes from how cleanly the car holds a slide, and the city outside the window is there to blur. One input, one corner, held for as long as the run lasts.",
    link: { label: "Steam", href: "https://store.steampowered.com" },
    details: [
      { label: "Role", value: "Gameplay Programming" },
      { label: "Tools", value: "Unreal Engine" },
      { label: "Platform", value: "PC, Console" },
    ],
    cover: neon_drift.url,
    gallery: [neon_drift_2.url, neon_drift_3.url],
  },
  {
    slug: "race-golf",
    title: "Race Golf",
    category: "Video Game",
    year: "2025",
    summary: "A projected garden that grows from the shadows of the people in front of it.",
    moreInfo:
      "Visitors cast shadows onto a wall, and plants grow along the edges of those shapes. Step aside and the garden keeps a faint trace of who was there, then slowly returns to bare ground.",
    details: [
      { label: "Role", value: "Concept, Interaction Design" },
      { label: "Tools", value: "openFrameworks, Kinect" },
      { label: "Platform", value: "Museum installation" },
    ],
    cover: echo_garden.url,
    gallery: [echo_garden_2.url, echo_garden_3.url],
  },
  {
    slug: "project-ipad-cat",
    title: "Project iPad Cat",
    category: "Experimental Cat Game",
    year: "2026",
    summary: "A turn-based skirmish game cut, folded and animated from real paper.",
    moreInfo:
      "Units are photographed paper figures, folded so they stand and crease when they take a hit. The board is a tabletop scanned into the game, and every animation is a real fold played back frame by frame.",
    details: [
      { label: "Role", value: "Design, Art Direction" },
      { label: "Tools", value: "Unity, Paper & scissors" },
      { label: "Platform", value: "PC, Tablet" },
    ],
    cover: paper_knights.url,
    gallery: [paper_knights_2.url, paper_knights_3.url],
  },
  {
    slug: "convoluted-dungeon",
    title: "Convoluted Dungeon",
    category: "Video Game",
    year: "2024",
    summary: "A slow dive into a low-poly ocean with no map and no hurry.",
    moreInfo:
      "There is no objective marker and no oxygen clock. Depth changes the colour of the water and the sounds that travel through it, and the only way forward is to keep descending until the current changes.",
    details: [
      { label: "Role", value: "Level Design, Audio" },
      { label: "Tools", value: "Unity, FMOD" },
      { label: "Platform", value: "PC" },
    ],
    cover: deep_current.url,
    gallery: [deep_current_2.url, deep_current_3.url],
  },
  {
    slug: "breaking-banana",
    title: "Breaking Banana",
    category: "VideoGame",
    year: "2025",
    summary: "A handmade arcade cabinet for a two-player game you steer by leaning.",
    moreInfo:
      "Two players share one cabinet and steer by shifting their weight. The plywood body tilts on a simple pivot, and the game reads that lean as the only control. Built to be played standing, shoulder to shoulder.",
    details: [
      { label: "Role", value: "Build, Game Design" },
      { label: "Tools", value: "Plywood, Raspberry Pi" },
      { label: "Platform", value: "Arcade cabinet" },
    ],
    cover: tilt_cabinet.url,
    gallery: [tilt_cabinet_2.url, tilt_cabinet_3.url],
  },
];

export function getProject(slug: string) {
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];
  if (!project) return null;
  const next = projects[(index + 1) % projects.length] ?? project;
  return { project, next: { slug: next.slug, title: next.title } };
}
