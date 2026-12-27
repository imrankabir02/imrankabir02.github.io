import type { Metadata } from "next";
import Link from "next/link";
import AppPageHeader from "@/components/ui/AppPageHeader";
import Footer from "@/components/ui/Footer";
import { MY_DETAILS } from "@/data/portfolio";

const UPDATED = "27 December 2026";

type Section = { heading: string; body: React.ReactNode };

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const SECTIONS: Section[] = [
  {
    heading: "Who we are",
    body: (
      <p>
        MoneyOS (Android package <code className="font-mono text-sm">com.kabirbro.moneyos</code>)
        is made by {MY_DETAILS.name}, an independent developer in Bangladesh,
        published on Google Play as &ldquo;Kabir Bro&rdquo;. Questions about this
        policy or your data:{" "}
        <a
          href={`mailto:${MY_DETAILS.email}?subject=MoneyOS%20privacy`}
          className="text-accent underline underline-offset-4 hover:text-fg"
        >
          {MY_DETAILS.email}
        </a>
        .
      </p>
    ),
  },
  {
    heading: "What we collect",
    body: (
      <p>
        Nothing. The app has no analytics, no advertising SDKs, no crash
        reporting and no server of its own. Transactions, accounts, categories
        and budgets are stored in a local database in the app&apos;s private
        storage on your phone. The developer never receives them.
      </p>
    ),
  },
  {
    heading: "Backup files",
    body: (
      <p>
        You can save a backup as a file, locked with a passphrase you choose,
        and send it wherever you like. The passphrase is never stored or sent
        anywhere, and it cannot be recovered: without it the file cannot be
        opened by anyone.
      </p>
    ),
  },
  {
    heading: "Google Drive backups",
    body: (
      <>
        <p>
          If you sign in with Google and create a backup, an encrypted copy of
          your data is uploaded to your own Google Drive account, in a folder the
          app creates, and a small encryption key is kept in the app&apos;s
          hidden application-data area of your Drive so a new phone can read your
          backups. The app asks only for the Drive scopes it needs (
          <code className="font-mono text-sm">drive.file</code> and{" "}
          <code className="font-mono text-sm">drive.appdata</code>): it can see
          files it created, and nothing else in your Drive. The developer has no
          access to your Drive or your backups. Signing in also tells the app
          the name, email address and picture of that Google account. They are
          used only to show you which account is signed in, and are not sent to
          the developer. You can delete a backup at any
          time from the app or from Drive directly, and revoke the app&apos;s
          access in your Google Account settings.
        </p>
        <p className="mt-3">
          MoneyOS&apos;s use and transfer of information received from Google
          APIs adheres to the{" "}
          <a
            href="https://developers.google.com/terms/api-services-user-data-policy"
            className="text-accent underline underline-offset-4 hover:text-fg"
          >
            Google API Services User Data Policy
          </a>
          , including the Limited Use requirements. The information is used only
          to store and restore your backups for you; it is not used for
          advertising, not sold, and not shared with anyone.
        </p>
      </>
    ),
  },
  {
    heading: "What backups leave out",
    body: (
      <p>
        Receipt photos, shared messages still waiting for you, and what the
        assistant has learned are not in any backup, neither the file nor the
        one in Google Drive. They stay on that phone only, so keep a receipt you
        need somewhere else too before you change phones.
      </p>
    ),
  },
  {
    heading: "Safety backups",
    body: (
      <p>
        Before a restore replaces your data, the app can keep an encrypted copy
        of what was there, on that phone only. If the copy cannot be made,
        nothing is replaced until you choose to go on without it. The newest
        three are kept. From version 2.4.0 you can bring one back in Backup
        &amp; restore.
      </p>
    ),
  },
  {
    heading: "Encryption",
    body: (
      <p>
        Drive backups are encrypted with AES-256 before they leave the device.
        The key is generated on the device and held in the platform secure
        storage (Android Keystore), with the copy in your own Drive described
        above so a new phone can read them. Backup files use a key derived from
        your passphrase instead.
      </p>
    ),
  },
  {
    heading: "Device permissions",
    body: (
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <strong>Camera:</strong> only to photograph a receipt you choose to
          attach. Photos are picked with the system photo picker, so the app
          cannot see your gallery.
        </li>
        <li>
          <strong>Microphone:</strong> only while the app is listening, to turn
          what you say into text (see below). From version 2.3.0, once you have
          allowed the microphone, listening starts by itself when you open the
          assistant, and again when it asks you something back. The screen
          shows that it is listening. It stops when you go quiet, tap, type or
          leave the screen, and it never runs while the app is in the
          background. To turn the automatic start off, use Settings ▸ Listen
          when it opens, or the menu at the top of the assistant; the
          microphone then starts only when you ask for it, with a mic or Speak
          button.
        </li>
        <li>
          <strong>Fingerprint, face or screen lock:</strong> only to unlock the
          app, if you turn app lock on. Your phone does the check; the app only
          learns whether it passed.
        </li>
        <li>
          <strong>Notifications:</strong> only for reminders, alerts and
          summaries, such as budgets, bills, money owed and Tally up. Each kind
          can be switched off in Settings.
        </li>
        <li>
          <strong>Internet:</strong> only for Google Drive backup and your
          Google account picture, if you sign in. Your phone&apos;s Google Play
          Store, not MoneyOS, downloads the Bangla voice, checks for app updates
          and shows its rating card.
        </li>
      </ul>
    ),
  },
  {
    heading: "Voice",
    body: (
      <>
        <p>
          MoneyOS does not record or keep audio. Where your speech is turned
          into text depends on the language you speak:
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            <strong>Bangla:</strong> the app does it itself, on your phone, with
            no internet. The audio goes nowhere.
          </li>
          <li>
            <strong>English:</strong> your phone&apos;s own speech-recognition
            service does it. Depending on your phone, that service may send the
            audio to its maker (Google on most Android phones), as it does for
            any voice typing.
          </li>
        </ul>
        <p className="mt-3">
          From version 2.3.1, the Bangla voice is a separate part of the app,
          about 34 MB. Google Play downloads it once, after you tap Download in
          the assistant, in the same way as it delivers the app. MoneyOS sends
          nothing about you with it. After that, speaking Bangla needs no
          internet. If you already used the Bangla voice in version 2.2.0 or
          2.3.0, Google Play may bring it back by itself after the update.
        </p>
        <p className="mt-3">
          Bangla is also handled by your phone&apos;s service, in the same way as
          English, if the app&apos;s own Bangla voice cannot be delivered to your
          phone or cannot run on it, and in versions of MoneyOS before 2.2.0.
        </p>
      </>
    ),
  },
  {
    heading: "The assistant",
    body: (
      <>
        <p>
          What you say or type to the assistant is worked out on your phone, by
          rules inside the app. It is not sent to an AI service, and MoneyOS has
          no server to send it to. The conversation is kept only while the app is
          running, and nothing is added to your records until you save it.
        </p>
        <p className="mt-3">
          Two things are remembered on your phone: words it learned a category
          for, and up to 50 sentences it could not understand. Both are listed in
          Settings ▸ What the assistant has learned, where you can remove them.
          They are not included in backups. The developer sees those sentences
          only if you choose to send them. From version 2.4.0, a sentence that
          looks like it holds a one-time code, a PIN or a password is never kept
          there, and any kept before is removed.
        </p>
        <p className="mt-3">
          MoneyOS never writes to anyone for you. A reminder it words for someone
          who owes you is only shown on your screen, for you to copy and send.
        </p>
      </>
    ),
  },
  {
    heading: "Messages you paste or share",
    body: (
      <p>
        Bank and bKash messages you paste, in the message screen or the
        assistant, or share to MoneyOS from your messages app, are read on your
        device to suggest a transaction. They are
        not sent anywhere, and one-time passwords are never turned into a
        transaction. A shared message
        waits on your phone until you add it or skip it, and is then removed;
        waiting messages are not included in backups. Only the transactions you
        confirm are kept. MoneyOS does not read your inbox and asks for no SMS
        permission.
      </p>
    ),
  },
  {
    heading: "Deleting your data",
    body: (
      <>
        <p>
          Everything is on your phone, so you are in control of deleting it.
          There is no account to close and nothing held by the developer.
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            <strong>Everything on the phone:</strong> uninstall MoneyOS, or
            Android Settings ▸ Apps ▸ MoneyOS ▸ Storage ▸ Clear storage. This
            includes receipt photos and safety backups.
          </li>
          <li>
            <strong>Google Drive backups:</strong> in the app, Backup &amp; restore
            ▸ delete a backup; or delete the &ldquo;ExpenseTrackerBackups&rdquo; folder in your
            Drive. To remove the hidden key as well, open Google Drive on the web
            ▸ Settings ▸ Manage apps ▸ MoneyOS ▸ Delete hidden app data, and remove
            its access in your Google Account ▸ Security ▸ Your connections to third-party apps &amp; services.
          </li>
          <li>
            <strong>Backup files you saved:</strong> delete them wherever you
            kept them (Files, WhatsApp, email, cloud).
          </li>
        </ul>
        <p className="mt-3">
          Need help? Write to{" "}
          <a
            href={`mailto:${MY_DETAILS.email}?subject=MoneyOS%20data`}
            className="text-accent underline underline-offset-4 hover:text-fg"
          >
            {MY_DETAILS.email}
          </a>
          .
        </p>
      </>
    ),
  },
  {
    heading: "Children",
    body: (
      <p>
        MoneyOS is a general personal-finance tool and is not directed at
        children under 13.
      </p>
    ),
  },
  {
    heading: "Changes",
    body: (
      <p>
        If this policy changes, the new version will be posted here with a new
        date.
      </p>
    ),
  },
];

export const metadata: Metadata = {
  title: "MoneyOS Privacy Policy",
  description:
    "What the MoneyOS app collects (nothing), how backups work, and which permissions it uses.",
  alternates: { canonical: "/moneyos/privacy/" },
  openGraph: {
    type: "article",
    url: "https://imrankabir02.github.io/moneyos/privacy/",
    title: "MoneyOS Privacy Policy",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
};

export default function MoneyOSPrivacyPage() {
  return (
    <>
      <AppPageHeader />

      <main className="shell py-section">
        <div className="flex items-center gap-4">
          <span className="label text-accent">MoneyOS</span>
          <span className="label text-fg3">Privacy policy</span>
          <span className="rule flex-1" />
        </div>

        <h1 className="mt-8 font-serif text-h1 font-medium">Privacy policy</h1>
        <p className="mt-3 label text-fg3">Last updated {UPDATED}</p>

        <p className="mt-6 max-w-prose2 text-pretty font-serif text-deck italic text-fg2">
          MoneyOS is an offline-first personal finance app. Your financial
          records stay on your device unless you choose to save a backup file or
          back them up to your own Google Drive.
        </p>

        <div className="mt-12 max-w-prose2 space-y-10">
          {SECTIONS.map((s) => (
            <section key={s.heading} id={slug(s.heading)} className="scroll-mt-24">
              <h2 className="font-serif text-h3 font-medium">{s.heading}</h2>
              <div className="mt-3 text-base text-fg2">{s.body}</div>
            </section>
          ))}
        </div>

        <div className="mt-16 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-8">
          <p className="text-sm text-fg2">
            Questions:{" "}
            <a
              href={`mailto:${MY_DETAILS.email}`}
              className="text-accent underline underline-offset-4 hover:text-fg"
            >
              {MY_DETAILS.email}
            </a>
          </p>
          <Link
            href="/moneyos/"
            className="text-sm text-accent underline underline-offset-4 hover:text-fg"
          >
            ← About MoneyOS
          </Link>
        </div>
      </main>

      <Footer />
    </>
  );
}
