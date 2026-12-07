import { useEffect, useState } from "react";
import { Play } from "lucide-react";
import type { InstagramVideoConfig } from "../data/portfolio";

interface InstagramGalleryProps {
  video: InstagramVideoConfig;
}

export function InstagramGallery({ video }: InstagramGalleryProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  const src = video.src.trim();
  const hasVideo = src.length > 0;

  useEffect(() => {
    setIsPlaying(false);
    setVideoFailed(false);
  }, [src]);

  return (
    <div className="portfolio-subsection" aria-labelledby="instagram-heading">
      <div className="subsection-header">
        <h3 id="instagram-heading" className="subsection-title">
          C. Instagram Content
        </h3>
        <span className="subsection-meta">Featured Vertical Reel (9:16)</span>
      </div>

      <article className="instagram-showcase">
        <div className="instagram-frame">
          {hasVideo && isPlaying && !videoFailed ? (
            <video
              className="instagram-frame__video"
              src={src}
              controls
              autoPlay
              playsInline
              preload="metadata"
              onError={() => {
                setVideoFailed(true);
                setIsPlaying(false);
              }}
            />
          ) : hasVideo ? (
            <>
              <video
                className="instagram-frame__video"
                src={src}
                muted
                autoPlay
                loop
                playsInline
                preload="metadata"
                aria-label="Instagram reel preview"
                onError={() => setVideoFailed(true)}
              />
              {!videoFailed && (
                <button
                  type="button"
                  className="brand-card__play-overlay"
                  aria-label="Play Instagram reel"
                  onClick={() => setIsPlaying(true)}
                >
                  <span className="brand-card__play-circle">
                    <Play size={24} fill="currentColor" aria-hidden="true" />
                  </span>
                </button>
              )}
            </>
          ) : (
            <div className="instagram-frame__placeholder">
              <span>Instagram Reel</span>
            </div>
          )}
        </div>
      </article>
    </div>
  );
}
