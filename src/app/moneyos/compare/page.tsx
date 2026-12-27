import type { Metadata } from "next";
import Link from "next/link";
import AppPageHeader from "@/components/ui/AppPageHeader";
import Footer from "@/components/ui/Footer";
import { MY_DETAILS } from "@/data/portfolio";

// When the store listings and sites below were read. Update it whenever the
// facts on this page are checked again, because prices and features change.
const CHECKED = "18 December 2026";

const link = "text-accent underline underline-offset-4 hover:text-fg";

type Tone = "good" | "mid" | "bad" | "none";
type Cell = [Tone, string];

// The apps compared, in the order of the table's columns after MoneyOS.
// Everything said about them comes from the sources in SOURCES below.
const APPS = [
  {
    key: "mm",
    name: "Money Manager",
    by: "Realbyte",
    feel: "A household ledger: a day-by-day calendar of entries, a built-in calculator and colourful statistics charts.",
    bestFor: "People who want a classic, detailed account book, and don't mind small ads in the free version.",
  },
  {
    key: "wallet",
    name: "Wallet",
    by: "BudgetBakers",
    feel: "A dashboard of cards and charts, with clear visual reports, built around syncing with banks.",
    bestFor: "People whose banks it can connect to, who want transactions to arrive on their own.",
  },
  {
    key: "ml",
    name: "Money Lover",
    by: "Finsify",
    feel: "Wallets with budgets, bills, debts and forecasts, with a lot of detail on each screen.",
    bestFor: "People in the countries its bank linking covers, who are happy to pay for Premium.",
  },
  {
    key: "spendee",
    name: "Spendee",
    by: "Spendee",
    feel: "Numbers turned into pictures: colour-coded categories and wallets, pie charts and trend lines.",
    bestFor: "Couples and flatmates who share a wallet and want a web version too.",
  },
  {
    key: "monefy",
    name: "Monefy",
    by: "Reflective Technologies",
    feel: "Kept simple: quick entry and spending charts on the main screen, praised by reviewers for a pleasant design.",
    bestFor: "People who mainly want to jot down spending quickly, with little planning.",
  },
  {
    key: "gb",
    name: "Goodbudget",
    by: "Dayspring Technologies",
    feel: "Digital envelopes: money is split into envelopes in advance and each expense comes out of one.",
    bestFor: "Families who plan every month with the envelope method and share it across phones.",
  },
  {
    key: "ynab",
    name: "YNAB",
    by: "You Need A Budget",
    feel: "A proactive spending plan with targets and a loan planner, shared with up to six people.",
    bestFor: "People in the US, Canada, the UK or the EU who want a strict budgeting method and will pay for it.",
  },
] as const;

type Row = { label: string; note?: string; moneyos: Cell; others: Cell[] };

const TABLE: Row[] = [
  {
    label: "Price",
    note: "Paid plans as listed on the US App Store; prices differ by country.",
    moneyos: ["good", "Free. Everything included"],
    others: [
      ["mid", "Free; data sync $2.49 a month or $19.99 a year"],
      ["mid", "Free tier; Premium from $5.99, lifetime $49.99"],
      ["mid", "Free; Premium $19.99, bank linking $2.49+ a month"],
      ["mid", "Free; Premium $5.99 a month"],
      ["mid", "Free; Premium subscription"],
      ["mid", "Free with limits; paid plans from $5.99 a month"],
      ["bad", "No free plan; $14.99 a month or $109 a year after a 34-day trial"],
    ],
  },
  {
    label: "Ads",
    moneyos: ["good", "None"],
    others: [
      ["bad", "Yes, in the free version"],
      ["none", "Not stated"],
      ["bad", "Yes, in the free version"],
      ["none", "Not stated"],
      ["bad", "Yes, per users’ reviews"],
      ["good", "No, the free version is ad-free"],
      ["good", "No"],
    ],
  },
  {
    label: "Bangla in the app",
    note: "From each app’s language list.",
    moneyos: ["good", "Yes: Bangla screens, Bangla numbers and Bangla voice entry"],
    others: [
      ["good", "Yes"],
      ["good", "Yes"],
      ["bad", "No"],
      ["bad", "No"],
      ["bad", "No"],
      ["bad", "No, English only"],
      ["bad", "No, English only"],
    ],
  },
  {
    label: "Data the developer collects",
    note: "From each app’s App Privacy section, as declared by its developer.",
    moneyos: ["good", "None: no account, analytics, ads or crash reports"],
    others: [
      ["mid", "Usage data used to track you; device and advertising data"],
      ["mid", "Contact info, identifiers and usage, linked to you"],
      ["bad", "Financial info, location, contacts and more, linked to you; some used to track you"],
      ["mid", "Financial info, contact info, identifiers and usage, linked to you"],
      ["mid", "Device, purchase and usage data, not linked to you; some for advertising"],
      ["mid", "Financial info, contact info, identifiers and usage, linked to you"],
      ["mid", "Financial info, location, contact info and more, linked to you"],
    ],
  },
  {
    label: "Account needed",
    moneyos: ["good", "No sign-up at all"],
    others: [
      ["none", "Not stated"],
      ["mid", "Yes, email or Facebook"],
      ["none", "Not stated"],
      ["none", "Not stated"],
      ["none", "Not stated"],
      ["mid", "Yes, for cloud sync"],
      ["mid", "Yes"],
    ],
  },
  {
    label: "Automatic bank sync",
    moneyos: ["mid", "No. Paste or share bKash and bank SMS instead"],
    others: [
      ["none", "Not described"],
      ["good", "Yes, about 4,000 banks"],
      ["mid", "Paid add-on; banks in Malaysia, Hong Kong, Vietnam, Thailand, Indonesia and more"],
      ["mid", "Premium"],
      ["none", "Not described"],
      ["mid", "Paid plans"],
      ["mid", "Select US, Canadian, UK and EU banks"],
    ],
  },
  {
    label: "bKash and bank SMS into a transaction",
    moneyos: ["good", "Yes, read on the phone; no SMS permission"],
    others: Array(7).fill(["bad", "Not in its listing"]) as Cell[],
  },
  {
    label: "Send and cash-out charges",
    moneyos: ["good", "Saved per account and recorded as a fee"],
    others: Array(7).fill(["bad", "Not in its listing"]) as Cell[],
  },
  {
    label: "Shop credit tabs (বাকির খাতা)",
    moneyos: ["good", "Yes, a tab for each shop"],
    others: Array(7).fill(["bad", "Not in its listing"]) as Cell[],
  },
  {
    label: "Debts and dues with people",
    moneyos: ["good", "Yes: per person, repayments, fees, settle up, split a bill"],
    others: [
      ["none", "Not described"],
      ["good", "Yes"],
      ["good", "Yes"],
      ["none", "Not described"],
      ["none", "Not described"],
      ["mid", "Debt payoff tracking"],
      ["mid", "Loan planner"],
    ],
  },
  {
    label: "Wallet doesn’t match? Find the gap",
    moneyos: ["good", "Tally up: add forgotten expenses by category until the gap is zero"],
    others: [
      ["none", "Not described"],
      ["none", "Not described"],
      ["none", "Not described"],
      ["none", "Not described"],
      ["none", "Not described"],
      ["none", "Not described"],
      ["mid", "Reconcile an account"],
    ],
  },
  {
    label: "Several phones, web or sharing",
    moneyos: ["bad", "One phone. Move to a new phone with a backup"],
    others: [
      ["mid", "Paid sync; edit on a PC over Wi-Fi"],
      ["good", "Sync, web app and sharing"],
      ["good", "Sync across devices"],
      ["good", "Sync, web version and shared wallets"],
      ["mid", "Through your own Google Drive or Dropbox"],
      ["good", "Cloud, web app, shared across phones"],
      ["good", "Real-time sharing with up to six people"],
    ],
  },
  {
    label: "Phones",
    moneyos: ["mid", "Android"],
    others: Array(7).fill(["good", "Android and iPhone"]) as Cell[],
  },
];

// The reasons MoneyOS is the better fit for people who pay the way most
// people in Bangladesh do. Each one points at rows in the table above.
const REASONS = [
  {
    title: "Nothing to pay, nothing to watch",
    body: "Every feature is free, with no ads and no Premium tier. All seven of the other apps sell paid plans, YNAB has no free plan at all, and three show ads in their free versions.",
  },
  {
    title: "Your records stay with you",
    body: "No account, no server, no analytics. The other apps declare that they collect data such as your contact details, identifiers or usage, and four link financial information to you. MoneyOS collects none.",
  },
  {
    title: "Reads bKash messages, needs no foreign bank",
    body: "The bank sync these apps sell is built for banks abroad, such as in the US, Canada, the UK, the EU and parts of East Asia, and none of their listings mention bKash. In Bangladesh money moves through mobile wallets and SMS alerts, so MoneyOS reads the messages you paste or share, best of all those from bKash and Eastern Bank, keeps the send and cash-out charges, and pairs a bank debit with its bKash receipt.",
  },
  {
    title: "The way we really spend",
    body: "A tab at the corner shop, money lent to a friend, the weekly bazar list, a wallet that doesn’t match the app. MoneyOS has a place for each, and none of the seven listings mention shop tabs or a way to add forgotten expenses until the wallet matches.",
  },
  {
    title: "Bangla, all the way through",
    body: "Two of the seven offer Bangla screens. MoneyOS adds Bangla voice entry, Bangla numbers and lakh-style grouping (1,58,410), so it reads the way you count.",
  },
];

// Where another app is honestly the better choice.
const NOT_FOR = [
  "You use an iPhone. MoneyOS is on Android only for now.",
  "You want transactions to come in from your bank by themselves, and your bank is one that Wallet, YNAB or Money Lover can connect to.",
  "You share one budget with a partner on several phones or a computer at the same time. Wallet, Spendee, Goodbudget and YNAB are built for that.",
];

const SOURCES: [string, string][] = [
  ["Money Manager Expense & Budget, App Store", "https://apps.apple.com/app/id560481810"],
  ["Wallet: Budget & Money Manager, App Store", "https://apps.apple.com/app/1032467659"],
  ["Money Lover: Money Manager, App Store", "https://apps.apple.com/app/id486312413"],
  ["Spendee, App Store", "https://apps.apple.com/app/id635861140"],
  ["Monefy, App Store", "https://apps.apple.com/app/id1212024409"],
  ["Goodbudget Budget Planner, App Store", "https://apps.apple.com/app/id471112395"],
  ["YNAB, App Store (India)", "https://apps.apple.com/in/app/id1010865877"],
  ["YNAB pricing", "https://www.ynab.com/pricing"],
  ["YNAB features", "https://www.ynab.com/features"],
  ["NerdWallet: best expense tracker apps", "https://www.nerdwallet.com/p/best/finance/expense-tracker-apps"],
  ["Guiding Tech: best Android apps for budgeting in 2026", "https://www.guidingtech.com/best-android-apps-for-budgeting-in-2026/"],
  ["Android Headlines: best money management Android apps", "https://www.androidheadlines.com/best-money-management-android-apps"],
];

export const metadata: Metadata = {
  title: "MoneyOS compared with popular money apps",
  description:
    "How MoneyOS compares with Money Manager, Wallet, Money Lover, Spendee, Monefy, Goodbudget and YNAB: price, ads, Bangla, privacy, bKash messages, shop tabs and more.",
  alternates: { canonical: "/moneyos/compare/" },
  openGraph: {
    type: "article",
    url: "https://imrankabir02.github.io/moneyos/compare/",
    title: "MoneyOS compared with popular money apps",
    description:
      "Seven popular money apps side by side with MoneyOS, from their own store listings.",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
};

const TONE: Record<Tone, string> = {
  good: "text-ok",
  mid: "text-fg2",
  bad: "text-danger",
  none: "text-fg3",
};

const MARK: Record<Tone, string> = { good: "✓", mid: "~", bad: "✕", none: "–" };

function CellView({ cell, strong }: { cell: Cell; strong?: boolean }) {
  const [tone, text] = cell;
  return (
    <span className="flex gap-2">
      <span className={`${TONE[tone]} shrink-0 font-mono`} aria-hidden>
        {MARK[tone]}
      </span>
      <span className={strong ? "text-fg" : "text-fg2"}>{text}</span>
    </span>
  );
}

function SectionLabel({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-4">
      <h2 id={id} className="label text-fg3">
        {children}
      </h2>
      <span className="rule flex-1" />
    </div>
  );
}

export default function MoneyOSComparePage() {
  return (
    <>
      <AppPageHeader />

      <main className="shell py-section">
        {/* ── Hero ─────────────────────────────────────────── */}
        <div className="flex items-center gap-4">
          <Link href="/moneyos/" className="label text-accent hover:text-fg">
            ← MoneyOS
          </Link>
          <span className="label text-fg3">Comparison</span>
          <span className="rule flex-1" />
        </div>

        <h1 className="mt-8 max-w-3xl font-serif text-h1 font-medium">
          How MoneyOS compares
        </h1>

        <p className="mt-6 max-w-prose2 text-pretty font-serif text-deck italic text-fg2">
          Seven of the most popular, best-rated money apps, side by side with
          MoneyOS. They are excellent apps, made mostly for people who pay by
          card and bank. MoneyOS is made for people who pay with cash, bKash and
          a tab at the corner shop.
        </p>

        <p className="mt-6 max-w-prose2 text-sm text-fg3">
          Facts about the other apps come from their own store listings and
          websites, and from published reviews, read on {CHECKED}. See{" "}
          <a href="#method" className={link}>
            how we compared
          </a>
          .
        </p>

        {/* ── Short answer ─────────────────────────────────── */}
        <section aria-labelledby="why" className="mt-16">
          <SectionLabel id="why">Why MoneyOS is the better fit</SectionLabel>
          <ol className="mt-6 grid max-w-5xl gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {REASONS.map((r, i) => (
              <li key={r.title}>
                <span className="font-serif text-h2 text-accent">{i + 1}</span>
                <h3 className="mt-1 font-serif text-h3 font-medium">{r.title}</h3>
                <p className="mt-2 text-base text-fg2">{r.body}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* ── Table ────────────────────────────────────────── */}
        <section aria-labelledby="table" className="mt-20">
          <SectionLabel id="table">Side by side</SectionLabel>
          <p className="mt-4 max-w-prose2 text-sm text-fg3">
            <span className="text-ok">✓</span> yes &nbsp;·&nbsp;{" "}
            <span className="text-fg2">~</span> partly or paid &nbsp;·&nbsp;{" "}
            <span className="text-danger">✕</span> no &nbsp;·&nbsp;{" "}
            <span className="text-fg3">–</span> not stated in the listing.
            &ldquo;Not in its listing&rdquo; means we did not find it there, not
            proof that the app can&apos;t do it. Scroll sideways on a phone.
          </p>
          <div className="-mx-5 mt-6 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:px-8">
            <table className="w-max min-w-full border-collapse text-sm">
              <thead>
                <tr className="border-b border-line-strong text-left align-bottom">
                  <th
                    scope="col"
                    className="sticky left-0 z-10 w-40 bg-bg py-3 pr-4 font-normal text-fg3"
                  >
                    <span className="label">Feature</span>
                  </th>
                  <th scope="col" className="w-52 bg-accent-soft px-4 py-3 font-medium text-fg">
                    MoneyOS
                  </th>
                  {APPS.map((a) => (
                    <th key={a.key} scope="col" className="w-44 px-4 py-3 font-medium text-fg">
                      {a.name}
                      <span className="block text-xs font-normal text-fg3">{a.by}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {TABLE.map((row) => (
                  <tr key={row.label} className="border-b border-line align-top">
                    <th
                      scope="row"
                      className="sticky left-0 z-10 w-40 bg-bg py-3 pr-4 text-left font-medium text-fg"
                    >
                      {row.label}
                      {row.note && (
                        <span className="mt-1 block text-xs font-normal text-fg3">{row.note}</span>
                      )}
                    </th>
                    <td className="w-52 bg-accent-soft px-4 py-3">
                      <CellView cell={row.moneyos} strong />
                    </td>
                    {row.others.map((c, i) => (
                      <td key={APPS[i].key} className="w-44 px-4 py-3">
                        <CellView cell={c} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ── How they feel ────────────────────────────────── */}
        <section aria-labelledby="feel" className="mt-20">
          <SectionLabel id="feel">How each one feels to use</SectionLabel>
          <div className="mt-6 grid max-w-5xl gap-x-12 gap-y-10 md:grid-cols-2">
            <div className="rounded-2xl border border-accent/60 p-6 md:col-span-2">
              <h3 className="font-serif text-h3 font-medium">MoneyOS</h3>
              <p className="mt-2 text-base text-fg2">
                Home opens on your net worth, money in and out, and what needs
                you today: a bill coming up, a shop tab to pay, messages waiting
                to be added. Tell the assistant what you spent, out loud or in one
                line (&ldquo;tea 20 cash&rdquo;), or ask it how anything in the
                app works. The + button adds one expense or several at once, and
                a bKash message can be pasted or shared in. Everything is in
                English or বাংলা, light or dark, in your choice of colour.
              </p>
              <p className="mt-3">
                <Link href="/moneyos/#screens" className={link}>
                  See the screens →
                </Link>
              </p>
            </div>
            {APPS.map((a) => (
              <div key={a.key}>
                <h3 className="font-serif text-h3 font-medium">
                  {a.name} <span className="text-base font-normal text-fg3">by {a.by}</span>
                </h3>
                <p className="mt-2 text-base text-fg2">{a.feel}</p>
                <p className="mt-2 text-sm text-fg3">
                  <span className="label text-fg3">Good for</span> {a.bestFor}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Only in MoneyOS ──────────────────────────────── */}
        <section aria-labelledby="only" className="mt-20">
          <SectionLabel id="only">What you get only in MoneyOS</SectionLabel>
          <p className="mt-4 max-w-prose2 text-base text-fg2">
            None of the seven store listings mention these.
          </p>
          <ul className="mt-6 max-w-prose2 space-y-3">
            {[
              "Paste or share a bKash or bank SMS and get a transaction to confirm, without giving the app SMS permission",
              "Send and cash-out charges saved for each account, and recorded as their own expense",
              "Shop tabs (বাকির খাতা): buy on credit at a shop, keep your cash as it is, and pay the tab later",
              "Tally up (হিসাব মেলান): type what is really in your wallet and add the forgotten expenses by category until the gap is zero",
            ].map((p) => (
              <li key={p} className="flex gap-4">
                <span className="label mt-1 text-accent">—</span>
                <span className="text-base text-fg2">{p}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* ── Honest limits ────────────────────────────────── */}
        <section aria-labelledby="not-for" className="mt-20">
          <SectionLabel id="not-for">When another app may suit you better</SectionLabel>
          <ul className="mt-6 max-w-prose2 space-y-3">
            {NOT_FOR.map((p) => (
              <li key={p} className="flex gap-4">
                <span className="label mt-1 text-accent">—</span>
                <span className="text-base text-fg2">{p}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* ── Bangla summary ───────────────────────────────── */}
        <section aria-labelledby="bangla" lang="bn" className="mt-20">
          <SectionLabel id="bangla">সংক্ষেপে বাংলায়</SectionLabel>
          <div className="mt-6 max-w-prose2 space-y-4 text-lg leading-loose text-fg2">
            <p>
              Money Manager, Wallet, Money Lover, Spendee, Monefy, Goodbudget আর
              YNAB, জনপ্রিয় এই সাতটা অ্যাপের সাথে MoneyOS মিলিয়ে দেখা হয়েছে। এগুলো
              ভালো অ্যাপ, তবে বেশিরভাগই কার্ড আর বিদেশি ব্যাংকের লেনদেনের জন্য বানানো।
              সবগুলোরই পেইড প্ল্যান আছে, কয়েকটাতে বিজ্ঞাপন আছে, আর সবাই কোনো না
              কোনো তথ্য সংগ্রহ করে।
            </p>
            <p>
              MoneyOS পুরোপুরি ফ্রি, বিজ্ঞাপন নেই, সাইন-আপ লাগে না, কোনো তথ্য নেয় না।
              বিকাশ আর ব্যাংকের মেসেজ থেকে লেনদেন, সেন্ড আর ক্যাশ-আউট চার্জ, দোকানের
              বাকির খাতা আর “হিসাব মেলান”, এগুলো ওই সাতটা অ্যাপের কোনোটার বিবরণে
              নেই। দেনা-পাওনা আর বাজারের তালিকাও আছে। বাংলায় লেখা, বাংলায় বলা আর লাখ হিসেবে সংখ্যা,
              সবই আছে।
            </p>
            <p>
              তবে আইফোন ব্যবহার করলে, বা ব্যাংক থেকে নিজে নিজে লেনদেন আসা দরকার হলে,
              অথবা কয়েকটা ফোনে একসাথে একই বাজেট চালাতে চাইলে অন্য অ্যাপ বেশি মানাতে
              পারে।
            </p>
          </div>
        </section>

        {/* ── Method & sources ─────────────────────────────── */}
        <section aria-labelledby="method" className="mt-20">
          <SectionLabel id="method">How we compared</SectionLabel>
          <div className="mt-6 max-w-prose2 space-y-4 text-base text-fg2">
            <p>
              We picked apps that review sites recommend most often and that are
              among the most used and best rated in the app stores. Every fact
              about them was read on {CHECKED} from the app&apos;s own App Store
              listing (price, languages, ads and the developer&apos;s privacy
              declaration), the developer&apos;s website, or a published review.
              We left out star ratings because they change daily and differ by
              store and country.
            </p>
            <p>
              Prices are from the US App Store and differ by country and on
              Google Play. Privacy details are what each developer declares on
              the App Store; Apple does not verify them. Features change, so a
              row marked &ldquo;not in its listing&rdquo; may be out of date. If
              you spot a mistake, please{" "}
              <a href={`mailto:${MY_DETAILS.email}?subject=MoneyOS%20comparison`} className={link}>
                tell us
              </a>{" "}
              and it will be fixed. App names belong to their owners; this page
              is not linked to or endorsed by them. MoneyOS is an independent
              app, not affiliated with bKash or any bank.
            </p>
          </div>
          <h3 className="mt-8 label text-fg3">Sources</h3>
          <ul className="mt-4 max-w-prose2 space-y-2 text-sm">
            {SOURCES.map(([name, url]) => (
              <li key={url}>
                <a href={url} className={link} rel="noopener noreferrer">
                  {name}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-16 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-8">
          <Link href="/moneyos/" className={link}>
            ← Back to MoneyOS
          </Link>
          <Link href="/moneyos/privacy/" className={link}>
            Privacy policy
          </Link>
        </div>
      </main>

      <Footer />
    </>
  );
}
