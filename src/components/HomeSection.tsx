import { useEffect, useState } from "react";
import { ArrowDownRight, Mic, Sparkles } from "lucide-react";
import type { ProfileConfig } from "../data/portfolio";
import type { SectionId } from "./Navbar";

interface HomeSectionProps {
  profile: ProfileConfig;
  onNavigate: (sectionId: SectionId) => void;
}

export function HomeSection({ profile, onNavigate }: HomeSectionProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  const imagePath = profile.image.trim();

  useEffect(() => {
    setImageLoaded(false);
    setImageFailed(false);
  }, [imagePath]);

  const shouldTryImage = imagePath.length > 0 && !imageFailed;

  return (
    <section id="home" className="section hero" aria-labelledby="hero-heading">
      <div className="container hero__grid">
        <div className="hero__content">
          <div className="hero__roles-pill">
            <span className="hero__live-dot" aria-hidden="true" />
            <span>Creator &amp; Broadcast Personality</span>
          </div>

          <h1 id="hero-heading" className="hero__name">
            {profile.name}
          </h1>

          <p className="hero__title">{profile.title}</p>

          <div className="hero__intro-card">
            <p className="hero__intro">“{profile.intro}”</p>
          </div>

          <div className="hero__actions">
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => onNavigate("portfolio")}
            >
              <span>Explore My Work</span>
              <ArrowDownRight size={18} aria-hidden="true" />
            </button>

            <button
              type="button"
              className="btn btn--secondary"
              onClick={() => onNavigate("contact")}
            >
              <span>Let&apos;s Collaborate</span>
              <Sparkles size={18} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="hero__portrait-wrap">
          <div className="hero__portrait-card">
            <div className="hero__portrait-frame">
              {(!shouldTryImage || !imageLoaded) && (
                <div className="hero__portrait-placeholder" aria-hidden={shouldTryImage && imageLoaded}>
                  <div className="hero__portrait-rings">
                    <span className="hero__portrait-initials">{profile.initials}</span>
                  </div>
                  <p className="hero__portrait-caption">{profile.name}</p>
                  <p className="hero__portrait-hint">
                    Add portrait at <code>{imagePath || "/images/profile.jpg"}</code>
                  </p>
                </div>
              )}

              {shouldTryImage && (
                <img
                  src={imagePath}
                  alt={profile.name}
                  className={`hero__portrait-img ${imageLoaded ? "" : "hero__portrait-img--loading"}`}
                  onLoad={() => setImageLoaded(true)}
                  onError={() => {
                    setImageFailed(true);
                    setImageLoaded(false);
                  }}
                />
              )}
            </div>

            <div className="hero__portrait-footer">
              <span>{profile.name}</span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                <Mic size={15} aria-hidden="true" />
                <span>On Air · On Camera</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
