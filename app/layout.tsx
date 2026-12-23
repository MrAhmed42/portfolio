import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { siteConfig } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${siteConfig.name} — ${siteConfig.role}`,
  description: siteConfig.bio,
  openGraph: {
    title: `${siteConfig.name} — ${siteConfig.role}`,
    description: siteConfig.headline,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white text-[#111111]">
        <Header />
        <main className="flex-1">{children}</main>
        <footer className="border-t border-[#E5E7EB] bg-white">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-8 text-xs text-[#6B7280] sm:px-6 lg:px-8">
            <p>
              &copy; {new Date().getFullYear()} {siteConfig.name}
            </p>
            <p className="font-mono">{siteConfig.location}</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
