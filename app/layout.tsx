import type { Metadata } from "next";
import { Inter, Noto_Sans_Hebrew } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/layout/Navigation";
import { RTLProvider } from "@/components/layout/RTLProvider";
import { Toaster } from "sonner";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const noto = Noto_Sans_Hebrew({
  subsets: ["hebrew"],
  variable: "--font-noto",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "FalaAí — Learn Portuguese",
  description: "Premium Portuguese language learning with AI-powered pronunciation feedback",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={`${inter.variable} ${noto.variable}`}>
      <body className="min-h-screen bg-cream font-sans">
        <RTLProvider>
          <div className="flex min-h-screen">
            <Navigation />
            <main className="flex-1 overflow-auto md:ps-0 pb-16 md:pb-0">
              {children}
            </main>
          </div>
          <Toaster richColors position="top-right" />
        </RTLProvider>
      </body>
    </html>
  );
}
