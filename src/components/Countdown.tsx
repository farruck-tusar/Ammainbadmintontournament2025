import { useEffect, useState } from "react";

const calc = (target: Date) => {
  const d = Math.max(0, target.getTime() - Date.now());
  return {
    Days: Math.floor(d / 864e5),
    Hours: Math.floor(d / 36e5) % 24,
    Minutes: Math.floor(d / 6e4) % 60,
    Seconds: Math.floor(d / 1e3) % 60,
  };
};

export function Countdown({ target }: { target: Date }) {
  const [left, setLeft] = useState(() => calc(target));
  useEffect(() => {
    const t = setInterval(() => setLeft(calc(target)), 1000);
    return () => clearInterval(t);
  }, [target]);

  return (
    <div className="countdown" role="timer" aria-label="Countdown to tournament">
      {Object.entries(left).map(([label, v]) => (
        <div className="count-box" key={label}>
          <strong>{String(v).padStart(2, "0")}</strong>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}
