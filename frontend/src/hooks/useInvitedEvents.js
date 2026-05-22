import { useEffect, useState } from "react";

/**
 * Per-guest event visibility via URL params or localStorage.
 * Supports ?events=mehndi,nikkah,reception (any combination).
 * Defaults to all three when no param is given.
 */
const ALL = ["mehndi", "nikkah", "reception"];

export function useInvitedEvents() {
  const [events, setEvents] = useState(ALL);

  useEffect(() => {
    try {
      const url = new URLSearchParams(window.location.search);
      const raw = url.get("events");
      if (raw) {
        const arr = raw.split(",").map(s => s.trim().toLowerCase()).filter(e => ALL.includes(e));
        if (arr.length) {
          setEvents(arr);
          window.localStorage.setItem("sk_invited_events", arr.join(","));
          return;
        }
      }
      const cached = window.localStorage.getItem("sk_invited_events");
      if (cached) {
        const arr = cached.split(",").filter(e => ALL.includes(e));
        if (arr.length) setEvents(arr);
      }
    } catch {
      // ignore
    }
  }, []);

  return events;
}
