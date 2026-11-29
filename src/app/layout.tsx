import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { emailAddress, githubUrl, heroPlain, profile, site } from "@/data/site";
import "./globals.css";

const paperlogy = localFont({
  src: [
    {
      path: "../fonts/paperlogy/Paperlogy-4Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/paperlogy/Paperlogy-5Medium.woff2",
      weight: "500",
      style: "normal",
    },
  ],
  variable: "--font-paperlogy",
  display: "swap",
});

const title = `${profile.name}, ${profile.role}`;

const themeBoot = `(() => {
  try {
    const stored = localStorage.getItem("theme");
    const theme =
      stored === "light" || stored === "dark"
        ? stored
        : window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";
    document.documentElement.setAttribute("data-theme", theme);
  } catch {
    document.documentElement.setAttribute("data-theme", "light");
  }
})();`;

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  url: site.url,
  email: emailAddress,
  sameAs: [githubUrl],
  worksFor: {
    "@type": "Organization",
    name: "인스웨이브",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f3ee" },
    { media: "(prefers-color-scheme: dark)", color: "#141311" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description: heroPlain,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description: heroPlain,
    url: "/",
    siteName: profile.name,
    locale: "ko_KR",
    type: "website",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: heroPlain,
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={paperlogy.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBoot }} />
      </head>
      <body className="min-h-screen">
        <div className="column-rules" aria-hidden="true" />
        <a href="#main" className="skip-link">
          본문으로 건너뛰기
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
