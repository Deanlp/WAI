"use client";

import { useState } from "react";
import { PlayCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

type Props =
  | { type: "youtube"; embedUrl: string; title: string }
  | { type: "mp4"; src: string; title: string };

/**
 * Data-conscious video: nothing is downloaded until the learner taps
 * "Play video" (no thumbnails, no autoplay on page load, preload="none").
 */
export function VideoEmbed(props: Props) {
  const [show, setShow] = useState(false);

  if (!show) {
    return (
      <div className="flex flex-col items-start gap-3 rounded-xl border border-dashed bg-muted/60 p-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">
          <strong className="text-foreground">Optional video.</strong> The full lesson is written below – only play this if
          you have data to spare.
        </p>
        <Button variant="outline" onClick={() => setShow(true)}>
          <PlayCircle aria-hidden="true" /> Play video
        </Button>
      </div>
    );
  }

  if (props.type === "youtube") {
    return (
      <div className="aspect-video w-full overflow-hidden rounded-xl bg-black">
        <iframe
          src={props.embedUrl}
          title={props.title}
          className="h-full w-full"
          loading="lazy"
          allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; autoplay"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
    );
  }

  return (
    <video controls preload="none" playsInline className="w-full rounded-xl bg-black" aria-label={props.title}>
      <source src={props.src} type="video/mp4" />
      Your browser can&apos;t play this video. The written lesson below covers everything.
    </video>
  );
}
