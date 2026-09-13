/**
 * Turns a YouTube / Vimeo / Google Drive / direct video link into
 * something the player can embed. Returns null for an empty link.
 */
export function parseVideo(url) {
  if (!url) return null;

  const yt = url.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/);
  if (yt) {
    return {
      type: "embed",
      src: `https://www.youtube-nocookie.com/embed/${yt[1]}?autoplay=1&rel=0&modestbranding=1&playsinline=1`,
    };
  }

  const vimeo = url.match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/([\w]+))?/);
  if (vimeo) {
    const hash = vimeo[2] ? `&h=${vimeo[2]}` : "";
    return { type: "embed", src: `https://player.vimeo.com/video/${vimeo[1]}?autoplay=1&dnt=1${hash}` };
  }

  const drive = url.match(/drive\.google\.com\/(?:file\/d\/|open\?id=)([\w-]+)/);
  if (drive) {
    return { type: "embed", src: `https://drive.google.com/file/d/${drive[1]}/preview` };
  }

  return { type: "file", src: url };
}
