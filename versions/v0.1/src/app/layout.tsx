import type { Metadata } from "next";
import "./globals.css";
import NavSidebar from "@/components/NavSidebar";

export const metadata: Metadata = {
  title: "AETS - AI Evolution Timeline System",
  description: "AI文明演化与工业智能知识系统",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN" className="h-full">
      <body className="min-h-full flex">
        <NavSidebar />
        <main className="flex-1 overflow-auto p-6 lg:p-8">{children}</main>
      </body>
    </html>
  );
}
