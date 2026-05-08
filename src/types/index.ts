export type EraId = 'early-ai' | 'machine-learning' | 'deep-learning' | 'transformer' | 'llm-agent' | 'industrial-ai';

export interface Era {
  id: EraId; name: string; nameEn: string; period: string;
  color: string; borderColor: string; bgColor: string; description: string;
}

export interface Paper { title: string; year: number; url: string; }
export interface Product { name: string; type: string; description?: string; url?: string; }

export interface CourseItem { courseId: string; title: string; filePath: string; relevance: 'high' | 'medium' | 'low'; }

export interface TechnologyNode {
  id: string; name: string; era: EraId; year: number;
  summary: string; description: string; coreIdea: string;
  solvedProblems: string[]; newProblems: string[];
  breakthrough: string; keyContributors?: string[];
  papers: Paper[]; products: Product[];
  relatedCourseItems: CourseItem[];
  industrialImpact: string[]; learningPath: string[];
  influence: number; tags: string[]; futureExtension: string;
}

export interface EvolutionEdge {
  id: string; source: string; target: string; label: string;
  relationType: 'inherits' | 'breakthrough' | 'replaces' | 'inspires';
  description: string;
}

export interface CourseKnowledgeNode {
  id: string; sourceRepo: string; filePath: string; title: string; topic: string;
  relatedTimelineNodes: string[];
  learningStatus: 'not_started' | 'in_progress' | 'completed' | 'reviewing';
  priority: 'high' | 'medium' | 'low'; notes: string;
  courseType: 'notebook' | 'code' | 'document' | 'slide' | 'other';
  futureExtension: string;
}

export interface StudyRecord {
  nodeId: string; status: 'not_started' | 'in_progress' | 'completed' | 'reviewing';
  lastStudied: string; notes: string; timeSpent: number; rating: 1 | 2 | 3 | 4 | 5;
}
