import type { Metadata } from "next";
import "./globals.css";
import { ProgressProvider } from "@/lib/hooks/useProgress";
import Header from "@/components/layout/Header";

export const metadata: Metadata = {
  title: "Hiragana Master - Learn Hiragana in 7-14 Days",
  description: "Interactive web app to help users memorize, write, and recognize Hiragana step-by-step with guided lessons, quizzes, and progress tracking.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <ProgressProvider>
          <Header />
          {children}
        </ProgressProvider>
      </body>
    </html>
  );
}
