import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Orbitron } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["500", "700", "900"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://antrix.solution"),
  title: "Antrix | Robotics, UAV & Machine Vision | Antrix Measure",
  description:
    "Antrix builds robotics, unmanned systems and machine vision. Flagship: Antrix Measure, automated diamond measurement with ±0.01mm accuracy.",
  keywords: [
    "robotics",
    "machine vision",
    "mechatronics",
    "precision measurement",
    "computer vision systems",
    "industrial automation",
    "Antrix Measure",
  ],
  openGraph: {
    title: "Antrix | Robotics, UAV & Machine Vision",
    description:
      "Antrix builds robotics, unmanned systems and machine vision. Flagship: Antrix Measure, ±0.01mm diamond measurement.",
    images: ["/images/measure-product.png"],
    type: "website",
  },
  icons: {
    icon: "/images/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} ${orbitron.variable} antialiased bg-bg-primary text-text-primary font-sans`}
      >
        {children}
      </body>
    </html>
  );
}
