/*
 * ─────────────────────────────────────────────────────────────
 *  LIBRARY — your videos, graphics and scripts
 * ─────────────────────────────────────────────────────────────
 *  Everything plays or opens straight from Google Drive; nothing
 *  is downloaded. To add a piece:
 *
 *   1. In Drive, set the file to "Anyone with the link can view".
 *   2. Copy its link, e.g. https://drive.google.com/file/d/1AbC…xyz/view
 *      The part between /d/ and /view is the file ID.
 *   3. Copy a block below into the right section and paste the ID.
 *
 *  Fields:
 *    title     Name shown on the card
 *    drive     Google Drive file ID
 *    category  Groups items in the category filter
 *    client    Optional brand or channel
 *    format    "vertical" for Reels/Shorts, "square" for posts
 *    pdf       true for PDF files
 *    youtube   YouTube video ID (the part after watch?v=) — plays
 *              instantly and uses YouTube's thumbnail automatically
 *    video     Optional Vimeo or other link — plays instead of Drive
 *              (YouTube and Vimeo autoplay; Drive needs one tap)
 *    showcase  true = pin to the showcase at the top of the Library
 *    noThumb   true if Drive's thumbnail is a blank first frame and
 *              there is no poster in public/thumbs; shows a title slate
 *
 *  Posters: frames picked from each Drive video live in public/thumbs
 *  (listed in posters.json) and are used automatically.
 *    featured  true = also show on the home page (keep it to ~4)
 * ─────────────────────────────────────────────────────────────
 */

import POSTERS from "./posters.json";

// Showcases — company work pinned to the top of the Library, in this order
const SHOWCASES = [
  {
    id: "accenture",
    company: "Accenture",
    heading: ["Highlights from", "Accenture."],
    items: [
      { title: "Stranger Things Season 5 · VFX Breakdown", client: "Accenture", youtube: "zAyxknn3gsc", featured: true },
      { title: "Avatar: The Last Airbender Season 2 · VFX Breakdown", client: "Accenture", youtube: "3v2d2QnVJ20", featured: true },
      { title: "Empowering Film Creatives with Digital Twins", client: "Accenture · Walt Disney Studios", youtube: "Uys_ofb75iU", featured: true },
      { title: "Accenture Song at Cannes Lions 2026", client: "Accenture Song", youtube: "pTJQGdQ-xuk", featured: true },
      { title: "Brand Evolution 2026", client: "Accenture", youtube: "9sf2oWTum3Y" },
      { title: "Accenture at Dreamforce 2026", client: "Accenture", youtube: "OGRx7Ze8yEQ" },
    ],
  },
  {
    id: "movate",
    company: "Movate",
    heading: ["Rizzle & Movate,", "in motion."],
    items: [
      { title: "How to Rizzle? · Tutorial for Creators", client: "Rizzle · Movate", youtube: "1G5r7m_TNC8", featured: true },
      { title: "Rizzle: Video Podcasts for 10x Growth", client: "Rizzle · Movate", youtube: "GA-VUPjVltA" },
      { title: "Rizzle Launches on Product Hunt", client: "Rizzle · Movate", youtube: "eaXnflansdU" },
      { title: "Introducing Movate Athena", client: "Movate", youtube: "sPvaTDOy4K8", featured: true },
      { title: "Movate AI: Unlock the Full Potential of AI", client: "Movate", youtube: "MocWrGeyAxA" },
      { title: "2024 Year-End Highlights", client: "Movate", youtube: "b4GEbIlty-I" },
    ],
  },
];

const VIDEOS = [
  // Fashion & brand reels
  { title: "Twilight Reel", drive: "1UDjytrm-axZRcj2KujwmYDb9plbKtHGb", category: "Fashion & Brand Reels", format: "vertical" },
  { title: "Harry Potter Collection", client: "Bewakoof", drive: "1v048sQAHBxVB74gtoV8vJc4V4sfBJD7u", category: "Fashion & Brand Reels", format: "vertical" },
  { title: "Bomber Jacket Reel", drive: "1udsxCLBt0p1nqmJuH8ZzlsBlpeJe8wX9", category: "Fashion & Brand Reels", format: "vertical" },
  { title: "Tees Hunt Reel", drive: "1szivmnZe9BgMT_ne-RLYrXAwui1Jo2BL", category: "Fashion & Brand Reels", format: "vertical" },
  { title: "Jewellery", drive: "1_tGphnkzq_b_UDZ77YhhTDmaBkWs8OpA", category: "Fashion & Brand Reels", format: "vertical" },
  { title: "Black Smoke", drive: "1JbQqnjPEry-td9U8EEyEWMvbZSVKBWsX", category: "Fashion & Brand Reels" },
  { title: "Smoke — Vertical Cut", drive: "1lfJ9xw6GIo8xfSGn3B0PKFfwbe-war-q", category: "Fashion & Brand Reels", format: "vertical" },
  { title: "Foosball", drive: "1_2hkG0y3L2MWZ00DqwBKTY1lJ_wj57YV", category: "Fashion & Brand Reels", format: "vertical" },

  // Ads & promos
  { title: "Cosmos", client: "Cosmos", drive: "1bgbkGwTINxKGDwfHVVxgKnX9Z_4V2dgg", category: "Ads & Promos", featured: true },
  { title: "Pizza Hut Promo", client: "Pizza Hut", drive: "1KksGJ9GoSE7VUws2fmVXxO6vR4qNcb3Z", category: "Ads & Promos" },
  { title: "GMAT Plans Ad", client: "Target Test Prep", drive: "1-q5VDhPjU3YQ6evS2JkaD_uaugO7ahQO", category: "Ads & Promos" },
  { title: "Ad Film", client: "Supahub", drive: "1reMPgNBRFGgQWCjoIWORm2uF4WnkoIm5", category: "Ads & Promos" },
  { title: "App Intro", client: "Tradejini", drive: "1ivl6x0xN1wcX2TNAg5lMTtivVgkULLuf", category: "Ads & Promos" },
  { title: "Dekho Andaman", client: "Dekho Andaman", drive: "1N-no3ckG7yJiMruX0dA-8zpuH2AEd9Y4", category: "Ads & Promos" },
  { title: "Potopedia", client: "Potopedia", drive: "1AhvK9VMr6gcnELv_GuvUwmjLdkf3ZZ8t", category: "Ads & Promos" },
  { title: "Phone App Promo", drive: "1ynoKINbAxQ4jnBfYRH-_Uo4d6FFcCy-7", category: "Ads & Promos" },
  { title: "NEO Hackathon 5", client: "iNeuron", drive: "116Jau7czZViOzIgRuYbG0KBgzI5YO6MH", category: "Ads & Promos" },

  // Motion design
  { title: "Wedding Invitation", drive: "1kthVEzJWZfSFi8mkTP9ctXzlI8snw-zo", category: "Motion Design", format: "portrait" },

  // Explainers & animation
  { title: "Bot Manager", client: "Radware", drive: "1_FdYS_xeyU-Qye80beYa9LG6G_ufwDyl", category: "Explainers & Animation", featured: true },
  { title: "The Evolution of Money", client: "House of Web3", drive: "1VR0ryQbmJ0oLFf39mCcJXdXfxy23oJ6f", category: "Explainers & Animation", format: "vertical" },
  { title: "Programmer Imposter Syndrome", drive: "1pYhSa4BTUG7pj1xlPQV-QokJrLcyslPy", category: "Explainers & Animation", format: "vertical" },
  { title: "Software Engineer Skills", drive: "1BGZwABDCaV6ghJPsHewoHso8JwrHxqmW", category: "Explainers & Animation", format: "vertical" },
  { title: "IIT Animation", drive: "1oMrL4RuDAhqcvV81FRZve-jpLO8z92HC", category: "Explainers & Animation" },
  { title: "Gautam Buddha", drive: "11LFiyFQ0VTNe9arcRep8QVcitRo4R5e0", category: "Explainers & Animation" },

  // Reels & social
  { title: "Domain Names Were Free in 1995", drive: "1xx-QevhbVeKKDMDjji8W8ymApUolgr5s", category: "Reels & Social", format: "vertical" },
  { title: "Doordarshan News", drive: "1hK0qBA4wySUWYpMl_vWfqy2c91m5hPDy", category: "Reels & Social", format: "vertical" },
  { title: "Heaven or Hell", drive: "1hDdmUGxEGo31o6Zj6PWzeadCvW19le9B", category: "Reels & Social", format: "vertical" },
  { title: "Keys Chupane Ki Jagah", drive: "1nwpJTxGrmM7duj8LYmkdCXbgevrBsPMp", category: "Reels & Social", format: "vertical" },
  { title: "Project Ke Naam Pe Kuch Bhi", drive: "1MjwFyjY0TY5tqzvS0kIfMV36K4Qg3y6p", category: "Reels & Social", format: "vertical" },
  { title: "What Is Generative AI", drive: "1QZEBIY2lx4XIFsM_ftB1Y0cYQ_gJskSv", category: "Reels & Social", format: "vertical" },
  { title: "Knowledge & Fun Facts", drive: "1Bant4gGrWS9NnZtnB78ptCDmSneiJ5rZ", category: "Reels & Social", format: "vertical" },
  { title: "5 Ways to Beat Imposter Syndrome", drive: "1dJk3Ch01M2pj326A-bRZVK0v34_MD4ki", category: "Reels & Social", format: "vertical" },
  { title: "Merry Christmas", client: "iNeuron", drive: "1DtZsC8hIXU4XPAITV2Xm7sQAiH2dBvn8", category: "Reels & Social", format: "vertical" },
  { title: "Pondicherry", client: "Personal", drive: "1AFa3sBb-pAjgWvNv8lwz91lXfvsplAqG", category: "Reels & Social" },

  // YouTube
  { title: "Web Developer Roadmap", drive: "13SdULABifICD9m1kcJsvlfXw1-KSJnFt", category: "YouTube" },
  { title: "Mechanical Engineer to Data Analyst", drive: "1XPAkCkjMrS5_JT46dB01hmsdAoqlmSm-", category: "YouTube" },
  { title: "Mastering Python — Live Announcement", client: "iNeuron", drive: "1NWuFGdRsLCHJ7VdnUgRe8r_wZ0vhc6Ui", category: "YouTube" },
  { title: "Scary Bear Attack", client: "Adarsh Patel", drive: "1ViC6bXjIQwbNh_vX7e2BxkmXZ1-r7gm3", category: "YouTube" },
  { title: "DevOps Live", drive: "1NIyLroCrYdhr-5xjwMDUFXnwoXEoL8y6", category: "YouTube" },
  { title: "Channel Intro", client: "Priya Bhatia", drive: "1jdHTBMX1HOaRQWm_6AJM_3MPF1Kpe8Iy", category: "YouTube" },
  { title: "Channel Outro", client: "Priya Bhatia", drive: "1l5N5iVMPAW3NKVya75ggRHbkNBvFdu-6", category: "YouTube" },
  { title: "HackerRank Series Intro", client: "Shivan", drive: "1M0UCOfffyzbWjVcmSaZjcjzC1evpKg-P", category: "YouTube" },
  { title: "Podcast Intro", client: "Sridhar", drive: "1Wx5aoqstkw3Q2TznJO-Sh0yokABHSkPG", category: "YouTube" },
  { title: "YouTube Intro", drive: "1eTCVM0-x99XYsIPp6MNgZLpFShEmKD4h", category: "YouTube" },

  // Behind the scenes
  { title: "Shoot with Telusko", client: "Navin Reddy", drive: "1Z0HF-8BnWiUCnTdUFuZn8eQUA9RC0cOK", category: "Behind the Scenes", format: "vertical" },
  { title: "Office Shoot", drive: "1KZsb8itZcsAcIrdGuLGIJTxEWfdRE1Ap", category: "Behind the Scenes", format: "vertical" },
];

const GRAPHICS = [
  { title: "Ultimate Creator's Laptop Series", client: "Posspole", drive: "1Klh6VLJfIUR9wf6pvfgCC4CWJAx57eTY", category: "Ad Creatives", format: "square" },
  { title: "Laptop Series — Variant", client: "Posspole", drive: "1a1Txo03-PVomELR12VGRDyqG7hIf5RmM", category: "Ad Creatives", format: "square" },
  { title: "Smart Charging", client: "Log9 Materials", drive: "1twarA5itQshPi55eojxpQraSZeVn4hZe", category: "Ad Creatives", format: "square" },
  { title: "The Pattern Most Players Miss", drive: "16lvkC01-A8QWt30bExWBCXHTFlLgyOuB", category: "Thumbnails & Key Art", format: "square" },
  { title: "What Casino Mathematicians Don't Tell You", drive: "1FrTffH2f93aDDp5x99v-_7Nf7o0AwM8e", category: "Thumbnails & Key Art", format: "square" },
  { title: "App Thumbnail", client: "Tradejini", drive: "11oH3YhYb1j2N6h9hSrHLKTEGNj1n9Lps", category: "Thumbnails & Key Art" },
  { title: "Brand Guidelines", client: "Cueball Creatives", drive: "1MIwsSwABMdZR8IC1mGVvvDA5DbiPA4bJ", category: "Brand Identity", pdf: true },
];

const SCRIPTS = [
  { title: "Script", client: "Astrotalk", drive: "1Xya5SkPrU4aeyGSmvZQ9IE4CMqunIPx7", category: "Scripts & Storyboards", pdf: true, format: "portrait" },
  { title: "Script & Storyboarding", drive: "1-rekfa0fKLK2hQ-OLQ9GruSOjIH1b3b_", category: "Scripts & Storyboards", pdf: true, format: "portrait" },
];

/* ───────────── helpers (no need to edit below) ───────────── */

export const TYPES = [
  { id: "video", label: "Video" },
  { id: "graphic", label: "Graphics" },
  { id: "script", label: "Scripts" },
];

export const driveThumb = (id, width = 1280) => `https://drive.google.com/thumbnail?id=${id}&sz=w${width}`;
export const driveView = (id) => `https://drive.google.com/file/d/${id}/view`;
export const drivePreview = (id) => `https://drive.google.com/file/d/${id}/preview`;
const ytWatch = (id) => `https://www.youtube.com/watch?v=${id}`;
const ytThumb = (id, quality) => `https://i.ytimg.com/vi/${id}/${quality}.jpg`;

const slugify = (s) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-");

const seen = new Set();
const withMeta = (type) => (item) => {
  let slug = slugify(item.client && item.client !== "Personal" ? `${item.client} ${item.title}` : item.title);
  while (seen.has(slug)) slug += "-2";
  seen.add(slug);
  return {
    ...item,
    type,
    slug,
    video: item.video || (item.youtube ? ytWatch(item.youtube) : ""),
    cover:
      item.cover ??
      (item.youtube
        ? ytThumb(item.youtube, "maxresdefault")
        : item.drive && POSTERS[item.drive]
          ? `/thumbs/${item.drive}.jpg`
          : item.drive && !item.noThumb
            ? driveThumb(item.drive)
            : ""),
    coverFallback: item.youtube ? ytThumb(item.youtube, "hqdefault") : "",
    host: item.youtube ? "YouTube" : item.drive ? "Google Drive" : "",
    href: item.youtube ? ytWatch(item.youtube) : item.drive ? driveView(item.drive) : item.video || "",
  };
};

export const LIBRARY = [
  ...SHOWCASES.flatMap((group) => group.items.map((i) => ({ ...withMeta("video")({ category: group.company, ...i }), showcase: group.id }))),
  ...VIDEOS.map(withMeta("video")),
  ...GRAPHICS.map(withMeta("graphic")),
  ...SCRIPTS.map(withMeta("script")),
];

export const getItem = (slug) => LIBRARY.find((i) => i.slug === slug);
export const getFeatured = () => LIBRARY.filter((i) => i.featured);
export const getShowcases = () =>
  SHOWCASES.map((group) => ({ ...group, items: LIBRARY.filter((i) => i.showcase === group.id) }));

/** Categories (with counts) for the given list, in order of first appearance. */
export function getCategories(items) {
  const counts = new Map();
  items.forEach((i) => counts.set(i.category, (counts.get(i.category) || 0) + 1));
  return [...counts].map(([name, count]) => ({ name, count }));
}
