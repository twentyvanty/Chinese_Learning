import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "Chinese Learning · 学中文",
  description: "Learn HSK vocabulary with flashcards, quizzes and progress tracking.",
};

// The layout wraps every page: the header is written once and shown everywhere.
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-stone-50 text-stone-900">
        <header className="border-b border-stone-200 bg-white">
          <nav className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
            <Link href="/" className="text-lg font-semibold">
              🀄 学中文 <span className="text-stone-500">Chinese Learning</span>
            </Link>
            <div className="flex gap-6 text-sm font-medium">
              <Link href="/" className="hover:text-red-700">Home</Link>
              <Link href="/flashcards" className="hover:text-red-700">Flashcards</Link>
            </div>
          </nav>
        </header>

        <main className="mx-auto w-full max-w-4xl flex-1 px-6 py-10">{children}</main>
      </body>
    </html>
  );
}
