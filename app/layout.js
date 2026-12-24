import { Fraunces, Manrope } from "next/font/google";
import { siteUrl } from "../lib/site";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin", "latin-ext"],
  variable: "--font-sans",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin", "latin-ext"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: "Kaltrim Kodraliu — Frontend and Full Stack Developer",
  description:
    "Kaltrim Kodraliu, Frontend and Full Stack Developer in Prishtinë, Kosovo. View selected products, skills, and contact details.",
  authors: [{ name: "Kaltrim Kodraliu" }],
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Kaltrim Kodraliu — Frontend and Full Stack Developer",
    description:
      "Frontend and Full Stack Developer in Prishtinë, Kosovo. View selected products, skills, and contact details.",
    url: siteUrl,
    siteName: "Kaltrim Kodraliu",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kaltrim Kodraliu — Frontend and Full Stack Developer",
    description: "Kaltrim Kodraliu, Frontend and Full Stack Developer in Prishtinë, Kosovo.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/manifest.json",
};

export const viewport = {
  themeColor: "#f3efe7",
  width: "device-width",
  initialScale: 1,
};

const themeBoot = `
(function () {
  try {
    var saved = localStorage.getItem("theme");
    var theme =
      saved === "light" || saved === "dark"
        ? saved
        : window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";
    document.documentElement.setAttribute("data-theme", theme);
  } catch (error) {
    document.documentElement.setAttribute("data-theme", "light");
  }
})();
`;

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Kaltrim Kodraliu",
  jobTitle: "Frontend and Full Stack Developer",
  url: siteUrl,
  email: "mailto:kodraliukaltrim@gmail.com",
  telephone: "+38348624785",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Prishtinë",
    addressCountry: "XK",
  },
  sameAs: [
    "https://github.com/kaltrimkodraliu",
    "https://www.linkedin.com/in/kaltrim-kodraliu-1838081aa/",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${manrope.variable} ${fraunces.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBoot }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </head>
      <body>
        <noscript>You need to enable JavaScript to view this site.</noscript>
        {children}
      </body>
    </html>
  );
}
