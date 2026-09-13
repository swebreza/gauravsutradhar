/*
 * Work experience, newest first. Dates are "YYYY-MM"; leave `end` empty for a current role.
 * Durations are calculated automatically. Each company can hold several roles
 * (e.g. promotions), listed newest first.
 */

export const EXPERIENCE = [
  {
    id: "accenture",
    company: "Accenture",
    location: "Mumbai, India",
    mode: "On-site",
    roles: [
      {
        title: "Visual Design Senior Analyst",
        start: "2025-09",
        end: "",
        summary: "Creative finishing and localisation for a leading global client's campaigns across 15–20 countries.",
        highlights: [
          "Lead artwork finishing, QC and adaptation for global campaigns across print, out-of-home, digital and platform-specific formats.",
          "Finish video assets — aspect-ratio adaptations, subtitles, text treatments, colour QC and layered file management.",
          "Create motion graphics, title animations and localisation-ready video templates aligned with master campaign assets.",
          "Manage video localisation: transcreation, multi-language subtitling, timed-text QC and platform-specific exports.",
          "Mentor junior designers and motion artists, and improve efficiency with templates, QC checklists and master files.",
        ],
        skills: ["Adobe Creative Suite", "Motion graphics", "Localisation", "Print & D-OOH", "AirTable"],
      },
    ],
  },
  {
    id: "movate",
    company: "Movate",
    location: "Hyderabad, India",
    mode: "On-site",
    roles: [
      {
        title: "Video Operation Lead",
        start: "2025-01",
        end: "2025-09",
        summary: "Owned the end-to-end video pipeline for English and Spanish content made for the LATAM market.",
        highlights: [
          "Ran production from ideation and planning to final delivery, working directly with the client-side director.",
          "Led the Rizzle project, using AI-driven video enhancement to improve quality, engagement and storytelling.",
          "Mentored a team of video creators and video journalists across English and Spanish output.",
          "Reviewed edits, visuals, graphics, localisation and narrative before every delivery.",
          "Introduced production and AI-assisted workflow practices that improved speed and collaboration.",
        ],
        skills: ["LATAM", "English & Spanish", "AI workflows", "Team leadership"],
      },
    ],
  },
  {
    id: "freelance-2024",
    company: "Freelance",
    location: "Bengaluru, India",
    mode: "Independent",
    roles: [
      {
        title: "Video Editor, Art Director & Multimedia Designer",
        start: "2024-03",
        end: "2025-01",
        summary: "Video and design work for brands across fashion, edtech, fintech, real estate and energy.",
        highlights: [
          "Fashion & lifestyle — promotional reels for Bewakoof and Manyavar.",
          "EdTech — educational video content for Raising Superstars.",
          "Fintech & cybersecurity — explainer videos for Tradejini and Radware.",
          "Real estate — premium property showcase videos.",
          "Sustainable energy — EV and energy-innovation content with Log9 Materials.",
          "Design — static and motion graphics for Pizza Hut, Physics Wallah and Cosmos, plus banners, ad creatives and brand kits.",
        ],
        skills: ["Sony FX3 · FX9 · ZV-E1", "Canon R6", "Premiere Pro", "After Effects", "Photoshop"],
      },
    ],
  },
  {
    id: "ineuron",
    company: "iNeuron",
    note: "Acquired by Physics Wallah",
    location: "Bengaluru, India",
    mode: "On-site",
    roles: [
      {
        title: "Associate Manager",
        start: "2023-11",
        end: "2024-03",
        summary: "Led end-to-end media production across campaigns, from pre-production to delivery.",
        highlights: [
          "Handled concepts, scripts, storyboards, talent casting and budget planning.",
          "Supervised on-set crew, equipment and talent to deliver the creative vision on time and on budget.",
          "Directed video editing, sound design, visual effects and quality control.",
          "Led and mentored the creative team while running multiple projects in parallel.",
        ],
        skills: ["Production management", "Direction", "Budgeting", "Team leadership"],
      },
      {
        title: "Senior Associate",
        start: "2023-04",
        end: "2023-11",
        summary: "Filmed and edited content for a consumer brand.",
        highlights: [
          "Shot and edited videos that performed on YouTube, TikTok and Reels.",
          "Worked across Final Cut Pro, Premiere Pro, After Effects, Lightroom and Photoshop.",
          "Managed several projects at once in a fast-paced team.",
        ],
        skills: ["Final Cut Pro", "Premiere Pro", "After Effects"],
      },
      {
        title: "Media Executive",
        start: "2022-06",
        end: "2023-03",
        summary: "Produced the company's ad videos from shoot to final edit with a small team.",
        highlights: [
          "Operated digital video cameras, gimbals and lighting on set.",
          "Owned the final edit — colour correction, video and audio mixing, and green-screen compositing.",
          "Created motion graphics in After Effects and Final Cut Pro.",
        ],
        skills: ["Cinematography", "Colour", "Green screen", "Motion graphics"],
      },
    ],
  },
  {
    id: "freelance-2016",
    company: "Freelance",
    location: "Bengaluru, India",
    mode: "Independent",
    roles: [
      {
        title: "Video Editor & Content Creator",
        start: "2016-01",
        end: "2022-05",
        summary: "Fashion and lifestyle content for clothing and grooming brands.",
        highlights: [
          "Created fashion and lifestyle videos and reels with high visual appeal and brand consistency.",
          "Managed high-volume photography projects with strict quality control.",
          "Helped select and curate the final key set of photos for promotion and marketing.",
        ],
        skills: ["Video editing", "Reels", "Photography"],
      },
    ],
  },
];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const parse = (ym) => {
  if (!ym) {
    const now = new Date();
    return { y: now.getFullYear(), m: now.getMonth() + 1 };
  }
  const [y, m] = ym.split("-").map(Number);
  return { y, m };
};

export const formatMonth = (ym) => {
  if (!ym) return "Present";
  const { y, m } = parse(ym);
  return `${MONTHS[m - 1]} ${y}`;
};

/** Whole months between two "YYYY-MM" dates, counting both ends (LinkedIn style). */
export const monthsBetween = (start, end) => {
  const a = parse(start);
  const b = parse(end);
  return (b.y - a.y) * 12 + (b.m - a.m) + 1;
};

export const formatDuration = (months) => {
  const y = Math.floor(months / 12);
  const m = months % 12;
  const parts = [];
  if (y) parts.push(`${y} yr${y > 1 ? "s" : ""}`);
  if (m) parts.push(`${m} mo${m > 1 ? "s" : ""}`);
  return parts.join(" ") || "1 mo";
};

/** Start/end span for a company across all its roles. */
export const companySpan = (entry) => {
  const starts = entry.roles.map((r) => r.start).sort();
  const current = entry.roles.some((r) => !r.end);
  const ends = entry.roles.map((r) => r.end).filter(Boolean).sort();
  const start = starts[0];
  const end = current ? "" : ends[ends.length - 1];
  return { start, end, current, months: monthsBetween(start, end) };
};
