import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import type { BrandVideoItem } from "../data/portfolio";
import { VideoCard } from "./VideoCard";

interface BrandGalleryProps {
  projects: BrandVideoItem[];
}

export function BrandGallery({ projects }: BrandGalleryProps) {
  const [activeProject, setActiveProject] = useState<BrandVideoItem | null>(null);
  const [videoError, setVideoError] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    setVideoError(false);
    if (activeProject) {
      closeButtonRef.current?.focus();
    }
  }, [activeProject]);

  useEffect(() => {
    if (!activeProject) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveProject(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeProject]);

  return (
    <div className="portfolio-subsection" aria-labelledby="brand-videos-heading">
      <div className="subsection-header">
        <h3 id="brand-videos-heading" className="subsection-title">
          B. Brand Videos
        </h3>
        <span className="subsection-meta">{projects.length} Brand Showcase Slots</span>
      </div>

      <div className="brand-grid">
        {projects.map((project, index) => (
          <VideoCard
            key={project.id}
            project={project}
            index={index}
            onPlay={(selected) => setActiveProject(selected)}
          />
        ))}
      </div>

      {activeProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="brand-modal-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setActiveProject(null);
            }
          }}
        >
          <div className="modal-panel">
            <div className="modal-header">
              <div>
                {activeProject.brand.trim() && (
                  <span className="brand-card__brand-label">{activeProject.brand.trim()}</span>
                )}
                <h4 id="brand-modal-title" className="modal-title">
                  {activeProject.title || activeProject.brand.trim()}
                </h4>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                className="modal-close"
                aria-label="Close video player"
                onClick={() => setActiveProject(null)}
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <div className="modal-body">
              {videoError ? (
                <div className="media-error-box">
                  Unable to load video from <code>{activeProject.src}</code>. Ensure the file is
                  placed in the matching <code>public/videos/brands/</code> folder.
                </div>
              ) : (
                <video
                  key={activeProject.src}
                  className="modal-video"
                  src={activeProject.src}
                  poster={activeProject.thumbnail.trim() || undefined}
                  controls
                  autoPlay
                  playsInline
                  preload="metadata"
                  onError={() => setVideoError(true)}
                />
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
