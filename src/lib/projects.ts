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
  details: { label: string; value: string }[];
  cover: string;
  gallery: string[];
};

// Placeholder projects: replace with the owner's real work.
export const projects: Project[] = [
  {
    slug: "hollow-tide",
    title: "Hollow Tide",
    category: "Video Game",
    year: "2025",
    summary: "A quiet adventure about keeping a lighthouse lit through one long, foggy winter.",
    details: [
      { label: "Role", value: "Game Director, Design" },
      { label: "Tools", value: "Unity, Blender" },
      { label: "Platform", value: "PC, Switch" },
    ],
    cover: hollow_tide.url,
    gallery: [hollow_tide_2.url, hollow_tide_3.url],
  },
  {
    slug: "pixel-orchard",
    title: "Pixel Orchard",
    category: "Video Game",
    year: "2024",
    summary: "A cozy farming game where every tree remembers who planted it.",
    details: [
      { label: "Role", value: "Design, Pixel Art" },
      { label: "Tools", value: "Godot, Aseprite" },
      { label: "Platform", value: "PC, Mobile" },
    ],
    cover: pixel_orchard.url,
    gallery: [pixel_orchard_2.url, pixel_orchard_3.url],
  },
  {
    slug: "signal-room",
    title: "Signal Room",
    category: "Installation",
    year: "2024",
    summary: "A room of light columns that answer back when visitors move through them.",
    details: [
      { label: "Role", value: "Concept, Electronics" },
      { label: "Tools", value: "TouchDesigner, Arduino" },
      { label: "Platform", value: "Gallery installation" },
    ],
    cover: signal_room.url,
    gallery: [signal_room_2.url, signal_room_3.url],
  },
  {
    slug: "neon-drift",
    title: "Neon Drift",
    category: "Video Game",
    year: "2023",
    summary: "An arcade racer built around one perfect, endless drift.",
    details: [
      { label: "Role", value: "Gameplay Programming" },
      { label: "Tools", value: "Unreal Engine" },
      { label: "Platform", value: "PC, Console" },
    ],
    cover: neon_drift.url,
    gallery: [neon_drift_2.url, neon_drift_3.url],
  },
  {
    slug: "echo-garden",
    title: "Echo Garden",
    category: "Installation",
    year: "2023",
    summary: "A projected garden that grows from the shadows of the people in front of it.",
    details: [
      { label: "Role", value: "Concept, Interaction Design" },
      { label: "Tools", value: "openFrameworks, Kinect" },
      { label: "Platform", value: "Museum installation" },
    ],
    cover: echo_garden.url,
    gallery: [echo_garden_2.url, echo_garden_3.url],
  },
  {
    slug: "paper-knights",
    title: "Paper Knights",
    category: "Interactive Game",
    year: "2022",
    summary: "A turn-based skirmish game cut, folded and animated from real paper.",
    details: [
      { label: "Role", value: "Design, Art Direction" },
      { label: "Tools", value: "Unity, Paper & scissors" },
      { label: "Platform", value: "PC, Tablet" },
    ],
    cover: paper_knights.url,
    gallery: [paper_knights_2.url, paper_knights_3.url],
  },
  {
    slug: "deep-current",
    title: "Deep Current",
    category: "Video Game",
    year: "2022",
    summary: "A slow dive into a low-poly ocean with no map and no hurry.",
    details: [
      { label: "Role", value: "Level Design, Audio" },
      { label: "Tools", value: "Unity, FMOD" },
      { label: "Platform", value: "PC" },
    ],
    cover: deep_current.url,
    gallery: [deep_current_2.url, deep_current_3.url],
  },
  {
    slug: "tilt-cabinet",
    title: "Tilt",
    category: "Interactive Game",
    year: "2021",
    summary: "A handmade arcade cabinet for a two-player game you steer by leaning.",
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
