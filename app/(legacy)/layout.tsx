import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { MeshGradient } from "@/components/mesh-gradient";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });

/** Pre-redesign routes (/explore, /apps/*) keep their Tailwind look. */
export default function LegacyLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`min-h-screen antialiased ${inter.variable} font-sans`}>
      <ThemeProvider defaultTheme="dark" storageKey="portfolio-theme">
        <MeshGradient />
        {children}
      </ThemeProvider>
    </div>
  );
}
