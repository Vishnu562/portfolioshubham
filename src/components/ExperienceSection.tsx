import { Clapperboard, Languages, Radio } from "lucide-react";
import type { PortfolioConfig } from "../data/portfolio";

interface ExperienceSectionProps {
  experience: PortfolioConfig["experience"];
}

export function ExperienceSection({ experience }: ExperienceSectionProps) {
  return (
    <section id="experience" className="section" aria-labelledby="experience-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Career Journey</span>
          <h2 id="experience-heading" className="section-title">
            Work Experience
          </h2>
          <p className="section-subtitle">
            Broadcast radio, live anchoring, music making direction, television, and film.
          </p>
        </div>

        <div className="experience-grid">
          <article className="exp-card" aria-labelledby="exp-radio-heading">
            <div className="exp-card__header">
              <span className="exp-card__icon" aria-hidden="true">
                <Radio size={22} />
              </span>
              <h3 id="exp-radio-heading" className="exp-card__title">
                Radio and Media
              </h3>
            </div>

            <ul className="timeline">
              {experience.radioAndMedia.map((item) => (
                <li key={item.id} className="timeline__item">
                  <div className="timeline__top">
                    <h4 className="timeline__role">
                      {item.role} — {item.organization}
                    </h4>
                    {item.duration && <span className="timeline__badge">{item.duration}</span>}
                  </div>
                  <p className="timeline__summary">{item.summary}</p>
                </li>
              ))}
            </ul>
          </article>

          <article className="exp-card" aria-labelledby="exp-acting-heading">
            <div className="exp-card__header">
              <span className="exp-card__icon" aria-hidden="true">
                <Clapperboard size={22} />
              </span>
              <h3 id="exp-acting-heading" className="exp-card__title">
                Acting and Film
              </h3>
            </div>

            <ul className="timeline">
              {experience.actingAndFilm.map((item) => (
                <li key={item.id} className="timeline__item">
                  <div className="timeline__top">
                    <h4 className="timeline__role">{item.role}</h4>
                    <span className="timeline__badge">{item.category}</span>
                  </div>
                  <p className="timeline__summary">{item.summary}</p>
                </li>
              ))}
            </ul>
          </article>
        </div>

        <div className="languages-card" aria-labelledby="languages-heading">
          <div className="languages-card__title-group">
            <span className="exp-card__icon" aria-hidden="true">
              <Languages size={20} />
            </span>
            <h3 id="languages-heading" className="languages-card__title">
              Languages
            </h3>
          </div>

          <ul className="languages-card__list">
            {experience.languages.map((language) => (
              <li key={language} className="language-pill">
                {language}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
