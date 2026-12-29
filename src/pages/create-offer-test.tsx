// HB-PROD-07C4B-FIX2A: legacy offer page retired. No database or mail access.
import Head from "next/head";
import type { GetServerSideProps } from "next";

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  res.statusCode = 410;
  res.setHeader("Cache-Control", "private, no-store, max-age=0");
  res.setHeader("Referrer-Policy", "no-referrer");
  res.setHeader("X-Robots-Tag", "noindex, nofollow");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-HB-Legacy-Offer-Retired", "1");
  return { props: {} };
};

export default function LegacyOfferRetired() {
  return (
    <>
      <Head>
        <title>Din offert | Helsingbuss</title>
        <meta name="robots" content="noindex, nofollow" />
        <meta name="referrer" content="no-referrer" />
      </Head>
      <main className="min-h-screen flex items-center justify-center bg-[#f5f4f0] p-6">
        <section className="w-full max-w-lg rounded-2xl border bg-white p-8 text-center shadow">
          <h1 className="text-2xl font-semibold text-[#194C66]">Din offert hos Helsingbuss</h1>
          <p className="mt-4 text-gray-700">Den tidigare digitala offertvyn är inte längre tillgänglig. Kontakta oss så hjälper vi dig med din offert eller bokning.</p>
          <p className="mt-4 text-gray-700">Detta meddelande innebär inte att din offert eller bokning har ändrats.</p>
          <a className="mt-6 inline-block font-semibold text-[#194C66] underline" href="mailto:offert@helsingbuss.se">Kontakta Helsingbuss</a>
        </section>
      </main>
    </>
  );
}
