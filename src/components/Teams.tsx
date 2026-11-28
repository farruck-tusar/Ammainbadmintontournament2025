import { MapPin } from "lucide-react";
import { teams } from "../data/teams";

const images = import.meta.glob("../assets/teams/*.{jpg,jpeg,png,webp}", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

const find = (file: string) =>
  Object.entries(images).find(([p]) => p.endsWith("/" + file))?.[1];

export function Teams() {
  return (
    <div className="team-grid">
      {teams.map((t) => {
        const src = find(t.image);
        return (
          <article className="team-card" key={t.image}>
            <div className="team-photo">
              {src ? (
                <img src={src} alt={t.name} loading="lazy" />
              ) : (
                <span>{t.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}</span>
              )}
            </div>
            <div className="team-info">
              <small><MapPin size={12} /> {t.city}</small>
              <h3>{t.name}</h3>
              <p>{t.player1}</p>
              <p>{t.player2}</p>
            </div>
          </article>
        );
      })}
    </div>
  );
}
