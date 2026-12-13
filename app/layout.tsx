import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AV FIT — Your training. Your progress. One hub.",
  description: "A smarter place to plan workouts, track progress and build a stronger you.",
  applicationName: "AV FIT",
  appleWebApp: { capable: true, statusBarStyle: "default", title: "AV FIT" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}