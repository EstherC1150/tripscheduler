import type { Metadata, Viewport } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "PawTrip 🐾 | 귀여운 여행 플래너",
  description: "여행 스케줄, 위시리스트, 체크리스트를 친구와 함께 공유해요",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "PawTrip",
  },
  formatDetection: {
    telephone: false,
  },
  openGraph: {
    title: "PawTrip 🐾 | 귀여운 여행 플래너",
    description: "여행 스케줄, 위시리스트, 체크리스트를 친구와 함께 공유해요",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#FFB347",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={`${nunito.variable} h-full`}>
      <head>
        {/* PWA / iOS */}
        <link rel="apple-touch-icon" href="/icon-192.png" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="mobile-web-app-capable" content="yes" />
      </head>
      <body className="h-full bg-[oklch(0.94_0.02_80)]">
        <div id="app-root">
          {children}
        </div>
        <Toaster richColors position="top-center" />
      </body>
    </html>
  );
}
