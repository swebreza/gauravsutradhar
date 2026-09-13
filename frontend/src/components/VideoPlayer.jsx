import React, { useState } from "react";
import { parseVideo } from "../lib/video";

/**
 * Shows the poster with a play button and only loads the real player
 * (YouTube, Vimeo, Drive or a video file) once it is clicked.
 */
export default function VideoPlayer({ url, poster, title, vertical = false, className = "" }) {
  const [playing, setPlaying] = useState(false);
  const video = parseVideo(url);
  if (!video) return null;

  const frame = vertical ? "aspect-[9/16] max-h-[82vh] mx-auto" : "aspect-video w-full";

  return (
    <div className={`relative overflow-hidden bg-ink-2 ${frame} ${className}`}>
      {playing ? (
        video.type === "embed" ? (
          <iframe
            src={video.src}
            title={title}
            className="absolute inset-0 h-full w-full"
            allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
            allowFullScreen
          />
        ) : (
          <video src={video.src} poster={poster} className="absolute inset-0 h-full w-full bg-black" controls autoPlay playsInline />
        )
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group absolute inset-0 h-full w-full text-left"
          data-cursor="Play"
          data-cursor-media
          aria-label={`Play ${title}`}
        >
          {poster && <span className="media-zoom absolute inset-0"><img src={poster} alt="" className="h-full w-full object-cover opacity-80" /></span>}
          <span className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
          <span className="vf" aria-hidden="true" />
          <span className="absolute left-5 bottom-5 md:left-8 md:bottom-7 flex items-center gap-4">
            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-paper/60 transition-colors duration-500 group-hover:bg-paper group-hover:text-ink">
              <svg width="14" height="16" viewBox="0 0 14 16" fill="currentColor" aria-hidden="true"><path d="M0 0l14 8-14 8z" /></svg>
            </span>
            <span className="eyebrow text-paper">Play film</span>
          </span>
        </button>
      )}
    </div>
  );
}
