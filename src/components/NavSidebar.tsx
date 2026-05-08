'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { projectInfo } from '@/lib/data';

const navItems = [
  { path: '/', label: 'Dashboard', icon: '⊞' },
  { path: '/timeline', label: '时间轴', icon: '≡' },
  { path: '/evolution', label: '技术图谱', icon: '◈' },
  { path: '/course-mapping', label: '课程映射', icon: '⊕' },
  { path: '/study-log', label: '学习记录', icon: '○' },
];

export default function NavSidebar() {
  const pathname = usePathname();
  return (
    <nav className="side-nav h-screen sticky top-0 overflow-y-auto">
      <div className="p-5 border-b border-[var(--border-color)]">
        <Link href="/" className="no-underline">
          <div className="text-[var(--accent-steel)] text-xs font-mono font-bold tracking-widest">{projectInfo.aets}</div>
          <div className="text-[var(--text-muted)] text-[10px] mt-1 leading-tight">AI Evolution Timeline</div>
        </Link>
      </div>
      <div className="flex-1 py-4">
        {navItems.map(item => {
          const isActive = pathname === item.path || (item.path !== '/' && pathname.startsWith(item.path));
          return (
            <Link key={item.path} href={item.path} className={`side-nav-link ${isActive ? 'active' : ''}`}>
              <span className="w-5 text-center text-sm">{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
      <div className="p-4 border-t border-[var(--border-color)]">
        <div className="text-[var(--text-muted)] text-[10px] leading-relaxed">
          <div className="mb-1">Course Repo</div>
          <a href={projectInfo.courseRepo} target="_blank" rel="noopener noreferrer"
             className="text-[var(--accent-steel)] hover:underline block truncate">
            artifical-intelligence-course
          </a>
        </div>
      </div>
    </nav>
  );
}
