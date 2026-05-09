import Link from "next/link";
import { Clock, Newspaper, Search, FileText, Database, Shield } from "lucide-react";

const features = [
  {
    icon: Clock,
    title: "AI 历史时间轴",
    desc: "从 1950 年至今，系统展示人工智能发展的重要事件和里程碑。",
  },
  {
    icon: Newspaper,
    title: "每日 AI 资讯",
    desc: "每天更新 AI 领域的最新动态，涵盖新闻、论文、模型发布等。",
  },
  {
    icon: Search,
    title: "强大搜索",
    desc: "快速搜索事件、人物、公司、论文、模型和工具。",
  },
  {
    icon: FileText,
    title: "事件详情",
    desc: "每个事件包含详细介绍、背景、影响、相关实体和来源链接。",
  },
  {
    icon: Database,
    title: "结构化数据",
    desc: "所有内容结构化存储，支持多维度的分类和筛选。",
  },
  {
    icon: Shield,
    title: "可信来源",
    desc: "每个重要事件都保留原始来源链接，确保信息的可追溯性。",
  },
];

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold mb-6">关于 AI History Atlas</h1>

      <div className="prose dark:prose-invert max-w-none mb-12">
        <p className="text-lg">
          <strong>AI History Atlas</strong>（AI 发展史地图）是一个系统化展示人工智能发展历史、重要人物、论文、模型、工具、公司、开源项目、新闻事件和每日 AI 动态的知识平台。
        </p>

        <h2>为什么做这个平台？</h2>
        <p>
          人工智能的发展速度非常快，相关信息分散在论文网站、GitHub、X、Reddit、Hacker
          News、新闻媒体、官方博客、公司公告、论坛和个人博客中。目前用户想系统了解 AI
          的发展，会遇到几个问题：
        </p>
        <ul>
          <li>信息非常分散，很难看到完整脉络</li>
          <li>只有零散新闻，缺少历史时间线</li>
          <li>很多事件没有可靠来源链接</li>
          <li>初学者不知道某个技术、论文、模型、公司之间的关系</li>
          <li>每天 AI 信息很多，但缺少筛选和长期沉淀</li>
        </ul>
        <p>
          因此我们构建了这个平台，将 AI 历史事件和每日新动态统一整理，形成一个长期更新的 AI 知识库。
        </p>
      </div>

      {/* Features */}
      <h2 className="text-2xl font-bold mb-6">核心功能</h2>
      <div className="grid gap-6 sm:grid-cols-2 mb-12">
        {features.map((feature) => (
          <div
            key={feature.title}
            className="p-6 border border-border rounded-xl"
          >
            <feature.icon className="h-8 w-8 text-primary mb-3" />
            <h3 className="font-semibold mb-2">{feature.title}</h3>
            <p className="text-sm text-muted-foreground">{feature.desc}</p>
          </div>
        ))}
      </div>

      {/* Tech Stack */}
      <h2 className="text-2xl font-bold mb-6">技术栈</h2>
      <div className="flex flex-wrap gap-3 mb-12">
        {["Next.js", "React", "TypeScript", "Tailwind CSS", "shadcn/ui", "Prisma", "SQLite"].map(
          (tech) => (
            <span
              key={tech}
              className="px-3 py-1.5 bg-muted rounded-full text-sm font-medium"
            >
              {tech}
            </span>
          )
        )}
      </div>

      {/* Quick Links */}
      <h2 className="text-2xl font-bold mb-6">快速导航</h2>
      <div className="flex flex-wrap gap-3">
        <Link href="/timeline" className="px-4 py-2 bg-primary/10 text-primary rounded-lg text-sm font-medium hover:bg-primary/20 transition-colors">
          AI 时间轴
        </Link>
        <Link href="/daily" className="px-4 py-2 bg-primary/10 text-primary rounded-lg text-sm font-medium hover:bg-primary/20 transition-colors">
          每日资讯
        </Link>
        <Link href="/search" className="px-4 py-2 bg-primary/10 text-primary rounded-lg text-sm font-medium hover:bg-primary/20 transition-colors">
          搜索
        </Link>
      </div>
    </div>
  );
}
