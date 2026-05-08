'use client';

import { useParams, useRouter } from 'next/navigation';
import { getNodeById, getEraById, eraColorMap, getEdgesByNode, getNodeById as getN, getCoursesByNode } from '@/lib/data';
import Link from 'next/link';

export default function NodeDetailPage() {
  const params = useParams();
  const router = useRouter();
  const nodeId = params.id as string;
  const node = getNodeById(nodeId);

  if (!node) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <div className="text-6xl font-mono text-[var(--text-muted)] mb-4">404</div>
        <div className="text-[var(--text-secondary)] mb-6">未找到技术节点：{nodeId}</div>
        <button onClick={() => router.push('/')} className="btn-industrial">返回 Dashboard</button>
      </div>
    );
  }

  const era = getEraById(node.era);
  const colors = eraColorMap[node.era];
  const { outgoing, incoming } = getEdgesByNode(node.id);
  const relatedCourses = getCoursesByNode(node.id);

  return (
    <div className="max-w-4xl">
      <div className="flex items-center gap-3 mb-6 text-xs text-[var(--text-muted)]">
        <button onClick={() => router.back()} className="hover:text-[var(--accent-steel)] transition-colors">← 返回</button>
        <span>/</span>
        <Link href="/" className="hover:text-[var(--accent-steel)] no-underline text-[var(--text-muted)]">Dashboard</Link>
        <span>/</span>
        <Link href="/timeline" className="hover:text-[var(--accent-steel)] no-underline text-[var(--text-muted)]">时间轴</Link>
        <span>/</span>
        <span className="text-[var(--text-secondary)]">{node.name}</span>
      </div>

      <div className="industrial-panel p-6 mb-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="era-badge" style={{ backgroundColor: colors.bg, color: colors.text, border: `1px solid ${colors.border}40` }}>
                {era?.name}
              </span>
              <span className="text-xs font-mono text-[var(--text-muted)]">{node.year}</span>
            </div>
            <h1 className="text-2xl font-bold text-[var(--text-primary)]">{node.name}</h1>
            <p className="text-sm text-[var(--text-secondary)] mt-2 max-w-2xl leading-relaxed">{node.summary}</p>
          </div>
          <div className="flex flex-col items-center gap-1">
            <div className="w-14 h-14 rounded-full flex items-center justify-center text-lg font-bold font-mono node-breathe"
                 style={{ backgroundColor: colors.bg, border: `2px solid ${colors.badge}`, color: colors.text }}>
              {node.influence}
            </div>
            <span className="text-[10px] text-[var(--text-muted)]">影响力</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="industrial-panel p-5">
          <h2 className="text-sm font-semibold text-[var(--text-primary)] mb-3">技术简介</h2>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{node.description}</p>
        </div>
        <div className="industrial-panel p-5">
          <h2 className="text-sm font-semibold text-[var(--text-primary)] mb-3">核心思想</h2>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{node.coreIdea}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="industrial-panel p-5">
          <h2 className="text-sm font-semibold text-[#85A98F] mb-3 flex items-center gap-2">
            <span className="text-base">▸</span> 解决了什么旧问题
          </h2>
          <ul className="space-y-2">
            {node.solvedProblems.map((p, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-[var(--text-secondary)]">
                <span className="text-[#85A98F] mt-0.5">✓</span>
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="industrial-panel p-5">
          <h2 className="text-sm font-semibold text-[#C97070] mb-3 flex items-center gap-2">
            <span className="text-base">▸</span> 遗留了什么新问题
          </h2>
          <ul className="space-y-2">
            {node.newProblems.map((p, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-[var(--text-secondary)]">
                <span className="text-[#C97070] mt-0.5">!</span>
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="industrial-panel p-5 mb-6">
        <h2 className="text-sm font-semibold text-[var(--accent-steel)] mb-3">突破性贡献</h2>
        <p className="text-sm text-[var(--text-secondary)]">{node.breakthrough}</p>
        {node.keyContributors && node.keyContributors.length > 0 && (
          <div className="mt-3 pt-3 border-t border-[var(--border-color)]">
            <span className="text-xs text-[var(--text-muted)]">关键贡献者：</span>
            <span className="text-sm text-[var(--text-secondary)]">{node.keyContributors.join('、')}</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="industrial-panel p-5">
          <h2 className="text-sm font-semibold text-[var(--text-primary)] mb-3">📄 代表论文 / 产品</h2>
          {node.papers.length > 0 && (
            <div className="mb-3">
              <div className="text-xs text-[var(--text-muted)] mb-2">论文</div>
              {node.papers.map((p, i) => (
                <div key={i} className="text-sm text-[var(--text-secondary)] mb-1">
                  {p.title} ({p.year})
                </div>
              ))}
            </div>
          )}
          {node.products.length > 0 && (
            <div>
              <div className="text-xs text-[var(--text-muted)] mb-2">产品 / 项目</div>
              {node.products.map((p, i) => (
                <div key={i} className="text-sm text-[var(--text-secondary)] mb-1">{p.name} <span className="text-[10px] text-[var(--text-muted)]">({p.type})</span></div>
              ))}
            </div>
          )}
          {node.papers.length === 0 && node.products.length === 0 && (
            <div className="text-sm text-[var(--text-muted)]">暂无数据</div>
          )}
        </div>
        <div className="industrial-panel p-5">
          <h2 className="text-sm font-semibold text-[var(--text-primary)] mb-3">📚 推荐学习路径</h2>
          <ol className="list-decimal list-inside space-y-1.5">
            {node.learningPath.map((p, i) => (
              <li key={i} className="text-sm text-[var(--text-secondary)]">{p}</li>
            ))}
          </ol>
        </div>
      </div>

      {relatedCourses.length > 0 && (
        <div className="industrial-panel p-5 mb-6">
          <h2 className="text-sm font-semibold text-[#85A98F] mb-3">🎓 相关课程内容</h2>
          <div className="space-y-2">
            {relatedCourses.map(c => (
              <div key={c.id} className="flex items-start gap-3 text-sm border-b border-[var(--border-color)] pb-2 last:border-0">
                <span className="text-xs font-mono text-[var(--text-muted)] shrink-0 mt-0.5">
                  {c.courseType === 'notebook' ? 'NB' : c.courseType === 'slide' ? 'SL' : 'CD'}
                </span>
                <div>
                  <div className="text-[var(--text-primary)]">{c.title}</div>
                  <div className="text-[var(--text-secondary)] text-xs">{c.topic}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {node.industrialImpact.length > 0 && (
        <div className="industrial-panel p-5 mb-6">
          <h2 className="text-sm font-semibold text-[#D48A5E] mb-3">🏭 工业应用关联</h2>
          <ul className="space-y-1.5">
            {node.industrialImpact.map((imp, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-[var(--text-secondary)]">
                <span className="text-[#D48A5E]">◆</span>
                <span>{imp}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {(incoming.length > 0 || outgoing.length > 0) && (
        <div className="industrial-panel p-5 mb-6">
          <h2 className="text-sm font-semibold text-[var(--text-primary)] mb-3">🔗 技术演化关系</h2>
          {incoming.length > 0 && (
            <div className="mb-3">
              <div className="text-xs text-[var(--text-muted)] mb-2">承接自</div>
              <div className="flex flex-wrap gap-2">
                {incoming.map(e => {
                  const sourceNode = getN(e.source);
                  if (!sourceNode) return null;
                  const sc = eraColorMap[sourceNode.era];
                  return (
                    <Link key={e.id} href={`/node/${sourceNode.id}`}
                          className="text-xs px-2 py-1 rounded no-underline flex items-center gap-1.5"
                          style={{ backgroundColor: sc.bg, border: `1px solid ${sc.border}40`, color: sc.text }}>
                      <span>{sourceNode.name}</span>
                      <span className="text-[10px] text-[var(--text-muted)]">—{e.label}→</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
          {outgoing.length > 0 && (
            <div>
              <div className="text-xs text-[var(--text-muted)] mb-2">发展至</div>
              <div className="flex flex-wrap gap-2">
                {outgoing.map(e => {
                  const targetNode = getN(e.target);
                  if (!targetNode) return null;
                  const tc = eraColorMap[targetNode.era];
                  return (
                    <Link key={e.id} href={`/node/${targetNode.id}`}
                          className="text-xs px-2 py-1 rounded no-underline flex items-center gap-1.5"
                          style={{ backgroundColor: tc.bg, border: `1px solid ${tc.border}40`, color: tc.text }}>
                      <span className="text-[10px] text-[var(--text-muted)]">→{e.label}→</span>
                      <span>{targetNode.name}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      <div className="flex flex-wrap gap-2 mb-8">
        {node.tags.map(tag => (
          <span key={tag} className="text-[10px] px-2 py-0.5 rounded"
                style={{ backgroundColor: 'rgba(99,109,131,0.15)', color: 'var(--text-muted)' }}>
            #{tag}
          </span>
        ))}
      </div>
    </div>
  );
}
