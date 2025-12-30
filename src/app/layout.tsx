import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Jay Tech - Professional Tech Solutions",
  description: "Web Development, Data Analysis, AI Modeling, Training, and Cybersecurity Services",
  keywords: "web development, data analysis, AI, cybersecurity, training",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gradient-to-br from-slate-50 to-slate-100`}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
