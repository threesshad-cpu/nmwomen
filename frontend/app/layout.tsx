import type { Metadata } from "next";
import "./globals.css";
import { SosProvider } from "@/app/context/SosContext";

export const metadata: Metadata = {
  title: "TN Safe City Control Room · Sentinel-Skin",
  description:
    "Tamil Nadu Police real-time bio-kinetic wearable patch monitoring platform — Nimirndhu Nil 2026.",
  keywords: "Sentinel-Skin, TN Police, Safe City, Nimirndhu Nil, biometric wearable",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <SosProvider>{children}</SosProvider>
      </body>
    </html>
  );
}
