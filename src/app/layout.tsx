import "./globals.css";
import { ReactNode } from "react";
import { ClerkProvider } from "@clerk/nextjs";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";
import { Toaster } from "sonner";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

export const metadata = {
  title: "Smart Quiz",
  description: "Test your knowledge and climb the leaderboard 🚀",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={cn("font-sans", geist.variable)}>
      <body className="flex flex-col min-h-screen bg-linear-to-br from-indigo-100 via-white to-purple-100 text-foreground antialiased">
        <Toaster position="top-center" richColors />
        <ClerkProvider>

          {/* 🧭 Navbar */}
          <header className="w-full border-b bg-blue-300 backdrop-blur sticky top-0 z-50">
            <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
              <h1 className="text-lg font-semibold tracking-tight">🧠 Smart Quiz</h1>
              <div className="text-sm text-muted-foreground">Challenge yourself 🚀</div>
            </div>
          </header>

          {/* 📦 Main Content */}
          <main className="grow flex items-center justify-center px-4 py-8">
            <div className="w-full max-w-3xl">{children}</div>
          </main>

          {/* ⚡ Footer */}
          <footer className="w-full text-center text-sm text-muted-foreground py-4 border-t">
            Built with ❤️ by Shreya
          </footer>

        </ClerkProvider>

      </body>
    </html>
  );
}