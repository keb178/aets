import { TechnologyNode, Era, EvolutionEdge, CourseKnowledgeNode } from '@/types';
import nodesData from '../../data/technology-nodes.json';
import erasData from '../../data/eras.json';
import edgesData from '../../data/evolution-edges.json';
import coursesData from '../../data/course-mapping.json';

export function getAllNodes(): TechnologyNode[] { return nodesData as TechnologyNode[]; }
export function getNodeById(id: string): TechnologyNode | undefined {
  return (nodesData as TechnologyNode[]).find(n => n.id === id);
}
export function getNodesByEra(eraId: string): TechnologyNode[] {
  return (nodesData as TechnologyNode[]).filter(n => n.era === eraId);
}
export function getAllEras(): Era[] { return erasData as Era[]; }
export function getEraById(id: string): Era | undefined {
  return (erasData as Era[]).find(e => e.id === id);
}
export function getAllEdges(): EvolutionEdge[] { return edgesData as EvolutionEdge[]; }
export function getEdgesByNode(nodeId: string): { outgoing: EvolutionEdge[]; incoming: EvolutionEdge[] } {
  const all = edgesData as EvolutionEdge[];
  return { outgoing: all.filter(e => e.source === nodeId), incoming: all.filter(e => e.target === nodeId) };
}
export function getAllCourses(): CourseKnowledgeNode[] { return coursesData as CourseKnowledgeNode[]; }
export function getCoursesByNode(nodeId: string): CourseKnowledgeNode[] {
  return (coursesData as CourseKnowledgeNode[]).filter(c => c.relatedTimelineNodes.includes(nodeId));
}

export const eraColorMap: Record<string, { bg: string; border: string; text: string; badge: string }> = {
  'early-ai':       { bg: 'rgba(107,143,173,0.12)', border: '#8DB5D0', text: '#8DB5D0', badge: '#6B8FAD' },
  'machine-learning':{ bg: 'rgba(133,169,143,0.12)', border: '#A8C9B2', text: '#A8C9B2', badge: '#85A98F' },
  'deep-learning':  { bg: 'rgba(196,144,74,0.12)', border: '#E0B06A', text: '#E0B06A', badge: '#C4904A' },
  'transformer':    { bg: 'rgba(155,126,201,0.12)', border: '#BDA3E3', text: '#BDA3E3', badge: '#9B7EC9' },
  'llm-agent':      { bg: 'rgba(201,112,112,0.12)', border: '#E59393', text: '#E59393', badge: '#C97070' },
  'industrial-ai':  { bg: 'rgba(212,138,94,0.12)', border: '#EFAC80', text: '#EFAC80', badge: '#D48A5E' },
};

export function getInfluenceSize(influence: number): number { return 40 + influence * 8; }

export const projectInfo = {
  name: 'AI Evolution Timeline System',
  nameCn: 'AI 文明演化与工业智能知识系统',
  aets: 'AETS',
  courseRepo: 'https://github.com/nucleusbiao/artifical-intelligence-course',
};
