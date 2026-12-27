import type { Metadata } from "next";
import Link from "next/link";
import AppPageHeader from "@/components/ui/AppPageHeader";
import Footer from "@/components/ui/Footer";
import { MY_DETAILS } from "@/data/portfolio";

// The app's Play Store page, and the opt-in page testers join through.
const STORE_URL = "https://play.google.com/store/apps/details?id=com.kabirbro.moneyos";
const TEST_URL = "https://play.google.com/apps/testing/com.kabirbro.moneyos";

// WhatsApp chat for anyone who wants to be added as a tester.
const WHATSAPP_URL = `https://wa.me/8801614126363?text=${encodeURIComponent(
  "Hi, I'd like to test MoneyOS. My Play Store Gmail is: ",
)}`;

// The first public release (2.4.0) went to Google's review on 27 December 2026.
// Until it is approved the Play page opens only for testers, and the page says
// so beside the button and in "How can I get it?". Once the app is public, set
// IN_REVIEW to false: those lines and the tester instructions go away.
const IN_REVIEW = true;

const link = "text-accent underline underline-offset-4 hover:text-fg";

const FACTS = [
  ["Price", "Free"],
  ["Ads", "None"],
  ["Sign-up", "Not needed"],
  ["Internet", "Not needed"],
  ["Languages", "English · বাংলা"],
  ["Needs", "Android 7.0 or newer"],
];

// Real app screens with made-up sample data (public/moneyos/screens/).
const SCREENS = [
  { src: "/moneyos/screens/01.webp", alt: "Home: net worth with the Tally up button, a line to say or type an entry, and what needs attention" },
  { src: "/moneyos/screens/11.webp", alt: "The assistant with lunch, rickshaw and tea from one sentence, ready to check and save together" },
  { src: "/moneyos/screens/12.webp", alt: "The assistant opens on what matters today and answers “Can I afford shoes for 2000 taka?”" },
  { src: "/moneyos/screens/13.webp", alt: "The assistant explains what a budget is, with buttons for what to say next" },
  { src: "/moneyos/screens/14.webp", alt: "The assistant shows the transfer it is about to delete, and writes a polite reminder for Rahim to copy and send" },
  { src: "/moneyos/screens/09.webp", alt: "Tally up: cash is ৳650 short, lunch is added back and ৳350 is left to explain" },
  { src: "/moneyos/screens/02.webp", alt: "Adding an expense with category and account" },
  { src: "/moneyos/screens/03.webp", alt: "A pasted bKash message turned into a transaction" },
  { src: "/moneyos/screens/10.webp", alt: "Accounts with a shop tab: what is owed to the corner shop, with Add to tab and Pay off" },
  { src: "/moneyos/screens/04.webp", alt: "People: who owes whom, per person" },
  { src: "/moneyos/screens/05.webp", alt: "Budgets with progress bars" },
  { src: "/moneyos/screens/06.webp", alt: "Shopping mode: cart total against the plan" },
  { src: "/moneyos/screens/07.webp", alt: "Insights: income, expense and where most of the money went" },
  { src: "/moneyos/screens/08.webp", alt: "Calculator with a tape" },
];

type Feature = { id: string; heading: string; lead: string; points: string[] };

const FEATURES: Feature[] = [
  {
    id: "assistant",
    heading: "The assistant",
    lead: "Name anything in the app, out loud or typed, in Bangla or English. It does it, opens the right screen, or explains it.",
    points: [
      "Several things in one go: “tea 20 taka, rickshaw 60 taka” becomes two entries, ready to save together",
      "More than expenses: income, loans with a due date, transfers with their charge, bills, goals, budgets, shopping lists, shared bills and shop credit",
      "It asks for what is missing, and takes corrections: “না, ৩০ টাকা”",
      "Change or delete what is already there: “Change the internet bill to 1200”, “Delete the last transfer”. A card shows what will happen, and nothing does until you tap the button",
      "Ask about your money: “How much will be left at month end?”, “Can I afford shoes for 2000 taka?”, “Who owes me money?”, or a summary of last month",
      "Ask how anything works: “What is a budget?”, “How do I move to a new phone?”",
      "It opens any screen by name, or one bill, goal, person or account by its own",
      "A polite reminder for someone who owes you, written for you to copy and send yourself",
      "Settings too: “Turn on dark mode”, the language, reminders and their time",
      "It opens on what matters today: a bill or loan due, a budget nearly used up, how the month is heading. Once a day there is a short money tip as well, which you can switch off",
      "Bangla speech is understood on the phone itself, with no internet, after a one-time download of about 34 MB; English uses your phone’s own voice typing",
      "Once you allow the mic it listens as soon as it opens. One switch turns that off",
      "A round button on every tab, a Speak button on the home-screen widget, and a Speak shortcut on the app icon",
    ],
  },
  {
    id: "accounts",
    heading: "Accounts & balances",
    lead: "Every place your money lives, each with its own running balance.",
    points: [
      "Cash, bank accounts, credit cards and mobile wallets such as bKash and Nagad",
      "Each account has its own currency; cards have a credit limit and a payment day",
      "Several currencies in one total: set your own rate for each, and an entry keeps the rate it was saved at, so old months do not change",
      "Moving money or paying a card between dollars and taka asks for both amounts, so each account stays right",
      "Transfers between your own accounts, so moving money is never counted as spending",
      "Net worth leaves debts and dues out by default, with the total including them right below; one switch counts them in",
      "A monthly “check your balances” card, so the app and your wallet never drift apart",
    ],
  },
  {
    id: "tally",
    heading: "Tally up (হিসাব মেলান)",
    lead: "When the app says ৳5,000 but your wallet has ৳3,800, find out where it went.",
    points: [
      "Type what is really in the account; the gap shows straight away",
      "Add the expenses you forgot, category by category, and watch the gap count down to zero",
      "Whatever you cannot place is kept as Uncategorized, and waits on Home until you sort it into categories, or leave it",
      "Or mark the gap as not spending, a plain balance correction",
      "Past tallies are kept with what they changed, and any one can be undone",
      "One tap from the net worth card, from every account and from the add menu, plus an optional weekly reminder",
    ],
  },
  {
    id: "shop-tabs",
    heading: "Shop tabs (বাকির খাতা)",
    lead: "Buy on credit at the grocer, the hotel or the tea stall? Keep a tab for each shop.",
    points: [
      "Pick the shop as the account when you buy: the spending counts in its category, and your cash stays as it is",
      "What you owe each shop shows in its own group on Accounts, and counts in You owe and net worth",
      "Tap a shop to see its khata: what you bought, what you paid, and what was owed after each",
      "Pay off settles the tab in full or in part, from cash, bKash or a bank, and is never counted as spending twice",
      "An optional usual pay day, shown on Home when it comes near",
    ],
  },
  {
    id: "adding",
    heading: "Adding income & expenses",
    lead: "Fast enough to do at the shop counter.",
    points: [
      "Amount, category, account, date, time and a note — with suggestions from what you add most",
      "Say or type one line to the assistant instead: “tea 20 cash” or “salary 50k”",
      "Several at once: tap Add more; each line can have its own account and currency, and Save all saves them together",
      "Choose what the + button opens: an expense, income, a transfer, a loan, or a short list of them",
      "Missing a category? Make one from the picker with New, without leaving the form",
      "Photograph a receipt and keep it with the transaction",
      "Sums in every amount box, like a shop calculator: 450+180+160, or 1000+15%",
      "Repeating income and expenses (salary, rent, subscriptions) that record themselves when due",
      "Deleted something by mistake? Tap Undo straight away to bring it back",
      "History by month, with filters, a calendar view and search",
    ],
  },
  {
    id: "messages",
    heading: "bKash & bank messages",
    lead: "Paste the SMS your bank or bKash sends, and MoneyOS turns it into a transaction for you to confirm.",
    points: [
      "Paste one message or a whole pile at once; nothing is saved until you tap Add",
      "Or share a message to MoneyOS from your messages app: it opens ready to check, and waits on Home if you leave it for later",
      "Understands bKash (money received, bill payments with fees, loans, bank deposits), Eastern Bank alerts and card alerts",
      "With a message from another bank or wallet it fills in what the words suggest, and marks it for you to check",
      "Spots transfers between your own accounts — a bank debit and the bKash receipt for it are shown once",
      "The transaction ID is kept, so a message pasted twice is flagged “already added”",
      "One-time passwords are recognised and never read as a payment",
      "Read on your phone by rules — the messages are never uploaded. MoneyOS does not read your inbox and asks for no SMS permission; you choose what to paste or share",
    ],
  },
  {
    id: "charges",
    heading: "Charges & fees",
    lead: "The small charges that usually go missing are recorded properly.",
    points: [
      "Save each account’s usual send and cash-out charge, fixed or as a percentage",
      "It is filled in on transfers, loans and repayments, and recorded as its own expense under Fees & Charges",
      "When adding an expense from bKash, one switch adds the account’s charge too",
    ],
  },
  {
    id: "debts",
    heading: "Debts & dues (দেনা-পাওনা)",
    lead: "Who owes you, and whom you owe — with every repayment and charge.",
    points: [
      "Money lent and borrowed, with due dates, partial repayments and reminders",
      "Lent more or borrowed more on the same debt; add interest or a late fee",
      "A sending fee can be your expense, or added to what they owe",
      "Paying more than is owed is allowed: the extra is recorded as interest",
      "People view: the net amount per person across all their debts",
      "Settle up: debts in both directions cancel out, and only the difference goes through your account",
      "Split a bill: you pay, friends’ shares become money owed to you",
      "Picnic or trip where several people paid? Enter what each one spent, and MoneyOS works out each share and the fewest payments that settle it, ready to share as text",
    ],
  },
  {
    id: "budgets",
    heading: "Budgets, bills & goals",
    lead: "Plan the month, and see early when it is going off course.",
    points: [
      "Budgets per category for a week, a month, a year or your own dates, with progress bars and a warning before you cross them",
      "Budgets count the bills still to come, so “what is left” is honest",
      "Bills with reminders before, on and after the due date; pay, skip a month, or undo",
      "Savings goals with a target date and a monthly plan; goal money is set aside, not mixed with what is free to spend",
    ],
  },
  {
    id: "lists",
    heading: "Shopping lists",
    lead: "Plan the bazar with estimates, and record what you paid as you go.",
    points: [
      "Items with estimated prices, grouped by category, on as many lists as you like",
      "Add to a list by its name through the assistant, or take something off it",
      "Bought it: record the price and account in one step, or tick it off now and record later",
      "Shopping mode: a running total of the cart against the plan, with a warning when it goes over",
      "Shop again: a fresh copy of the list with last time’s prices as the new estimates",
    ],
  },
  {
    id: "insights",
    heading: "Insights & reports",
    lead: "Plain answers to “where did my money go?”.",
    points: [
      "Today, week, month, year or any range: spending by category, income against expense, trends",
      "This month against last, the categories that moved, and the month-end forecast at this pace",
      "A report: biggest expenses, what you spend on most often, unexpected spending, the busiest day",
      "An optional Sunday-evening summary and a quiet month-end recap",
      "Export to CSV, Excel or PDF",
    ],
  },
  {
    id: "tools",
    heading: "Calculator & shortcuts",
    lead: "The little tools you reach for every day.",
    points: [
      "A calculator with + − × ÷, brackets and %, and a tape of your sums with a total",
      "“Add as expense / income” from the result, or open it from any amount box",
      "App-icon shortcuts: Speak, Add expense, Add income, Transfer, Calculator",
      "A home-screen widget with today’s spending, cash in hand, and buttons to speak or add",
    ],
  },
  {
    id: "guide",
    heading: "Help when you start",
    lead: "Learn it by using it, with your own entries and no demo data.",
    points: [
      "A one-minute tour of the + button, the tabs, Tally up and settings; skip it any time",
      "Your first 3 steps on Home, then a few more at a time; they tick themselves off as you do them",
      "A short guide note the first time you open each screen",
      "Replay the tour, or bring the list and notes back, from Help",
    ],
  },
  {
    id: "backup",
    heading: "Backup & moving phones",
    lead: "Your data is yours to keep, and to take with you.",
    points: [
      "Save a backup file locked with a passphrase you choose, and send it anywhere — Files, WhatsApp, email, any cloud",
      "Or back up to your own Google Drive, encrypted on the phone first (AES-256)",
      "Scheduled backups, so you do not have to remember",
      "Restore on a new phone from the file or from Drive, right from the welcome screen",
      "Before a restore replaces anything, what was on the phone is kept as a safety backup, and Bring back returns to it",
      "Receipt photos stay on the phone and are not part of backups",
    ],
  },
  {
    id: "privacy-security",
    heading: "Privacy & security",
    lead: "A money app should be the most private app on your phone.",
    points: [
      "No account, no ads, no analytics, no crash reporting, no server — the developer never receives your data",
      "Fingerprint or face app lock, with auto-lock",
      "Hide amounts: every amount shows as •••• until you tap the eye",
    ],
  },
  {
    id: "yours",
    heading: "Made to feel like yours",
    lead: "Small settings that make it fit how you count money.",
    points: [
      "English or Bangla, with dates to match, and numbers as ১২৩ or 123",
      "Lakh-style grouping (1,58,410) or international (158,410)",
      "Your own categories, icons and colours; hide the ones you never use, built-in ones too, without losing old entries",
      "Reorder or hide the cards on Home",
      "Light and dark themes, and 19 accent colours",
      "Optional habit nudges — days logged, badges, a monthly challenge — that never reward spending, and switch off in one tap",
    ],
  },
];

const STEPS = [
  {
    title: "Install and pick your language",
    body: "English or বাংলা, and your currency. No sign-up and no email. A one-minute tour is there if you want it.",
  },
  {
    title: "Add your accounts",
    body: "Cash, bank, bKash, cards. Say how much cash is in hand; the other balances can wait.",
  },
  {
    title: "Record as you go",
    body: "Tell the assistant, tap +, or paste or share a bKash message. Tally up now and then to stay matched with your wallet.",
  },
  {
    title: "Save a backup",
    body: "A passphrase-locked file or your own Google Drive, so a lost phone never means lost records.",
  },
];

const FAQ: { q: string; a: React.ReactNode }[] = [
  {
    q: "Is MoneyOS free?",
    a: "Yes. It is free, with no ads and nothing locked. If optional extras are ever added, everything that is free today stays free.",
  },
  {
    q: "Does it need the internet?",
    a: "No. Your records, the assistant and speaking Bangla all work offline. The internet is needed only for a Google Drive backup, if you want one, for speaking English on phones without an offline voice pack, for the one-time Bangla voice download, and for app updates from Google Play.",
  },
  {
    q: "Who can see my data?",
    a: "Only you. Your records are stored on your phone. There is no MoneyOS server and no account, so the developer cannot see them even if asked.",
  },
  {
    q: "Does it read my SMS automatically?",
    a: "No. MoneyOS never reads your inbox and does not ask for SMS permission. You paste a bKash or bank message in, or share it to MoneyOS from your messages app; only that text is read, on your phone.",
  },
  {
    q: "Is the assistant an online AI? Is it always listening?",
    a: (
      <>
        No to both. It works by rules inside the app, so what you ask stays on
        your phone. The mic is on only while the assistant is open and shows that
        it is listening, and it stops when you go quiet, tap, type or leave. More
        in{" "}
        <Link href="/moneyos/privacy/#voice" className={link}>
          the privacy policy
        </Link>
        .
      </>
    ),
  },
  {
    q: "The app and my wallet don’t match. What do I do?",
    a: "Use Tally up (হিসাব মেলান), on the net worth card or on any account. Type what is really there, add the expenses you forgot by category until the gap is zero, and keep the rest as Uncategorized to sort out later.",
  },
  {
    q: "Can I keep track of credit at a shop (বাকি)?",
    a: "Yes. Add each shop as a Shop tab. Buying there counts as spending in its category without touching your cash, and you see what you owe each shop until you pay it.",
  },
  {
    q: "How is it different from other money apps?",
    a: (
      <>
        It is free with no ads, needs no account, collects nothing, and fits how
        we pay here: cash, bKash messages and credit at the corner shop. See{" "}
        <Link href="/moneyos/compare/" className={link}>
          MoneyOS compared with seven popular money apps
        </Link>
        .
      </>
    ),
  },
  {
    q: "Does it connect to my bank or bKash account?",
    a: "No. It does not move money, lend money or log in anywhere. It is a ledger: it shows what you record. MoneyOS is an independent app, not affiliated with bKash or any bank.",
  },
  {
    q: "Which banks and wallets does message reading understand?",
    a: "It knows bKash, Eastern Bank (EBL) and common card alerts best. With other messages it takes the amount and what it can from the words, and marks the entry so you look it over. Nothing is saved until you add it.",
  },
  {
    q: "What if I lose my phone or buy a new one?",
    a: "Restore from your backup file (with its passphrase) or from your Google Drive backup on the new phone. Receipt photos are not in backups. Without a backup the data cannot be recovered — so turn on scheduled backups.",
  },
  {
    q: "I forgot my backup passphrase. Can you recover it?",
    a: "No one can. The passphrase is never stored or sent anywhere — that is what keeps the file safe. Keep it somewhere you trust.",
  },
  {
    q: "Can I use it outside Bangladesh, or with other currencies?",
    a: "Yes. Choose your main currency when you start; each account can have its own. You set the exchange rates yourself, and totals are shown in your main currency. It works in English anywhere.",
  },
  {
    q: "How do I delete my data?",
    a: (
      <>
        Uninstall the app to remove everything on the phone, and delete any
        backups you made. Step-by-step:{" "}
        <Link href="/moneyos/privacy/#deleting-your-data" className={link}>
          deleting your data
        </Link>
        .
      </>
    ),
  },
  {
    q: "How can I get it?",
    a: IN_REVIEW ? (
      <>
        From{" "}
        <a href={STORE_URL} className={link}>
          Google Play
        </a>
        . The first public release went to Google&rsquo;s review on 27 December
        2026, and the page opens for everyone once it is approved. Want it before
        then? Testing is open by invitation:{" "}
        <a href={WHATSAPP_URL} className={link}>
          message on WhatsApp
        </a>{" "}
        or email{" "}
        <a href={`mailto:${MY_DETAILS.email}?subject=MoneyOS%20tester`} className={link}>
          {MY_DETAILS.email}
        </a>{" "}
        with the Gmail address you use on Play. Once you are added, open{" "}
        <a href={TEST_URL} className={link}>
          the test page
        </a>{" "}
        on your phone with that account, tap <strong>Become a tester</strong>, then
        install it from Google Play.
      </>
    ) : (
      <>
        <a href={STORE_URL} className={link}>
          Install it from Google Play
        </a>
        . It is free, and needs Android 7.0 or newer.
      </>
    ),
  },
  {
    q: "I found a bug or have an idea.",
    a: (
      <>
        Please write to{" "}
        <a href={`mailto:${MY_DETAILS.email}?subject=MoneyOS%20feedback`} className={link}>
          {MY_DETAILS.email}
        </a>{" "}
        — every message is read.
      </>
    ),
  },
];

export const metadata: Metadata = {
  title: "MoneyOS — Know your money",
  description:
    "MoneyOS is a free, private, offline money tracker for Android, with an assistant you can talk to in Bangla or English: expenses, budgets, bills, debts & dues, Tally up, shop tabs (বাকির খাতা), shopping lists and bKash messages, in English and Bangla. No ads, no sign-up.",
  alternates: { canonical: "/moneyos/" },
  openGraph: {
    type: "website",
    url: "https://imrankabir02.github.io/moneyos/",
    title: "MoneyOS — Know your money",
    description:
      "A free, private money tracker for Android, in English and Bangla. Built by Mridha Imran Kabir.",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
};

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

export default function MoneyOSPage() {
  return (
    <>
      <AppPageHeader />

      <main className="shell py-section">
        {/* ── Hero ─────────────────────────────────────────── */}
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
          Know your money. A free, private money tracker that keeps your records
          on your phone — expenses, budgets, bills, debts &amp; dues, shop tabs
          and shopping lists. Tell its assistant what you spent, in বাংলা or
          English.
        </p>

        <div className="mt-8">
          <a
            href={STORE_URL}
            className="inline-flex items-center rounded-full bg-accent px-6 py-3 text-sm font-medium text-bg transition-opacity hover:opacity-90"
          >
            Get it on Google Play
          </a>
          {IN_REVIEW && (
            <p className="mt-4 max-w-prose2 text-sm text-fg2">
              In Google&rsquo;s review now: the Play page opens for everyone as
              soon as the release is approved.
            </p>
          )}
        </div>

        <dl className="mt-10 grid max-w-3xl grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-3">
          {FACTS.map(([k, v]) => (
            <div key={k}>
              <dt className="label text-fg3">{k}</dt>
              <dd className="mt-1 text-base text-fg">{v}</dd>
            </div>
          ))}
        </dl>

        {/* ── Screens ──────────────────────────────────────── */}
        <section aria-labelledby="screens" className="mt-16">
          <SectionLabel id="screens">Screens</SectionLabel>
          <ul className="-mx-4 mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4">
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
            Real app screens with made-up sample data. Swipe for more.
          </p>
        </section>

        {/* ── Why ──────────────────────────────────────────── */}
        <section aria-labelledby="why" className="mt-16">
          <SectionLabel id="why">Why MoneyOS</SectionLabel>
          <div className="mt-6 grid max-w-4xl gap-8 sm:grid-cols-3">
            {[
              ["Private", "Your records never leave your phone unless you back them up — and then only encrypted, to a place you choose."],
              ["Made for how we pay", "bKash and bank messages, send and cash-out charges, money lent to friends, credit at the corner shop, the weekly bazar."],
              ["Quick", "One sentence out loud, one line, or one tap. A record takes seconds, so you actually keep it up."],
            ].map(([h, b]) => (
              <div key={h}>
                <h3 className="font-serif text-h3 font-medium">{h}</h3>
                <p className="mt-2 text-base text-fg2">{b}</p>
              </div>
            ))}
          </div>
          <p className="mt-8">
            <Link href="/moneyos/compare/" className={link}>
              How MoneyOS compares with Money Manager, Wallet, YNAB and other popular apps →
            </Link>
          </p>
        </section>

        {/* ── Contents ─────────────────────────────────────── */}
        <nav aria-label="Features" className="mt-16">
          <SectionLabel id="contents">Everything it does</SectionLabel>
          <ul className="mt-6 flex flex-wrap gap-2">
            {FEATURES.map((f) => (
              <li key={f.id}>
                <a
                  href={`#${f.id}`}
                  className="inline-block rounded-full border border-line px-3 py-1.5 text-sm text-fg2 transition-colors hover:border-accent hover:text-fg"
                >
                  {f.heading}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* ── Features ─────────────────────────────────────── */}
        <div className="mt-12 grid max-w-5xl gap-x-12 gap-y-14 md:grid-cols-2">
          {FEATURES.map((f) => (
            <section key={f.id} id={f.id} className="scroll-mt-24">
              <h3 className="font-serif text-h3 font-medium">{f.heading}</h3>
              <p className="mt-2 text-base italic text-fg2">{f.lead}</p>
              <ul className="mt-4 space-y-3">
                {f.points.map((p) => (
                  <li key={p} className="flex gap-4">
                    <span className="label mt-1 text-accent">—</span>
                    <span className="text-base text-fg2">{p}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        {/* ── Getting started ──────────────────────────────── */}
        <section aria-labelledby="start" className="mt-20">
          <SectionLabel id="start">Getting started</SectionLabel>
          <ol className="mt-6 grid max-w-5xl gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <li key={s.title}>
                <span className="font-serif text-h2 text-accent">{i + 1}</span>
                <h3 className="mt-1 font-medium text-fg">{s.title}</h3>
                <p className="mt-2 text-sm text-fg2">{s.body}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* ── Privacy in short ─────────────────────────────── */}
        <section aria-labelledby="privacy" className="mt-20">
          <SectionLabel id="privacy">Your privacy, in short</SectionLabel>
          <ul className="mt-6 max-w-prose2 space-y-3">
            {[
              "MoneyOS collects nothing. There are no analytics, ads, crash reports or servers.",
              "Messages you paste or share are read on the phone and never sent anywhere.",
              "Google Drive backups are encrypted before they leave the phone, and the app can see only the files it created.",
              "The microphone is used only while the assistant shows that it is listening. Once allowed, it starts when you open the assistant; one switch turns that off.",
              "Bangla speech is turned into text on your phone. English uses your phone’s speech service, which may send the audio to its maker.",
              "The camera is used only for a receipt you choose to photograph.",
            ].map((p) => (
              <li key={p} className="flex gap-4">
                <span className="label mt-1 text-accent">—</span>
                <span className="text-base text-fg2">{p}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5">
            <Link href="/moneyos/privacy/" className={link}>
              Read the full privacy policy →
            </Link>
          </p>
        </section>

        {/* ── Bangla summary ───────────────────────────────── */}
        <section aria-labelledby="bangla" lang="bn" className="mt-20">
          <SectionLabel id="bangla">সংক্ষেপে বাংলায়</SectionLabel>
          <div className="mt-6 max-w-prose2 space-y-4 text-lg leading-loose text-fg2">
            <p>
              MoneyOS আপনার প্রতিদিনের হিসাবের নিরাপদ খাতা। আয়-ব্যয়, বাজেট, বিল,
              সঞ্চয়ের লক্ষ্য, দেনা-পাওনা, দোকানের বাকির খাতা আর বাজারের তালিকা, সব এক
              জায়গায়। বিকাশ বা ব্যাংকের মেসেজ পেস্ট বা শেয়ার করলেই লেনদেন তৈরি হয়ে যায়,
              আপনি দেখে নিলে তবেই সেভ হয়।
            </p>
            <p>
              অ্যাসিস্ট্যান্টকে মুখে বলুন: “চা বিশ টাকা, রিকশা ষাট টাকা”। খরচ, ধার,
              ট্রান্সফার, বিল, বাজেট সবই বলে লেখা যায়, কিছু বাদ গেলে সে জিজ্ঞেস করে
              নেয়। আগের লেখা বদলাতে বা মুছতেও বলা যায়: “ইন্টারনেট বিল ১২০০ টাকা করো”,
              “শেষ ট্রান্সফারটা মুছে দাও”। আপনি দেখে বোতাম চাপার আগে কিছুই বদলায় না।
            </p>
            <p>
              “মাস শেষে কত থাকবে?” জিজ্ঞেস করলে উত্তর দেয়। “বাজেট কী?” বা অ্যাপের
              যেকোনো কিছু কীভাবে করে, জিজ্ঞেস করলে বুঝিয়ে বলে। যে পাতার নাম বলবেন,
              সেটাই খুলে দেয়। বাংলা কথা ফোনেই বোঝে, ইন্টারনেট লাগে না, শুধু শুরুতে
              একবার প্রায় ৩৪ MB নামিয়ে নিতে হয়। মাইকের অনুমতি দিলে অ্যাসিস্ট্যান্ট
              খুললেই শোনে, না চাইলে সেটিংসে বন্ধ করা যায়।
            </p>
            <p>
              ওয়ালেটের টাকার সাথে অ্যাপের হিসাব না মিললে “হিসাব মেলান” খুলুন: আসলে কত
              আছে লিখুন, ভুলে যাওয়া খরচ ক্যাটাগরি ধরে যোগ করুন, যা মনে পড়ে না তা
              “ক্যাটাগরি ছাড়া” থাকবে, পরে ভাগ করা যাবে। নতুনদের জন্য আছে এক মিনিটের
              ট্যুর আর শুরু করার তালিকা।
            </p>
            <p>
              অ্যাপটি সম্পূর্ণ ফ্রি, কোনো বিজ্ঞাপন নেই, সাইন-আপ লাগে না, ইন্টারনেটও
              লাগে না। আপনার সব তথ্য থাকে শুধু আপনার ফোনে। চাইলে পাসফ্রেজ দিয়ে লক করা
              ব্যাকআপ ফাইল বা নিজের Google Drive-এ এনক্রিপ্টেড ব্যাকআপ রাখতে পারবেন।
              রসিদের ছবি শুধু ফোনেই থাকে, ব্যাকআপে যায় না।
            </p>
            <p>
              MoneyOS শুধু হিসাব রাখার খাতা। এটা টাকা পাঠায় না, ধার দেয় না, বিকাশ বা
              কোনো ব্যাংকের সাথে এর কোনো সম্পর্কও নেই।
              {IN_REVIEW &&
                " অ্যাপটি এখন Google-এর রিভিউতে আছে, অনুমোদন হলেই Google Play-এর পাতা সবার জন্য খুলবে।"}
            </p>
          </div>
        </section>

        {/* ── FAQ ──────────────────────────────────────────── */}
        <section aria-labelledby="faq" className="mt-20">
          <SectionLabel id="faq">Questions</SectionLabel>
          <div className="mt-4 max-w-prose2 divide-y divide-line">
            {FAQ.map((f) => (
              <details key={f.q} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-medium text-fg">
                  {f.q}
                  <span className="label text-fg3 transition-transform group-open:rotate-45" aria-hidden>
                    +
                  </span>
                </summary>
                <div className="mt-3 text-base text-fg2">{f.a}</div>
              </details>
            ))}
          </div>
        </section>

        {/* ── Footer links ─────────────────────────────────── */}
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
            <a href="/" className={link}>
              View portfolio →
            </a>
          </p>
        </div>
      </main>

      <Footer />
    </>
  );
}
