"use client";

import { useEffect, useState } from "react";

const now = () => new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit" }).format(new Date());

/** The time where the maker is. */
export function PuneTime() {
  const [time, setTime] = useState("00:00");
  useEffect(() => {
    setTime(now());
    const beat = setInterval(() => setTime(now()), 1000);
    return () => clearInterval(beat);
  }, []);
  return <>{time}</>;
}
