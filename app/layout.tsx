import "../global.css";
import { Inter } from "@next/font/google";
import LocalFont from "@next/font/local";
import { Metadata } from "next";
import { Analytics } from "./components/analytics";

export const metadata: Metadata = {
  metadataBase: new URL("https://hamayounbhatti.vercel.app"),
  title: {
    default: "Hamayoun Bhatti — Software Engineer in Lahore | Laravel & Next.js",
    template: "%s | Hamayoun Bhatti",
  },
  description:
    "Hamayoun Bhatti is a Software Engineer and Team Lead in Lahore, Pakistan, building Laravel and Next.js web apps, REST APIs and FBR e-invoicing systems.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Hamayoun Bhatti — Software Engineer in Lahore | Laravel & Next.js",
    description:
      "Hamayoun Bhatti is a Software Engineer and Team Lead in Lahore, Pakistan, building Laravel and Next.js web apps, REST APIs and FBR e-invoicing systems.",
    url: "https://hamayounbhatti.vercel.app/",
    siteName: "Hamayoun Bhatti",
    locale: "en_US",
    type: "profile",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Hamayoun Bhatti — Software Engineer in Lahore",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  twitter: {
    title: "Hamayoun Bhatti — Software Engineer in Lahore | Laravel & Next.js",
    description:
      "Hamayoun Bhatti is a Software Engineer and Team Lead in Lahore, Pakistan, building Laravel and Next.js web apps, REST APIs and FBR e-invoicing systems.",
    card: "summary_large_image",
    images: ["/twitter-image"],
  },
  icons: {
    shortcut: "/logo_1.png",
  },
};

const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://hamayounbhatti.vercel.app/#person",
  name: "Hamayoun Bhatti",
  alternateName: "Muhammad Hamayoun Zaheer Bhatti",
  url: "https://hamayounbhatti.vercel.app/",
  jobTitle: "Software Engineer / Team Lead",
  worksFor: { "@type": "Organization", name: "XConsol", url: "https://xconsol.com/" },
  address: { "@type": "PostalAddress", addressLocality: "Lahore", addressCountry: "PK" },
  knowsAbout: ["Laravel", "Next.js", "React", "TypeScript", "PHP", "MySQL", "REST APIs", "FBR Digital Invoicing", "ERPNext"],
  sameAs: [
    "https://github.com/HamayounBhatti",
    "https://www.linkedin.com/in/hamayoun-bhatti-271516166",
  ],
};

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const calSans = LocalFont({
  src: "../public/fonts/CalSans-SemiBold.ttf",
  variable: "--font-calsans",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={[inter.variable, calSans.variable].join(" ")}>
      <head>
        <Analytics />
      </head>
      <body
        className={`bg-black ${process.env.NODE_ENV === "development" ? "debug-screens" : undefined
          }`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }}
        />
        {children}
      </body>
    </html>
  );
}
