import React from "react";
import { Link } from "react-router-dom";
import { useTitle } from "../lib/hooks";

export default function NotFound() {
  useTitle("Not found");
  return (
    <main className="container-x pt-40 md:pt-56 min-h-[60vh]">
      <p className="eyebrow">Error 404 · Scene missing</p>
      <h1 className="mt-5 font-serif text-[clamp(3rem,8vw,7rem)] leading-[0.95] tracking-tight">
        This take didn’t <span className="italic text-dim">make the cut.</span>
      </h1>
      <Link to="/library" className="mt-10 inline-block link-u text-paper">Back to the library →</Link>
    </main>
  );
}
