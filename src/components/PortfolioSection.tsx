import { ExternalLink, Youtube } from "lucide-react";
import type { PortfolioConfig } from "../data/portfolio";
import { BrandGallery } from "./BrandGallery";
import { InstagramGallery } from "./InstagramGallery";

interface PortfolioSectionProps {
  youtubeVideos: PortfolioConfig["youtubeVideos"];
  brandVideos: PortfolioConfig["brandVideos"];
  instagramVideo: PortfolioConfig["instagramVideo"];
}

function extractYouTubeId(rawUrl: string): string | null {
  try {
    const parsed = new URL(rawUrl);
    const host = parsed.hostname.replace(/^www\./, "");

    if (host === "youtu.be") {
      return parsed.pathname.split("/").filter(Boolean)[0] ?? null;
    }

    if (host === "youtube.com" || host === "m.youtube.com") {
      if (parsed.pathname.startsWith("/shorts/")) {
        return parsed.pathname.split("/").filter(Boolean)[1] ?? null;
      }
      if (parsed.pathname.startsWith("/embed/")) {
        return parsed.pathname.split("/").filter(Boolean)[1] ?? null;
      }
      return parsed.searchParams.get("v");
    }
  } catch {
    return null;
  }

  return null;
}

export function PortfolioSection({
  youtubeVideos,
  brandVideos,
  instagramVideo,
}: PortfolioSectionProps) {
  return (
    <section id="portfolio" className="section" aria-labelledby="portfolio-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Selected &amp; Upcoming Work</span>
          <h2 id="portfolio-heading" className="section-title">
            Portfolio
          </h2>
          <p className="section-subtitle">
            YouTube storytelling, branded video campaigns, vertical social reels, and radio
            broadcasts.
          </p>
        </div>

        {/* A. YouTube Work */}
        <div className="portfolio-subsection" aria-labelledby="youtube-work-heading">
          <div className="subsection-header">
            <h3 id="youtube-work-heading" className="subsection-title">
              A. Long Form Video
            </h3>
            <span className="subsection-meta">Long-Form (16:9)</span>
          </div>

          <div className="youtube-long-form">
            {youtubeVideos.filter((video) => video.format === "long").map((video) => {
              const videoId = extractYouTubeId(video.url);
              return (
                <article key={video.id} className="media-card youtube-card--long">
                  <div className="youtube-frame youtube-frame--16-9">
                    {videoId ? (
                      <iframe
                        src={`https://www.youtube.com/embed/${videoId}?rel=0`}
                        title={video.label}
                        loading="lazy"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                      />
                    ) : (
                      <div className="media-error-box">Invalid YouTube URL configured.</div>
                    )}
                  </div>
                  <div className="media-card__footer">
                    <div>
                      <span className="media-card__tag">
                        <Youtube size={14} style={{ marginRight: "6px" }} aria-hidden="true" />
                        Long-Form (16:9)
                      </span>
                      <h4 className="media-card__title">{video.label}</h4>
                    </div>
                    <a
                      href={video.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--secondary btn--sm"
                    >
                      <span>Watch on YouTube</span>
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="youtube-short-section">
            <div className="subsection-header youtube-short-header">
              <h3 className="subsection-title">B. Short Form Videos</h3>
              <span className="subsection-meta">Short Form (9:16)</span>
            </div>
            <div className="youtube-shorts-grid">
              {youtubeVideos.filter((video) => video.format === "short").map((video) => {
                const videoId = extractYouTubeId(video.url);
                return (
                  <article key={video.id} className="media-card youtube-card--short">
                    <div className="youtube-frame youtube-frame--9-16">
                      {videoId ? (
                        <iframe
                          src={`https://www.youtube.com/embed/${videoId}?rel=0`}
                          title={video.label}
                          loading="lazy"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          referrerPolicy="strict-origin-when-cross-origin"
                          allowFullScreen
                        />
                      ) : (
                        <div className="media-error-box">Invalid YouTube URL configured.</div>
                      )}
                    </div>
                    <div className="media-card__footer">
                      <div>
                        <span className="media-card__tag">
                          <Youtube size={14} style={{ marginRight: "6px" }} aria-hidden="true" />
                          Short Form (9:16)
                        </span>
                        <h4 className="media-card__title">{video.label}</h4>
                      </div>
                      <a
                        href={video.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn--secondary btn--sm"
                      >
                        <span>Watch on YouTube</span>
                        <ExternalLink size={14} aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>

        {/* B. Brand and Reel Videos */}
        <BrandGallery projects={brandVideos} />

        {/* C. Instagram Gallery */}
        <InstagramGallery video={instagramVideo} />
      </div>
    </section>
  );
}
