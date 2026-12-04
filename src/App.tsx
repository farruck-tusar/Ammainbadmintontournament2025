import {
  Calendar, MapPin, Utensils, Feather, Gift, Trophy, FileText, Users, Swords,
  Clock, ShieldCheck, Download, Medal,
} from "lucide-react";
import { Countdown } from "./components/Countdown";
import { Teams } from "./components/Teams";
import { teams } from "./data/teams";

// Drop fixture.png (or .jpg/.webp) into src/assets/ to show the official fixture.
const fixtureImgs = import.meta.glob("./assets/fixture.{png,jpg,jpeg,webp}", {
  eager: true, query: "?url", import: "default",
}) as Record<string, string>;
const FIXTURE = Object.values(fixtureImgs)[0];

// Sunday, 6 December 2026 (CET = UTC+1). Start time not announced; 09:00 placeholder.
const tournamentDate = new Date("2026-12-06T09:00:00+01:00");
const RULEBOOK = "/rulebook/rulebook.pdf";
const MAP = "https://www.google.com/maps/search/?api=1&query=Marie-Curie-Schule+Graf-von-Stauffenberg-Allee+55+60438+Frankfurt";

const perks = [
  { icon: Utensils, title: "Lunch", text: "Lunch for every player" },
  { icon: Feather, title: "Goose Feather Shuttles", text: "Provided by us for all matches" },
  { icon: Gift, title: "Money Vouchers", text: "For the champions and runners-up" },
  { icon: Trophy, title: "Trophies & Medals", text: "For the winners and runners-up" },
];

const stages = [
  { stage: "Group Stage", set: "10 min", pts: "15 pts", shuttles: "2" },
  { stage: "Quarter-Finals", set: "15 min", pts: "21 pts", shuttles: "3" },
  { stage: "Semi-Finals", set: "15 min", pts: "21 pts", shuttles: "3" },
  { stage: "Third-Place Playoff", set: "15 min", pts: "21 pts", shuttles: "3" },
  { stage: "Final", set: "15 min", pts: "21 pts", shuttles: "3" },
];

const groups: Record<string, string[]> = {
  A: ["SmashX", "Frankfurt Bengal Smashers", "Shuttle Renegades", "NRW Strikers", "MBSTU Smashers"],
  B: ["Eagles", "Smash Titans", "Shadow Strikers", "BD Sportings Darmstadt", "BD Tigers"],
  C: ["Frankfurt Badminton Legends", "Giessen Strikers", "Team Karlsruhe", "T&F Smashers", "Shuttel Rokers"],
  D: ["Team Injured", "OneMi", "Vikings am Main", "Northern Shuttler", "Blitz"],
};
const cityOf = (n: string) => teams.find((t) => t.name === n)?.city ?? "";
const quarters = [
  ["QF 1", "A1 vs C2"], ["QF 2", "A2 vs C1"], ["QF 3", "B1 vs D2"], ["QF 4", "B2 vs D1"],
];
const semis = [["SF 1", "Winner QF 1 vs Winner QF 3"], ["SF 2", "Winner QF 2 vs Winner QF 4"]];

const rules = [
  { icon: Swords, title: "Match format", text: "Best of three sets, first to win two sets wins. Teams change sides after each set. Matches run on continuous time; no extra playing time is granted." },
  { icon: Users, title: "Teams", text: "Exactly two registered players per team, fixed for the whole tournament. No substitutions or replacements. If a player is injured the team concedes the match." },
  { icon: Clock, title: "Punctuality", text: "Report to your court at least 3 minutes before match time. Arriving more than 3 minutes late may result in a walkover." },
  { icon: Feather, title: "Shuttlecocks", text: "Official shuttle: Victor Gold Champion (Speed 77). Up to 2 per group match and 3 per knockout match. Only organizer-provided or approved shuttles may be used." },
  { icon: ShieldCheck, title: "BWF laws & conduct", text: "BWF Laws of Badminton apply. A shuttle touching the ceiling is a point to the opponent (also on serve). Non-marking indoor shoes are mandatory. The referee's decision is final." },
  { icon: Medal, title: "Discipline", text: "First offence: verbal warning. Second: point deduction. Third: disqualification. Abusive, aggressive or unsportsmanlike conduct may lead to immediate disqualification." },
];

export default function App() {
  return (
    <>
      <nav className="nav">
        <a href="#top" className="brand">🏸 Am Main <b>2026</b></a>
        <div className="nav-links">
          <a href="#format">Format</a>
          <a href="#bracket">Bracket</a>
          <a href="#fixture">Fixture</a>
          <a href="#rules">Rules</a>
          <a href="#teams">Teams</a>
        </div>
      </nav>

      <header className="hero" id="top">
        <div className="orb o1" /><div className="orb o2" />
        <p className="eyebrow">SV Tigers Am Main presents</p>
        <h1>Am Main <span>Badminton</span> Tournament <em>2026</em> <small className="season">Season 2</small></h1>
        <div className="meta">
          <span><Calendar size={18} /> Sunday, 6 December 2026</span>
          <a href={MAP} target="_blank" rel="noreferrer"><MapPin size={18} /> Marie-Curie-Schule, Riedberg, 60438 Frankfurt</a>
        </div>
        <img className="banner" src="/banner.svg" alt="Am Main Badminton Tournament 2026 banner" />
        <Countdown target={tournamentDate} />
        <div className="cta">
          <a className="btn primary" href={RULEBOOK} target="_blank" rel="noreferrer"><FileText size={18} /> Official Rulebook</a>
          <a className="btn ghost" href="#fixture">Official Fixture</a>
          <a className="btn ghost" href="#teams">Meet the teams</a>
        </div>
      </header>

      <main>
        <section className="section">
          <div className="perks">
            {perks.map(({ icon: I, title, text }) => (
              <div className="perk" key={title}>
                <I size={26} />
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="section" id="format">
          <h2>Match <span>Format</span></h2>
          <p className="lead">All matches are best of three sets. Group stage sets run 10 minutes to 15 points; knockout sets run 15 minutes to 21 points.</p>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Stage</th><th>Set duration</th><th>Target score</th><th>Shuttles (max)</th></tr></thead>
              <tbody>
                {stages.map((s) => (
                  <tr key={s.stage}><td>{s.stage}</td><td>{s.set}</td><td>{s.pts}</td><td>{s.shuttles}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="cards two">
            <div className="card">
              <h3>Group stage scoring</h3>
              <p>First to 15. At 15–15 win by 2, max 21. At 20–20 the next point wins (golden point).</p>
            </div>
            <div className="card">
              <h3>Knockout scoring</h3>
              <p>First to 21. At 20–20 win by 2, max 30. At 29–29 the next point wins (golden point).</p>
            </div>
          </div>
        </section>

        <section className="section" id="bracket">
          <h2>Groups & <span>Knockouts</span></h2>
          <p className="lead">20 teams, drawn by lottery into 4 groups of 5. Everyone plays four round-robin matches; the top two per group reach the quarter-finals. Ties: total match wins, then head-to-head.</p>
          <div className="groups">
            {Object.entries(groups).map(([g, list], i) => (
              <div className="group" key={g}>
                <header><b>Group {g}</b><small>Court {i + 1}</small></header>
                <ul>
                  {list.map((n) => (
                    <li key={n}><strong>{n}</strong><span>{cityOf(n)}</span></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="cards three">
            <div className="card"><h3>Quarter-Finals</h3>{quarters.map(([a, b]) => <p key={a}><b>{a}</b> {b}</p>)}</div>
            <div className="card"><h3>Semi-Finals</h3>{semis.map(([a, b]) => <p key={a}><b>{a}</b> {b}</p>)}<p className="muted">Losers play the third-place playoff.</p></div>
            <div className="card gold"><h3><Trophy size={20} /> The Final</h3><p>The two semi-final winners fight for the Am Main Badminton Tournament 2026 title.</p></div>
          </div>
        </section>

        <section className="section" id="fixture">
          <h2>Official <span>Fixture</span></h2>
          {FIXTURE ? (
            <>
              <p className="lead">Tap the fixture to open it full size.</p>
              <a href={FIXTURE} target="_blank" rel="noreferrer">
                <img className="fixture" src={FIXTURE} alt="Official tournament fixture" loading="lazy" />
              </a>
            </>
          ) : (
            <p className="lead">The official fixture will be published here soon.</p>
          )}
        </section>

        <section className="section" id="rules">
          <h2>Rules & <span>Regulations</span></h2>
          <div className="cards three">
            {rules.map(({ icon: I, title, text }) => (
              <div className="card" key={title}><I size={24} className="ic" /><h3>{title}</h3><p>{text}</p></div>
            ))}
          </div>
          <div className="download">
            <div><h3>Read the full rulebook</h3><p>Participation means accepting all rules, including media consent for photos and videos.</p></div>
            <a className="btn primary" href={RULEBOOK} download><Download size={18} /> Download PDF</a>
          </div>
        </section>

        <section className="section" id="teams">
          <h2>Participating <span>Teams</span></h2>
          <Teams />
        </section>

        <section className="section venue">
          <h2>The <span>Venue</span></h2>
          <p className="lead">Marie-Curie-Schule, Graf-von-Stauffenberg-Allee 55, 60438 Frankfurt-Nord-West, Germany</p>
          <a className="btn ghost" href={MAP} target="_blank" rel="noreferrer"><MapPin size={18} /> Open in Maps</a>
        </section>
      </main>

      <footer className="footer">
        <p className="slogan">Play hard. Play fair. Respect the game.</p>
        <p>Am Main Badminton Tournament 2026 · SV Tigers Am Main · Tournament Organizing Committee</p>
      </footer>
    </>
  );
}
