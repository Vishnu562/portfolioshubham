import { useState } from "react";
import { Headphones, Radio, Video } from "lucide-react";
import type { RadioAudioItem, RadioVideoItem } from "../data/portfolio";

interface RadioPlayerProps {
  audioItems: RadioAudioItem[];
  videoItems: RadioVideoItem[];
}

function RadioAudioCard({ item }: { item: RadioAudioItem }) {
  const [hasError, setHasError] = useState(false);

  return (
    <article className="radio-card">
      <div className="radio-card__meta">
        <span className="media-card__tag">
          <Headphones size={14} style={{ marginRight: "6px" }} aria-hidden="true" />
          {item.station}
        </span>
        <span className="timeline__badge">{item.language}</span>
      </div>

      {item.title && <h4 className="brand-card__title">{item.title}</h4>}
      {item.description && <p className="brand-card__desc">{item.description}</p>}

      {hasError ? (
        <div className="media-error-box">
          Unable to load audio file <code>{item.src}</code>.
        </div>
      ) : (
        <audio
          className="radio-card__audio"
          controls
          preload="metadata"
          src={item.src}
          onError={() => setHasError(true)}
        >
          Your browser does not support the audio element.
        </audio>
      )}
    </article>
  );
}

function RadioVideoCard({ item }: { item: RadioVideoItem }) {
  const [hasError, setHasError] = useState(false);

  return (
    <article className="radio-card">
      <div className="radio-card__meta">
        <span className="media-card__tag">
          <Video size={14} style={{ marginRight: "6px" }} aria-hidden="true" />
          {item.station}
        </span>
        <span className="timeline__badge">{item.language}</span>
      </div>

      {item.title && <h4 className="brand-card__title">{item.title}</h4>}
      {item.description && <p className="brand-card__desc">{item.description}</p>}

      {hasError ? (
        <div className="media-error-box">
          Unable to load radio video clip <code>{item.src}</code>.
        </div>
      ) : (
        <video
          className="radio-card__video"
          controls
          playsInline
          preload="metadata"
          poster={item.thumbnail?.trim() || undefined}
          src={item.src}
          onError={() => setHasError(true)}
        />
      )}
    </article>
  );
}

export function RadioPlayer({ audioItems, videoItems }: RadioPlayerProps) {
  const validAudio = audioItems.filter((item) => item.src.trim().length > 0);
  const validVideo = videoItems.filter((item) => item.src.trim().length > 0);
  const hasRecordings = validAudio.length > 0 || validVideo.length > 0;

  return (
    <div className="portfolio-subsection" aria-labelledby="radio-work-heading">
      <div className="subsection-header">
        <h3 id="radio-work-heading" className="subsection-title">
          D. Radio Work
        </h3>
        <span className="subsection-meta">Broadcast Airchecks &amp; Studio Clips</span>
      </div>

      {!hasRecordings ? (
        <article className="radio-empty-card">
          <div className="radio-empty-card__visual" aria-hidden="true">
            <Radio size={44} />
          </div>

          <div>
            <span className="media-card__tag" style={{ marginBottom: "10px" }}>
              Audio &amp; Studio Clips Ready
            </span>
            <h4 className="brand-card__title" style={{ marginBottom: "8px" }}>
              Radio Recordings Coming Soon
            </h4>
            <p className="brand-card__desc" style={{ display: "block" }}>
              Add MP3 airchecks to <code>public/audio/radio/</code> or studio video clips to{" "}
              <code>public/videos/radio/</code> and register them under <code>radioAudio</code> or{" "}
              <code>radioVideos</code> in <code>src/data/portfolio.ts</code>. Players with station
              and language details will render here automatically.
            </p>
          </div>
        </article>
      ) : (
        <div className="radio-grid">
          {validAudio.map((item) => (
            <RadioAudioCard key={item.id} item={item} />
          ))}
          {validVideo.map((item) => (
            <RadioVideoCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}
