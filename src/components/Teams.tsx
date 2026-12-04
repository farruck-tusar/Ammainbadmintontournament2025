import { MapPin } from "lucide-react";
import { teams } from "../data/teams";

// Photos live in src/assets/teams/<Team Name> - <City>/collage.png
const images = import.meta.glob("../assets/teams/*/collage.{png,jpg,jpeg,webp}", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

const norm = (n: string) =>
  n.toLowerCase().replace(/strickers/g, "strikers").replace(/rockers/g, "rokers").replace(/shuttle/g, "shuttel")
    .replace(/[^a-z0-9]/g, "");

const byTeam = new Map(
  Object.entries(images).map(([path, url]) => {
    const folder = path.split("/").slice(-2)[0];
    return [norm(folder.split(" - ")[0]), url] as const;
  }),
);
const find = (name: string) => byTeam.get(norm(name));

export function Teams() {
  return (
    <div className="team-grid">
      {teams.map((t) => {
        const src = find(t.name);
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
