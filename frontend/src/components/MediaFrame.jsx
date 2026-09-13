import React, { useState } from "react";

/**
 * A fixed-ratio frame for a library item. Landscape stills fill the frame;
 * vertical, square and document pieces sit uncropped on a dark mat.
 * Items without a usable thumbnail get a typographic title slate.
 */
export default function MediaFrame({ item, ratio = "aspect-[16/10]", className = "", eager = false }) {
  const [src, setSrc] = useState(item.cover);
  const [failed, setFailed] = useState(false);
  const showImage = src && !failed;
  const onError = () => (item.coverFallback && src !== item.coverFallback ? setSrc(item.coverFallback) : setFailed(true));
  const fill = !item.format || item.format === "landscape";

  return (
    <div className={`media-zoom relative overflow-hidden bg-ink-2 ${ratio} ${className}`}>
      {showImage ? (
        <img
          src={src}
          alt={item.title}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={onError}
          className={`absolute inset-0 h-full w-full ${fill ? "object-cover" : `object-contain ${item.format === "vertical" ? "py-0" : "p-[6%]"}`}`}
        />
      ) : (
        <Slate item={item} />
      )}
      {item.format === "vertical" && (
        <span className="absolute right-3 top-3 font-mono text-[10px] tracking-[0.12em] text-paper/80 bg-ink/70 px-2 py-1">9:16</span>
      )}
    </div>
  );
}

function Slate({ item }) {
  return (
    <div className="absolute inset-0 flex flex-col justify-between bg-ink-3 p-5 md:p-6">
      <span className="vf" aria-hidden="true" />
      <p className="font-mono text-[10px] tracking-[0.14em] text-faint uppercase pl-6">{item.category}</p>
      <p className="font-serif text-[clamp(1.35rem,2.2vw,1.9rem)] leading-tight text-paper/90 max-w-[85%]">{item.title}</p>
      <p className="font-mono text-[10px] tracking-[0.14em] text-faint uppercase">
        {item.client || (item.type === "video" ? "Film" : item.pdf ? "PDF" : "Artwork")}
      </p>
    </div>
  );
}
