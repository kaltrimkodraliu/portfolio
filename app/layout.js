import { Fraunces, Manrope } from "next/font/google";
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

const assetPrefix = process.env.NEXT_PUBLIC_BASE_PATH || "/portfolio";

export const metadata = {
  metadataBase: new URL("https://kaltrimkodraliu.github.io/portfolio/"),
  title: "Kaltrim Kodraliu — Web Developer",
  description:
    "Portfolio of Kaltrim Kodraliu, Frontend and Full-Stack Web Developer. Projects, skills, and contact: +383 48 624785.",
  authors: [{ name: "Kaltrim Kodraliu" }],
  alternates: {
    canonical: "https://kaltrimkodraliu.github.io/portfolio/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Kaltrim Kodraliu — Web Developer",
    description: "Personal portfolio of Kaltrim Kodraliu. View projects, skills, and contact options.",
    url: "https://kaltrimkodraliu.github.io/portfolio/",
    siteName: "Kaltrim Kodraliu",
    images: ["https://kaltrimkodraliu.github.io/portfolio/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kaltrim Kodraliu — Web Developer",
    description: "Personal portfolio of Kaltrim Kodraliu, Web Developer.",
    images: ["https://kaltrimkodraliu.github.io/portfolio/og-image.png"],
  },
  icons: {
    icon: [
      { url: `${assetPrefix}/favicon.svg`, type: "image/svg+xml" },
      { url: `${assetPrefix}/favicon-32.png`, sizes: "32x32", type: "image/png" },
    ],
    apple: `${assetPrefix}/apple-touch-icon.png`,
  },
  manifest: `${assetPrefix}/manifest.json`,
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
  jobTitle: "Frontend & Full-Stack Web Developer",
  url: "https://kaltrimkodraliu.github.io/portfolio/",
  email: "mailto:kodraliukaltrim@gmail.com",
  telephone: "+38348624785",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Podujevë",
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
