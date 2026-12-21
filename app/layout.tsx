import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Arabic, Inter, JetBrains_Mono, Orbitron } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const plexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic", "latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const siteUrl = "https://www.abazaradam.me";
const title = "Abazar Adam | Software Engineer & Cybersecurity Engineer";
const description =
  "Abazar Adam is a software and cybersecurity engineer building secure full-stack and mobile applications and SOC detection tooling (Sigma, MITRE ATT&CK). Cybersecurity student at Multimedia University and founder of EvoTech.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    "Abazar Adam",
    "Software Engineer",
    "Cybersecurity Engineer",
    "Spring Boot",
    "React",
    "React Native",
    "Application Security",
    "Penetration Testing",
    "Detection Engineering",
    "Sigma rules",
    "MITRE ATT&CK",
    "CyberThreatX",
    "Malaysia",
  ],
  authors: [{ name: "Abazar Adam", url: siteUrl }],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: "Abazar Adam",
    type: "website",
    locale: "en_US",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Abazar Adam — Software & Cybersecurity Engineer" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.png"],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbf9ff" },
    { media: "(prefers-color-scheme: dark)", color: "#05000a" },
  ],
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Abazar Adam",
  url: siteUrl,
  jobTitle: "Software Engineer & Cybersecurity Engineer",
  description,
  alumniOf: { "@type": "CollegeOrUniversity", name: "Multimedia University (MMU)" },
  sameAs: ["https://github.com/AbazarAdam", "https://www.linkedin.com/in/abazaradam"],
  knowsAbout: [
    "Software Engineering",
    "Cybersecurity",
    "Spring Boot",
    "React",
    "Application Security",
    "Penetration Testing",
    "Detection Engineering",
    "MITRE ATT&CK",
  ],
};

// Apply the saved (or default light) theme before first paint to avoid a flash.
const themeScript = `try{var t=localStorage.getItem('theme')==='dark'?'dark':'light';var c=document.documentElement.classList;c.remove('dark','light');c.add(t)}catch(e){}`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${inter.variable} ${orbitron.variable} ${jetBrainsMono.variable} ${plexArabic.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
