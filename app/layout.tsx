import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AksharCareers - Your Career Journey Starts Here",
  description:
    "Connecting students and young professionals to internships, entry-level jobs, and real career growth in Africa.",
  metadataBase: new URL("https://aksharcareers.co.ke"),
  openGraph: {
    title: "AksharCareers - Your Career Journey Starts Here",
    description:
      "Connecting students and young professionals to internships, entry-level jobs, and real career growth in Africa.",
    url: "https://aksharcareers.co.ke",
    siteName: "AksharCareers",
    locale: "en_KE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AksharCareers - Your Career Journey Starts Here",
    description:
      "Connecting students and young professionals to internships, entry-level jobs, and real career growth in Africa.",
  },
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
