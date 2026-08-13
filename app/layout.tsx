import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Manrope, Geist_Mono } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://rakaya.in"),
  title: {
    default: "Rakaya | Kayaking the backwaters of Kannur",
    template: "%s · Rakaya",
  },
  description:
    "Guided kayaking through the hidden backwaters, mangrove forests and island channels of Kannur, Kerala. Small groups, local sea guides, tide-timed departures.",
  openGraph: {
    title: "Rakaya | Kayaking the backwaters of Kannur",
    description:
      "Guided kayaking through the hidden backwaters, mangrove forests and island channels of Kannur, Kerala.",
    type: "website",
    locale: "en_IN",
  },
};

export const viewport: Viewport = {
  themeColor: "#04100d",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${manrope.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-abyss text-shell">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-200 focus:rounded-full focus:bg-shell focus:px-5 focus:py-2.5 focus:text-abyss focus:text-sm focus:font-semibold"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
