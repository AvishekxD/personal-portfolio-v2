import { useEffect, useState } from "react";

const FORMATTER = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
  timeZone: "Asia/Kolkata",
});

export function LiveClock() {
  const [time, setTime] = useState(() => FORMATTER.format(new Date()));

  useEffect(() => {
    const id = window.setInterval(() => {
      setTime(FORMATTER.format(new Date()));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="font-mono tabular-nums text-ink-muted">
      India · {time} IST
    </span>
  );
}
