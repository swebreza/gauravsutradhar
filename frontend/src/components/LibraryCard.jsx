import React from "react";
import MediaFrame from "./MediaFrame";

const ACTION = { video: "Play", graphic: "View", script: "Read" };

/** A frame in the library grid; opening it is handled by the parent. */
export default function LibraryCard({ item, number, onOpen }) {
  const action = item.pdf && item.type === "graphic" ? "Read" : ACTION[item.type];
  return (
    <button
      type="button"
      onClick={() => onOpen(item)}
      className="group block w-full text-left"
      data-cursor={action}
      data-cursor-media
      aria-label={`${action} ${item.title}${item.client ? ` for ${item.client}` : ""}`}
    >
      <div className="relative">
        <MediaFrame item={item} />
        {item.type === "video" && (
          <span className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ink/70 border border-paper/50">
              <svg width="12" height="14" viewBox="0 0 14 16" fill="#ebe5dc" aria-hidden="true"><path d="M0 0l14 8-14 8z" /></svg>
            </span>
          </span>
        )}
      </div>

      <div className="mt-3.5 flex items-baseline justify-between gap-4">
        <h3 className="font-serif text-[21px] leading-tight">
          <span className="transition-colors duration-300 group-hover:text-amber">{item.title}</span>
        </h3>
        {number && <span className="font-mono text-[11px] text-faint shrink-0">{number}</span>}
      </div>
      <p className="mt-0.5 text-[14px] text-dim">
        {item.client && <>{item.client} <span className="text-faint">·</span> </>}
        <span className="text-faint">{item.category}</span>
      </p>
    </button>
  );
}
