"use client";

import { useState } from "react";
import { site } from "@/lib/data";

/**
 * Shows public/me.jpg at its natural aspect ratio inside the gradient frame.
 * If the file doesn't exist (yet), falls back to the monogram placeholder —
 * so the site never shows a broken image.
 */
export default function PhotoFrame() {
  const [missing, setMissing] = useState(false);

  return (
    <div className="relative mx-auto w-full max-w-md rounded-3xl bg-gradient-to-br from-accent/60 via-transparent to-accent-2/60 p-px">
      {missing ? (
        <div className="flex aspect-square w-full items-center justify-center rounded-3xl bg-card">
          <span className="font-display text-8xl font-bold text-gradient select-none">
            {site.initials}
          </span>
        </div>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src="/me.jpg"
          alt={`${site.name} at his workstation`}
          className="block w-full rounded-3xl object-cover"
          onError={() => setMissing(true)}
        />
      )}
    </div>
  );
}
