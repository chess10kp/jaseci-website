import type { Metadata } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Jac programming language",
  description:
    "Jac combines typed AI operations, graph-native data, persistent backend logic, APIs, and frontend interfaces while retaining Python-like semantics.",
  icons: "/jaseci-logo.png",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geist.variable} ${jetbrainsMono.variable}`}>
      <body>
        {/*
          Adobe Fonts — Mr Eaves XL Sans (the paragraph face; see --font-body in
          globals.css). It's licensed, so it loads only through YOUR Adobe
          web-project kit — there is no public URL to import:
            1. fonts.adobe.com → "Create a Web Project", add "Mr Eaves XL Sans"
            2. copy the kit id, then uncomment the <link> below and paste it in
            3. make sure the family name your kit shows matches "mr-eaves-xl-sans"
               in --font-body (adjust either side if Adobe names it differently)
          Until the kit is live, paragraphs fall back to the current sans — no
          visual change. React 19 hoists this <link> into <head> automatically.
        */}
        {/*
          Work Sans — the site's primary sans/body face, loaded from Google
          Fonts. Hoisted into <head> by React 19 automatically.
        */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Work+Sans:ital,wght@0,100..900;1,100..900&display=swap"
          rel="stylesheet"
        />
        {/* <link rel="stylesheet" href="https://use.typekit.net/YOUR_KIT_ID.css" /> */}
        {children}
      </body>
    </html>
  );
}
