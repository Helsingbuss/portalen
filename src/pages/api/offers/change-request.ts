// HB-PROD-07C4B-FIX2A: legacy offer endpoint retired. No database or mail access.
import type { NextApiRequest, NextApiResponse } from "next";

export default function handler(_req: NextApiRequest, res: NextApiResponse) {
  res.setHeader("Cache-Control", "private, no-store, max-age=0");
  res.setHeader("Referrer-Policy", "no-referrer");
  res.setHeader("X-Robots-Tag", "noindex, nofollow");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-HB-Legacy-Offer-Retired", "1");
  return res.status(410).json({ ok: false, code: "legacy_offer_retired", message: "Kontakta Helsingbuss för hjälp med din offert." });
}
