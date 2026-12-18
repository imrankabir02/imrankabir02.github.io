import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Newsreader } from "next/font/google";
import "./globals.css";
import { MY_DETAILS } from "@/data/portfolio";

const sans = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
});

// Display face. Italic is load-bearing: decks and pull quotes use it.
const serif = Newsreader({
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
  variable: "--font-serif",
});

const SITE_URL = "https://imrankabir02.github.io";
// Declared summary_large_image needs a real asset behind it, or every share
// on LinkedIn/Slack/WhatsApp renders an empty grey box.
const OG_IMAGE = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: `${MY_DETAILS.name} — ${MY_DETAILS.title}`,
};
const DESCRIPTION =
  "Backend engineer in Django, FastAPI and Laravel who also ships native Android apps in Kotlin, Flutter apps and full-stack TypeScript products. Work grouped by backend, Android, frontend and data.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${MY_DETAILS.name} — ${MY_DETAILS.title}`,
    template: `%s · ${MY_DETAILS.name}`,
  },
  description: DESCRIPTION,
  keywords: [
    "backend engineer",
    "Django",
    "FastAPI",
    "Laravel",
    "TypeScript",
    "Flutter",
    "Android",
    "Kotlin",
    "Jetpack Compose",
    "React",
    "Supabase",
    "PostGIS",
    "Next.js",
    "PostgreSQL",
    "Celery",
    "multi-tenant",
    "Row-Level Security",
    "Bangladesh",
  ],
  authors: [{ name: MY_DETAILS.name, url: SITE_URL }],
  creator: MY_DETAILS.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: SITE_URL,
    siteName: MY_DETAILS.name,
    title: `${MY_DETAILS.name} — ${MY_DETAILS.title}`,
    description: DESCRIPTION,
    locale: "en_US",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: `${MY_DETAILS.name} — ${MY_DETAILS.title}`,
    description: DESCRIPTION,
    images: [OG_IMAGE.url],
  },
  robots: { index: true, follow: true },
};

// Runs before paint so the stored theme applies without a flash. Paper-light
// is the default; dark only for visitors who ask for it (stored or OS-level).
const BOOT = `(function(){document.documentElement.classList.add("js");try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";}document.documentElement.setAttribute("data-theme",t);}catch(e){document.documentElement.setAttribute("data-theme","light");}})();`;

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: MY_DETAILS.name,
  jobTitle: MY_DETAILS.title,
  email: `mailto:${MY_DETAILS.email}`,
  url: SITE_URL,
  sameAs: [MY_DETAILS.github],
  worksFor: { "@type": "Organization", name: MY_DETAILS.company },
  address: { "@type": "PostalAddress", addressLocality: MY_DETAILS.address },
  knowsAbout: ["Django", "FastAPI", "Laravel", "TypeScript", "Kotlin", "Android", "Flutter", "React", "PostgreSQL", "PostGIS", "Celery", "Docker"],
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0c0e12" },
    { media: "(prefers-color-scheme: light)", color: "#f7f6f3" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
      </head>
      <body
        className={`${sans.variable} ${serif.variable} ${mono.variable} bg-bg font-sans text-fg antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
