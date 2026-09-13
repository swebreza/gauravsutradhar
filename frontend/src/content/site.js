// Everything about you that appears on the site lives here.
// Leave a value as "" to hide it (e.g. a social link or the showreel).

export const PROFILE = {
  name: "Gourav Sutradhar",
  roles: ["Cinematographer", "Editor & Motion Designer", "AI Video & Prompt Engineer", "Art Director"],
  headline: "Camera, motion and AI — directed as one.",
  intro:
    "Ten years behind the camera and in the edit suite — ad films, reels, explainers and motion design for brands like Bewakoof, Manyavar, Physics Wallah and Radware.",
  location: "Mumbai, India",
  availability: "Available for select projects",
  currently: "Visual Design Senior Analyst at Accenture",

  email: "gauravsutradhar70@gmail.com",
  phone: "+91 62047 56593",
  phoneAlt: "",

  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/gourav-sutradhar/" },
    { label: "Instagram", href: "" },
    { label: "Vimeo", href: "" },
    { label: "YouTube", href: "" },
  ],

  // Link to a PDF (e.g. "/gourav-sutradhar-cv.pdf" placed in /public). Hidden when empty.
  resumeUrl: "",

  // YouTube, Vimeo, Google Drive or .mp4 link. The showreel section is hidden when empty.
  showreel: "",

  heroImage: "/images/hero.jpg",
  portrait: "/images/portrait.jpg",
};

export const BIO = [
  "I'm a cinematographer, editor and motion designer with over ten years in video production, motion graphics and brand content. I'm at home on set with cine cameras, lighting, green screen and multi-cam setups — and just as much in the edit suite, cutting, grading and animating the finished piece.",
  "Today I'm a Visual Design Senior Analyst at Accenture in Mumbai, finishing and localising campaigns for a global client across 15–20 countries. Before that I led LATAM video operations at Movate, grew from media executive to associate manager at iNeuron (Physics Wallah), and freelanced for brands like Bewakoof, Manyavar, Tradejini, Radware and Log9 Materials.",
];

export const STATS = [
  { value: "10+", label: "Years of craft" },
  { value: "15–20", label: "Countries reached" },
  { value: "EN · ES", label: "Video produced in" },
  { value: "3", label: "Languages spoken" },
];

export const DISCIPLINES = [
  {
    title: "Cinematography",
    desc: "Sony FX3/FX9 and Canon R5/R6, studio and cine lighting, green screen, multi-cam and on-set direction.",
  },
  {
    title: "Editing & Motion",
    desc: "Story-first cuts, colour and sound in Resolve, Premiere and Final Cut; titles and animation in After Effects.",
  },
  {
    title: "AI Video & Prompting",
    desc: "Prompt-engineered image and video generation, and AI-assisted editing built into real production pipelines.",
  },
  {
    title: "Art Direction",
    desc: "Concepts, moodboards, brand kits and campaign artwork that keep every frame on brief across markets.",
  },
];

export const TOOLKIT = [
  {
    group: "Camera & Lighting",
    items: ["Sony FX3 · FX9 · ZV-E1", "Canon R5 · R6", "Studio & cine lighting", "Green screen & multi-cam", "On-set direction"],
  },
  { group: "Edit, Color & Sound", items: ["DaVinci Resolve", "Premiere Pro", "Final Cut Pro", "Colour correction", "Audio mixing"] },
  { group: "Motion & Design", items: ["After Effects", "Apple Motion", "Photoshop", "Illustrator", "InDesign", "Lightroom", "Figma"] },
  {
    group: "AI, Live & Delivery",
    items: ["AI-assisted editing & automation", "Runway · Stable Diffusion · Firefly", "OBS · Camtasia", "Localisation & subtitle QC", "Print & D-OOH specs"],
  },
];

export const EDUCATION = [
  { period: "2020 — 2023", title: "B.Tech, Computer Science", place: "PES University" },
  { period: "2016 — 2019", title: "Diploma, Computer Science", place: "Acharya Institute" },
];

export const CERTIFICATIONS = [
  "Camera Movement for Video Productions",
  "Learning Video Production and Editing",
  "Animation Foundations: Fundamentals",
  "Video Lighting: Choosing Lighting Gear",
  "Learning How to Shoot Video at Home",
];

export const LANGUAGES = ["English", "Hindi", "Bengali"];

// Brands and teams from your resume first; the last four came from the old site — keep only if accurate.
export const CLIENTS = [
  "Accenture",
  "Movate",
  "Physics Wallah",
  "iNeuron",
  "Bewakoof",
  "Manyavar",
  "Pizza Hut",
  "Tradejini",
  "Radware",
  "Log9 Materials",
  "Raising Superstars",
  "Cosmos",
  "Dice Academy",
  "Target Test Prep",
  "Dekho Andaman",
  "Red Wolf",
];
