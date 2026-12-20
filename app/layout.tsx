import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Okiro — Your training. Your progress. One hub.",
  description: "A smarter place to plan workouts, track progress and build a stronger you.",
  applicationName: "Okiro",
  appleWebApp: { capable: true, statusBarStyle: "default", title: "Okiro" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}