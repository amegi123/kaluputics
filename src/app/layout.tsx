import type { Metadata } from "next";
import { Bebas_Neue, Space_Grotesk, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kaluputics.com"),
  title: "Kalu Putik | @kaluputics — Trash to Couture",
  description:
    "Ethiopian fashion designer transforming discarded materials into extraordinary high-fashion. 3.5M+ followers. Sustainability meets avant-garde couture.",
  openGraph: {
    title: "Kalu Putik | Trash to Couture",
    description: "From street waste to viral couture — @kaluputics",
    images: ["/img/69f87422c34a5-kalu-putik-042533494-16x9.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bebasNeue.variable} ${spaceGrotesk.variable} ${ibmPlexMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
