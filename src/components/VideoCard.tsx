import { useEffect, useState } from "react";
import { ExternalLink, Play } from "lucide-react";
import type { BrandVideoItem } from "../data/portfolio";

interface VideoCardProps {
  project: BrandVideoItem;
  index: number;
  onPlay: (project: BrandVideoItem) => void;
}

export function VideoCard({ project, index, onPlay }: VideoCardProps) {
  const [thumbLoaded, setThumbLoaded] = useState(false);
  const [thumbFailed, setThumbFailed] = useState(false);

  const videoSrc = project.src.trim();
  const thumbSrc = project.thumbnail.trim();
  const brandName = project.brand.trim();
  const description = project.description.trim();
  const externalUrl = project.externalUrl.trim();

  const hasVideo = videoSrc.length > 0;
  const shouldTryThumb = thumbSrc.length > 0 && !thumbFailed;
  const slotNumber = String(index + 1).padStart(2, "0");

  useEffect(() => {
    setThumbLoaded(false);
    setThumbFailed(false);
  }, [thumbSrc]);

  return (
    <article className="brand-card">
      <div className="brand-card__media">
        {hasVideo && !shouldTryThumb && (
          <video
            className="brand-card__video-preview"
            src={videoSrc}
            muted
            autoPlay
            loop
            playsInline
            preload="metadata"
            aria-label={`${brandName || `Reel ${slotNumber}`} preview`}
          />
        )}

        {(!shouldTryThumb || !thumbLoaded) && !hasVideo && (
          <div className="brand-card__placeholder" aria-hidden={shouldTryThumb && thumbLoaded}>
            <div className="brand-card__placeholder-top">
              <span className="brand-card__slot">Reel {slotNumber}</span>
              <span className="brand-card__status-dot">
                {hasVideo ? "Video Ready" : "Asset Pending"}
              </span>
            </div>

            <div className="brand-card__placeholder-center">
              <span className="brand-card__slate-mark">{slotNumber}</span>
              <div className="brand-card__bars" aria-hidden="true">
                <span />
                <span />
                <span />
                <span />
              </div>
            </div>
          </div>
        )}

        {shouldTryThumb && (
          <img
            src={thumbSrc}
            alt={project.title || brandName || `Reel ${slotNumber}`}
            loading="lazy"
            className="brand-card__thumb"
            style={thumbLoaded ? undefined : { opacity: 0, position: "absolute", inset: 0 }}
            onLoad={() => setThumbLoaded(true)}
            onError={() => {
              setThumbFailed(true);
              setThumbLoaded(false);
            }}
          />
        )}

        {hasVideo && (
          <button
            type="button"
            className="brand-card__play-overlay"
            aria-label={`Watch ${project.title || brandName || `Reel ${slotNumber}`}`}
            onClick={() => onPlay(project)}
          >
            <span className="brand-card__play-circle">
              <Play size={22} fill="currentColor" aria-hidden="true" />
            </span>
          </button>
        )}
      </div>

      <div className="brand-card__body">
        {brandName && (
          <span className="brand-card__brand-label">{brandName}</span>
        )}

        {project.title && <h4 className="brand-card__title">{project.title}</h4>}

        {description && <p className="brand-card__desc">{description}</p>}

        {(hasVideo || externalUrl) && (
          <div className="brand-card__actions">
            {hasVideo && (
              <button
                type="button"
                className="btn btn--primary btn--sm"
                onClick={() => onPlay(project)}
              >
                <Play size={14} fill="currentColor" aria-hidden="true" />
                <span>Watch Video</span>
              </button>
            )}

            {externalUrl && (
              <a
                href={externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--secondary btn--sm"
              >
                <span>Campaign Link</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
