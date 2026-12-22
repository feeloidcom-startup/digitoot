"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "digitoot_offer_deadline";
const OFFER_DURATION = 23 * 60 * 60 * 1000;

export default function OfferCountdown() {
  const [remaining, setRemaining] = useState<number | null>(null);

  useEffect(() => {
    let deadline = Number(localStorage.getItem(STORAGE_KEY));

    if (!deadline || !Number.isFinite(deadline)) {
      deadline = Date.now() + OFFER_DURATION;
      localStorage.setItem(STORAGE_KEY, String(deadline));
    }

    const update = () => {
      const now = Date.now();

      if (deadline <= now) {
        deadline = now + OFFER_DURATION;
        localStorage.setItem(STORAGE_KEY, String(deadline));
      }

      setRemaining(deadline - now);
    };

    update();

    const timer = window.setInterval(update, 1000);

    return () => window.clearInterval(timer);
  }, []);

  if (remaining === null) {
    return (
      <div className="offer-countdown" aria-label="Offer countdown">
        <span className="offer-countdown-label">OFFER EXPIRES IN</span>
        <strong>23:00:00</strong>
      </div>
    );
  }

  const totalSeconds = Math.floor(remaining / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return (
    <div
      className="offer-countdown"
      aria-label={`Offer expires in ${hours} hours ${minutes} minutes ${seconds} seconds`}
    >
      <span className="offer-countdown-label">OFFER EXPIRES IN</span>
      <strong>
        {String(hours).padStart(2, "0")}:
        {String(minutes).padStart(2, "0")}:
        {String(seconds).padStart(2, "0")}
      </strong>
    </div>
  );
}
