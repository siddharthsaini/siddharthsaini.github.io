import type { EducationEntry, ProjectEntry, WorkEntry } from "./types";

export const education: EducationEntry[] = [
  {
    institution:
      "Netaji Subhas Institute of Technology (NSIT), Delhi University",
    location: "New Delhi, India",
    degree: "Bachelor of Engineering in Information Technology",
    period: "Aug 2018 – May 2022",
  },
];

export const workHistory: WorkEntry[] = [
  {
    company: "Ultimate Kronos Group (UKG)",
    role: "Software Engineer II",
    period: "July 2022 – Present",
  },
];

export const projects: ProjectEntry[] = [
  {
    name: "Syncraft",
    description: "Host private Minecraft worlds with GitHub sync and peer-to-peer play",
    codeUrl: "https://github.com/siddharthsaini/syncraft",
    // linkLabel: "Code",
  },
  {
    name: "ESP32 Smart Air Purifier",
    description: "IoT air purifier with real-time particulate monitoring",
    codeUrl: "https://github.com/siddharthsaini/esp32-smart-air-purifier",
    // linkLabel: "Code",
  },
  {
    name: "Leetcode Problemset Manager",
    description: "Filter and manage leetcode problems based on Companies, Time window, Patterns & Topics.\nSort them by Difficulty, Frequency, Ratings etc. and take notes with a built in Markdown text editor.",
    codeUrl: "https://github.com/siddharthsaini/dsa",
    url: "https://siddharthsaini.com/dsa",
    linkLabel: "Website",
  },
  {
    name: "PS5 Linux Fan Manager",
    description: "Top-bar app for the PS5 fan hwmon driver to control temps",
    codeUrl: "https://github.com/siddharthsaini/ps5-linux-fan-manager",
    // linkLabel: "Code",
  },
];
