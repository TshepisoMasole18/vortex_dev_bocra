import type { Metadata } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans, Open_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { FAQChatbot } from "@/components/faq-chatbot";
import Link from "next/link";
import { Phone, Mail } from "lucide-react";

const ibmPlexSans = IBM_Plex_Sans({
  variable: "--font-ibm-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "BOCRA — Botswana Communications Regulatory Authority",
  description:
    "BOCRA regulates Botswana's communications sector across telecommunications, internet, broadcasting, postal services, and the .BW domain.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${ibmPlexSans.variable} ${openSans.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-screen flex-col bg-neutral-50 font-sans text-neutral-900 antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        {/* ── UTILITY BAR ─────────────────────────────────────── */}
        <div className="hidden border-b border-blue-950 bg-blue-950 text-xs text-blue-200 md:block">
          <div className="container mx-auto flex max-w-6xl items-center justify-between px-4 py-2 md:px-6">
            <p className="font-medium">
              Regulating for a connected Botswana since 2013
            </p>
            <div className="flex items-center gap-5">
              <a
                href="tel:+26739577552"
                className="flex items-center gap-1.5 transition hover:text-white"
                aria-label="Call BOCRA"
              >
                <Phone className="h-3 w-3" />
                +267 395 7755
              </a>
              <a
                href="mailto:info@bocra.org.bw"
                className="flex items-center gap-1.5 transition hover:text-white"
                aria-label="Email BOCRA"
              >
                <Mail className="h-3 w-3" />
                info@bocra.org.bw
              </a>
              <Link
                href="/consumer/complaints"
                className="rounded-full border border-blue-400 bg-blue-500/10 px-3 py-0.5 font-semibold text-blue-200 transition hover:bg-blue-500/20 hover:text-white"
              >
                Consumer Procedures
              </Link>
            </div>
          </div>
        </div>

        <Navbar />
        <main id="main-content" className="flex-1 pt-[4.5rem]">
          {children}
        </main>
        <Footer />
        <FAQChatbot />
      </body>
    </html>
  );
}
