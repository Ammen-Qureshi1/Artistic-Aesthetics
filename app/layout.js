import "./globals.css";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
});

export const metadata = {
  title: "Artistic Aesthetics | Bridal, Henna & SFX Artistry",
  description: "Timeless Bridal Glam, Intricate Henna & Cinematic SFX Artistry.",
  icons: {
    icon: "/images/logo.jpeg",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`scroll-smooth ${serif.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
