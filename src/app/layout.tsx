import type { Metadata, Viewport } from "next";
import { Archivo, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kavy Rattana — Staff Engineer & Toolmaker",
  description:
    "Kavy Rattana builds frontend platforms, AI agents, native applications, and creative automation tools.",
  metadataBase: new URL("https://kavyrattana.com"),
  openGraph: {
    title: "Kavy Rattana — Staff Engineer & Toolmaker",
    description:
      "Frontend platforms, AI agents, native applications, and creative automation tools.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#e9e9e3",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${archivo.variable} ${plexMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
