import Link from "next/link";

export default function Footer() {
  const footerLinks = [
    {
      title: "浏览",
      links: [
        { href: "/timeline", label: "AI 时间轴" },
        { href: "/daily", label: "每日资讯" },
        { href: "/search", label: "搜索" },
      ],
    },
    {
      title: "实体",
      links: [
        { href: "/entities/person", label: "人物" },
        { href: "/entities/company", label: "公司" },
        { href: "/entities/model", label: "模型" },
        { href: "/entities/paper", label: "论文" },
        { href: "/entities/tool", label: "工具" },
      ],
    },
    {
      title: "其他",
      links: [
        { href: "/about", label: "关于" },
        { href: "/admin", label: "后台管理" },
      ],
    },
  ];
  return (
    <footer className="border-t border-border bg-muted/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="text-lg font-bold">
              <span className="text-primary">AI</span> History Atlas
            </Link>
            <p className="mt-2 text-sm text-muted-foreground">
              系统化展示人工智能发展历史和每日 AI 动态的知识平台
            </p>
          </div>

          {/* Link groups */}
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h3 className="text-sm font-semibold mb-3">{group.title}</h3>
              <ul className="space-y-2">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>AI History Atlas &copy; {new Date().getFullYear()}</p>
        </div>
      </div>
    </footer>
  );
}
