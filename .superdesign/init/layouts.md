# Shared Layouts

## RootLayout

- Path: `src/app/layout.tsx`
- Purpose: Global HTML shell, metadata, viewport, fonts, and global CSS.

```tsx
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
  themeColor: "#05070a",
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
```

## Page shell

The header, navigation, main content sections, and footer are co-located in
`src/components/Portfolio.tsx`. The desktop header is transparent over the hero and
becomes a compact glass surface after scrolling. On mobile it changes into a menu button
and full-width navigation drawer. The page flow is: hero → featured project selector →
public-project constellation → career timeline → about → contact footer.
