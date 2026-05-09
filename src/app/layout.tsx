import type { Metadata } from "next";
import "./globals.css";
import RootLayoutClient from "@/components/layout/root-layout-client";

export const metadata: Metadata = {
  title: {
    default: "AI History Atlas - AI 发展史地图",
    template: "%s | AI History Atlas",
  },
  description:
    "一个系统化展示人工智能发展历史、重要人物、论文、模型、工具、公司和每日 AI 动态的网站。",
  keywords: [
    "AI",
    "人工智能",
    "历史",
    "时间轴",
    "机器学习",
    "深度学习",
    "大语言模型",
    "GPT",
    "Transformer",
  ],
  openGraph: {
    title: "AI History Atlas - AI 发展史地图",
    description:
      "系统化展示人工智能发展历史和每日 AI 资讯的知识平台",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      suppressHydrationWarning
    >
      <body className="min-h-screen flex flex-col antialiased font-sans">
        <RootLayoutClient>{children}</RootLayoutClient>
      </body>
    </html>
  );
}
