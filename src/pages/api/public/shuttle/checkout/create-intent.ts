// HB-PROD-07C4C-PAYMENT-PAUSE: retire creation only; historical payment callbacks stay unchanged.
import type { NextApiRequest, NextApiResponse } from "next";
export default function handler(_req: NextApiRequest, res: NextApiResponse) {
  res.setHeader("Cache-Control", "private, no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  return res.status(410).json({ ok: false, code: "legacy_payment_paused", error: "Onlinebokning och betalning ar tillfalligt stangda. Kontakta Helsingbuss." });
}
