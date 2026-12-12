import type { Metadata } from "next";
import Link from "next/link";
import AppPageHeader from "@/components/ui/AppPageHeader";
import Footer from "@/components/ui/Footer";
import { MY_DETAILS } from "@/data/portfolio";

// Shown while the app is in closed testing. When it is live on Google Play,
// set PLAY_URL to its store link and the button replaces the note.
const PLAY_URL = "";
const STATUS = "Closed testing on Google Play — public release coming soon";

// Real app screens with made-up sample data (public/moneyos/screens/).
const SCREENS = [
  { src: "/moneyos/screens/01.webp", alt: "Home: net worth, money in and out, and what needs attention" },
  { src: "/moneyos/screens/02.webp", alt: "Adding an expense with category and account" },
  { src: "/moneyos/screens/03.webp", alt: "A pasted bKash message turned into a transaction" },
  { src: "/moneyos/screens/04.webp", alt: "People: who owes whom, per person" },
  { src: "/moneyos/screens/05.webp", alt: "Budgets with progress bars" },
  { src: "/moneyos/screens/06.webp", alt: "Shopping mode: cart total against the plan" },
  { src: "/moneyos/screens/07.webp", alt: "Insights for the month" },
  { src: "/moneyos/screens/08.webp", alt: "Calculator with a tape" },
];

const GROUPS: { heading: string; items: string[] }[] = [
  {
    heading: "Everyday",
    items: [
      "Income and expenses in a few taps — or just say “tea 20 cash”, in English or Bangla",
      "Cash, bank, cards, bKash and Nagad, with transfers and running balances",
      "Paste bKash and bank messages; each becomes a transaction to confirm, read on the phone",
      "A calculator with a tape, and sums like 1000+15% in every amount box",
    ],
  },
  {
    heading: "Debts & dues",
    items: [
      "Money lent and borrowed, with repayments, fees, interest and reminders",
      "People view: the net amount per person, and Settle up in one tap",
      "Split a bill with friends and track each share",
    ],
  },
  {
    heading: "Plan",
    items: [
      "Monthly budgets, bills with reminders, and savings goals",
      "Shopping lists with a running total against the plan, and Shop again with last prices",
      "Insights: where most money goes, month against month",
    ],
  },
  {
    heading: "Private by design",
    items: [
      "No account, no ads, no analytics, no server — the developer never sees your data",
      "App lock, and a switch to hide amounts when the app opens",
      "Encrypted backups: a passphrase-locked file, or your own Google Drive",
    ],
  },
];

export const metadata: Metadata = {
  title: "MoneyOS — Know your money",
  description:
    "MoneyOS is a private, offline-first money tracker for Android: expenses, budgets, debts & dues, shopping lists and bKash messages, in English and Bangla. No ads.",
  alternates: { canonical: "/moneyos/" },
  openGraph: {
    type: "website",
    url: "https://imrankabir02.github.io/moneyos/",
    title: "MoneyOS — Know your money",
    description:
      "A private, offline-first money tracker for Android. Built by Mridha Imran Kabir.",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
};

const link = "text-accent underline underline-offset-4 hover:text-fg";

export default function MoneyOSPage() {
  return (
    <>
      <AppPageHeader />

      <main className="shell py-section">
        <div className="flex items-center gap-4">
          <span className="label text-accent">App</span>
          <span className="label text-fg3">Android</span>
          <span className="rule flex-1" />
        </div>

        <div className="mt-8 flex items-center gap-5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/moneyos/logo.png"
            alt="MoneyOS logo"
            width={72}
            height={72}
            className="h-[72px] w-[72px] shrink-0"
          />
          <h1 className="font-serif text-h1 font-medium">MoneyOS</h1>
        </div>

        <p className="mt-6 max-w-prose2 text-pretty font-serif text-deck italic text-fg2">
          Know your money. A private money tracker that keeps your records on your
          phone — expenses, budgets, debts &amp; dues and shopping lists, in English
          and বাংলা. No account, no ads, no tracking.
        </p>

        <div className="mt-8">
          {PLAY_URL ? (
            <a
              href={PLAY_URL}
              className="inline-flex items-center rounded-full bg-accent px-6 py-3 text-sm font-medium text-bg transition-opacity hover:opacity-90"
            >
              Get it on Google Play
            </a>
          ) : (
            <p className="inline-flex items-center gap-3 rounded-full border border-line px-4 py-2 text-sm text-fg2">
              <span className="h-2 w-2 rounded-full bg-accent" aria-hidden />
              {STATUS}
            </p>
          )}
        </div>

        <section aria-labelledby="screens" className="mt-14">
          <h2 id="screens" className="label text-fg3">
            Screens
          </h2>
          <ul className="-mx-4 mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4">
            {SCREENS.map((s) => (
              <li key={s.src} className="shrink-0 snap-start">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={s.src}
                  alt={s.alt}
                  width={540}
                  height={960}
                  loading="lazy"
                  className="h-[420px] w-auto rounded-2xl border border-line"
                />
              </li>
            ))}
          </ul>
          <p className="mt-2 text-sm text-fg3">
            Real app screens with made-up sample data.
          </p>
        </section>

        <section aria-labelledby="features" className="mt-14">
          <h2 id="features" className="label text-fg3">
            What it does
          </h2>
          <div className="mt-6 grid max-w-4xl gap-10 sm:grid-cols-2">
            {GROUPS.map((g) => (
              <div key={g.heading}>
                <h3 className="font-serif text-h3 font-medium">{g.heading}</h3>
                <ul className="mt-4 space-y-3">
                  {g.items.map((f) => (
                    <li key={f} className="flex gap-4">
                      <span className="label mt-1 text-accent">—</span>
                      <span className="text-base text-fg2">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-16 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-8">
          <Link href="/moneyos/privacy/" className={link}>
            Privacy policy
          </Link>
          <Link href="/moneyos/privacy/#deleting-your-data" className={link}>
            Delete your data
          </Link>
          <a href={`mailto:${MY_DETAILS.email}?subject=MoneyOS`} className={link}>
            Support
          </a>
          <p className="text-sm text-fg2">
            Made by {MY_DETAILS.name}.{" "}
            <Link href="/" className={link}>
              View portfolio →
            </Link>
          </p>
        </div>
      </main>

      <Footer />
    </>
  );
}
