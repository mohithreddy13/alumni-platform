import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AlumniConnect - Digital Alumni Management Platform",
  description: "A centralized platform for alumni data management, networking, and engagement with AI-powered mentorship matching.",
  keywords: "alumni, networking, mentorship, events, jobs, education",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
