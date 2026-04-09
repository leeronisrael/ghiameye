import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SkipNav } from "@/components/layout/skip-nav";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { PhoneBanner } from "@/components/layout/phone-banner";
import { PhysicianSchema } from "@/components/schema/physician-schema";
import { LocalBusinessSchema } from "@/components/schema/local-business-schema";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.ghiameye.com"),
  title: {
    default: "Dr. Benjamin Ghiam — Neuro-Ophthalmologist in Encino, CA",
    template: "%s | Dr. Benjamin Ghiam, Neuro-Ophthalmologist",
  },
  description:
    "Board-certified ophthalmologist and fellowship-trained neuro-ophthalmologist specializing in strabismus surgery, optic nerve disorders, and double vision. Encino, CA. Cedars-Sinai Medical Center.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Dr. Benjamin Ghiam — Neuro-Ophthalmology",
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
      <body className="flex min-h-full flex-col">
        <SkipNav />
        <Header />
        <main id="main-content" tabIndex={-1} className="flex-1">
          {children}
        </main>
        <Footer />
        <PhoneBanner />
        <PhysicianSchema />
        <LocalBusinessSchema />
      </body>
    </html>
  );
}
