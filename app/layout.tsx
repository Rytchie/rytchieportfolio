import type { Metadata } from "next";
import type { ReactNode } from "react";
import { siteUrl } from "../lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: "Richard Gichuki Macharia — DevOps, AI Evaluation & Linux",
  description:
    "Richard Gichuki Macharia is a Nakuru-based Computer Science student, Ubuntu-certified Linux enthusiast, AI evaluator, and digital literacy educator.",
  applicationName: "Richard Gichuki Macharia",
  authors: [{ name: "Richard Gichuki Macharia", url: siteUrl }],
  creator: "Richard Gichuki Macharia",
  openGraph: {
    type: "website",
    locale: "en_KE",
    url: siteUrl,
    siteName: "Richard Gichuki Macharia",
    title: "Richard Gichuki Macharia — DevOps, AI Evaluation & Linux",
    description:
      "Portfolio of Richard Gichuki Macharia, a Nakuru-based Computer Science student working across DevOps, Linux, AI evaluation, and digital literacy.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Richard Gichuki Macharia — DevOps, AI Evaluation & Linux",
    description:
      "Portfolio of Richard Gichuki Macharia, a Nakuru-based Computer Science student working across DevOps, Linux, AI evaluation, and digital literacy.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <script src="/site-interactions.js" defer />
      </head>
      <body>{children}</body>
    </html>
  );
}
