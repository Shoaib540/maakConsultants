import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MAK Consultants | Coming Soon",
  description:
    "Your gateway to global education & opportunities. Student visa consultancy for UK and USA.",
  keywords: [
    "student visa",
    "UK visa",
    "USA visa",
    "education consultancy",
    "MAK Consultants",
    "study abroad",
  ],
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
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
