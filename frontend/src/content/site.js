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

  footerImage: "/images/stills/still-7545.jpg",

  heroImage: "/images/hero.jpg",
  portrait: "/images/portrait.jpg",
};

export const BIO = [
  "I'm a cinematographer, editor and motion designer with over ten years in video production, motion graphics and brand content. I'm at home on set with cine cameras, lighting, green screen and multi-cam setups — and just as much in the edit suite, cutting, grading and animating the finished piece.",
  "Today I'm a Visual Design Senior Analyst at Accenture in Mumbai, finishing and localising campaigns for a global client across 15–20 countries and 15–20+ languages, from EMEA to LATAM and APAC. Before that I led LATAM video operations at Movate and grew from media executive to associate manager at iNeuron (Physics Wallah).",
  "Along the way I've shot, cut and designed for brands from Pizza Hut and Radware to IIT Dhanbad and House of Web3, and worked behind the camera with YouTube creators and educators like Hitesh Choudhary, Navin Reddy, Krish Naik and Raj Shamani — every project shaped to its brief and its audience, wherever in the world that is.",
];

export const STATS = [
  { value: "10+", label: "Years of craft" },
  { value: "15–20+", label: "Languages localised" },
  { value: "15–20", label: "Countries reached" },
  { value: "3", label: "Global regions" },
];

// Localisation and global delivery, shown on the About page
export const LOCALISATION = {
  languages: [
    { native: "English", name: "English" },
    { native: "Español", name: "Spanish", lang: "es" },
    { native: "Türkçe", name: "Turkish", lang: "tr" },
    { native: "中文", name: "Chinese", lang: "zh" },
    { native: "العربية", name: "Arabic", lang: "ar", dir: "rtl" },
    { native: "हिन्दी", name: "Hindi", lang: "hi" },
    { native: "বাংলা", name: "Bengali", lang: "bn" },
  ],
  more: "and more — 15–20+ languages in all",
  // Live clocks use each region's reference time zone
  regions: [
    { code: "EMEA", name: "Europe, Middle East & Africa", timeZone: "Europe/London" },
    { code: "LATAM", name: "Latin America", timeZone: "America/Sao_Paulo" },
    { code: "APAC", name: "Asia-Pacific", timeZone: "Asia/Singapore" },
    { code: "Base", name: "Mumbai, India", timeZone: "Asia/Kolkata" },
  ],
  services: ["Transcreation", "Multi-language subtitling", "Timed-text QC", "Aspect-ratio adaptations", "Platform-ready exports"],
};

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
    items: ["Sony FX3 · FX9 · ZV-E1", "Canon R5 · R6", "Studio & cine lighting", "Green screen & multi-cam", "On-set direction", "Live · OBS · Camtasia"],
  },
  { group: "Edit, Color & Sound", items: ["DaVinci Resolve", "Premiere Pro", "Final Cut Pro", "Colour correction", "Audio mixing", "Localisation & subtitle QC"] },
  { group: "Motion & Design", items: ["After Effects", "Apple Motion", "Photoshop", "Illustrator", "InDesign", "Lightroom", "Figma", "Print & D-OOH specs"] },
  {
    group: "AI Toolkit",
    // `label` names what each set of tools is used for
    items: [
      { label: "Ideas & scripts", tools: "Claude · ChatGPT" },
      { label: "Video", tools: "Kling · Hailuo · Higgsfield · Vitra · Runway" },
      { label: "Images", tools: "Leonardo · Stable Diffusion · Firefly" },
      { label: "Voice", tools: "ElevenLabs" },
      { label: "Editing", tools: "AI-assisted editing & automation" },
    ],
    note: "…and whichever tools the project needs.",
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

// Languages spoken
export const LANGUAGES = ["English", "Hindi", "Bengali"];

// Brands and institutions, grouped by sector (About page) and listed together on the home page
export const CLIENT_GROUPS = [
  {
    group: "Enterprise & technology",
    items: ["Accenture", "Movate", "Radware", "Tradejini", "Cosmos", "Posspole", "Log9 Materials", "House of Web3", "Cueball Creatives"],
  },
  {
    group: "Education",
    items: ["Physics Wallah", "iNeuron", "IIT Dhanbad", "Target Test Prep", "Raising Superstars"],
  },
  {
    group: "Consumer & lifestyle",
    items: ["Pizza Hut", "Bewakoof", "Manyavar", "Astrotalk", "Dekho Andaman", "Potopedia", "Tees Hunt", "Black Smoke"],
  },
];

export const CLIENTS = CLIENT_GROUPS.flatMap((g) => g.items);

// Creators and educators you've worked with, shown on the home page
export const COLLABORATIONS = {
  photos: [
    {
      src: "/images/collabs/group-ineuron.jpg",
      alt: "Gourav with Hitesh Choudhary, Navin Reddy, My Sir G, Mukesh Otwani, 5 Minutes Engineering and Sudhanshu at iNeuron",
      caption: "At iNeuron with Hitesh Choudhary, Navin Reddy, My Sir G, Mukesh Otwani, 5 Minutes Engineering and Sudhanshu",
      lead: true,
      position: "50% 80%",
    },
    { src: "/images/collabs/krish-naik.jpg", alt: "Gourav with Krish Naik", caption: "With Krish Naik" },
    { src: "/images/collabs/raj-shamani.jpg", alt: "Gourav with Raj Shamani", caption: "With Raj Shamani", position: "50% 30%" },
  ],
  names: [
    "Hitesh Choudhary",
    "Navin Reddy",
    "Krish Naik",
    "Raj Shamani",
    "Mukesh Otwani",
    "Sudhanshu",
    "Mahatma Technical",
    "My Sir G",
    "5 Minutes Engineering",
    "Adarsh Patel",
    "Priya Bhatia",
  ],
};

// Set stills. `collage: 1–5` places a frame in the home page collage (1 is the largest); all open in the viewer
export const STILLS = [
    { src: "/images/stills/still-7489.jpg", frame: "7489", w: 1600, h: 1066, alt: "At the desk with lenses, planning the next shot", collage: 1 },
    { src: "/images/stills/still-7535.jpg", frame: "7535", w: 1066, h: 1600, alt: "Rigging a camera in a wide studio space", collage: 2 },
    { src: "/images/stills/still-7506.jpg", frame: "7506", w: 1066, h: 1600, alt: "Over the shoulder, camera on a gimbal", collage: 5 },
    { src: "/images/stills/still-7538.jpg", frame: "7538", w: 1066, h: 1600, alt: "Checking the camera before a take", collage: 3 },
    { src: "/images/stills/still-7545.jpg", frame: "7545", w: 1066, h: 1600, alt: "Framing a shot handheld" },
    { src: "/images/stills/still-7485.jpg", frame: "7485", w: 1600, h: 1066, alt: "Behind the monitor at the edit desk" },
    { src: "/images/stills/still-7539.jpg", frame: "7539", w: 1066, h: 1600, alt: "Balancing the gimbal on the desk" },
    { src: "/images/stills/still-7563.jpg", frame: "7563", w: 1066, h: 1600, alt: "Adjusting the camera on its gimbal", collage: 4 },
    { src: "/images/stills/still-7546.jpg", frame: "7546", w: 1066, h: 1600, alt: "Setting up the gimbal in a wide frame" },
    { src: "/images/stills/still-7554a.jpg", frame: "7554", w: 1066, h: 1600, alt: "Seated with the camera between takes" },
    { src: "/images/stills/still-7562.jpg", frame: "7562", w: 1066, h: 1600, alt: "Close on the camera and gimbal" },
    { src: "/images/stills/still-7554b.jpg", frame: "7554", w: 1066, h: 1600, alt: "A wide frame between takes" },
    { src: "/images/stills/still-7565.jpg", frame: "7565", w: 1066, h: 1600, alt: "Reviewing footage on a laptop" },
];
