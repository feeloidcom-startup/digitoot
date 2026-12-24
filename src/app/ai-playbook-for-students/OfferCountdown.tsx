"use client";

import { useEffect, useState } from "react";

const HOUR_MS = 33 * 60 * 1000;

function getRemainingTime() {
  const elapsedInCycle = Date.now() % HOUR_MS;
  return HOUR_MS - elapsedInCycle;
}

function formatTime(milliseconds: number) {
  const totalSeconds = Math.ceil(milliseconds / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return [hours, minutes, seconds]
    .map((part) => String(part).padStart(2, "0"))
    .join(":");
}

export default function OfferCountdown() {
  const [remaining, setRemaining] = useState<number | null>(null);

  useEffect(() => {
    const update = () => setRemaining(getRemainingTime());
    update();
    const interval = window.setInterval(update, 250);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="ai-countdown" aria-label="Hourly offer timer">
      <span className="ai-countdown-label">OFFER TIMER RESETS IN</span>
      <strong className="ai-countdown-time" aria-live="off">
        {remaining === null ? "00:33:00" : formatTime(remaining)}
      </strong>
    </div>
  );
}

