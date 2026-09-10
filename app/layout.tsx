import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Kimutai Koech | Machine Learning",
  description: "Personal portfolio documenting my journey toward becoming a Machine Learning Engineer.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className="font-sans antialiased"><Navbar />{children}<Footer /></body></html>;
}
