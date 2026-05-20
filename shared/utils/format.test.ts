import { describe, expect, it } from "vitest";

import { formatClockTime, formatDistance, formatPrice, formatRelativeTime } from "./format";

describe("formatDistance", () => {
  it("rounds meters below 1km to the nearest integer with 'm' suffix", () => {
    expect(formatDistance(0)).toBe("0 m");
    expect(formatDistance(12.4)).toBe("12 m");
    expect(formatDistance(12.6)).toBe("13 m");
    expect(formatDistance(999)).toBe("999 m");
  });

  it("formats values of 1km or more with one decimal and 'km' suffix", () => {
    expect(formatDistance(1000)).toBe("1.0 km");
    expect(formatDistance(1234)).toBe("1.2 km");
    expect(formatDistance(5500)).toBe("5.5 km");
  });
});

describe("formatPrice", () => {
  it("defaults to ARS and produces an es-AR currency string", () => {
    const formatted = formatPrice(1500);
    expect(formatted).toMatch(/\$/);
    expect(formatted).toMatch(/1[.,]500/);
  });

  it("respects an explicit currency code", () => {
    const formatted = formatPrice(1500, "USD");
    expect(formatted).toMatch(/1[.,]500/);
  });
});

describe("formatRelativeTime", () => {
  const NOW = new Date("2026-05-20T20:00:00.000Z").getTime();

  it("returns 'ahora' for deltas under 30 seconds", () => {
    expect(formatRelativeTime("2026-05-20T19:59:50.000Z", NOW)).toBe("ahora");
    expect(formatRelativeTime("2026-05-20T20:00:00.000Z", NOW)).toBe("ahora");
  });

  it("returns 'hace N min' between 1 minute and 1 hour", () => {
    expect(formatRelativeTime("2026-05-20T19:55:00.000Z", NOW)).toBe("hace 5 min");
    expect(formatRelativeTime("2026-05-20T19:01:00.000Z", NOW)).toBe("hace 59 min");
  });

  it("returns 'hace N h' between 1 hour and 1 day", () => {
    expect(formatRelativeTime("2026-05-20T18:00:00.000Z", NOW)).toBe("hace 2 h");
    expect(formatRelativeTime("2026-05-19T21:00:00.000Z", NOW)).toBe("hace 23 h");
  });

  it("returns 'hace 1 día' singular for exactly one day", () => {
    expect(formatRelativeTime("2026-05-19T20:00:00.000Z", NOW)).toBe("hace 1 día");
  });

  it("returns 'hace N días' for multi-day deltas", () => {
    expect(formatRelativeTime("2026-05-17T20:00:00.000Z", NOW)).toBe("hace 3 días");
  });

  it("returns empty string for invalid date input", () => {
    expect(formatRelativeTime("not-a-date", NOW)).toBe("");
  });

  it("clamps negative deltas (future timestamps from clock skew) to 'ahora'", () => {
    expect(formatRelativeTime("2026-05-21T20:00:00.000Z", NOW)).toBe("ahora");
  });
});

describe("formatClockTime", () => {
  it("renders HH:mm in 24h format", () => {
    expect(formatClockTime("2026-05-20T08:15:00.000Z")).toMatch(/^\d{2}:\d{2}$/);
  });

  it("returns empty string for invalid date", () => {
    expect(formatClockTime("nope")).toBe("");
  });
});
