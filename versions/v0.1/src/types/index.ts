export type EraId =
  | 'early-ai' | 'machine-learning' | 'deep-learning'
  | 'transformer' | 'llm-agent' | 'industrial-ai';

export interface Era {
  id: EraId; name: string; nameEn: string; period: string;
  color: string; borderColor: string; bgColor: string; description: string;
}

export interface TechnologyNode {
  id: string; name: string; era: EraId; year: number;
  summary: string; description: string; coreIdea: string;
  solvedProblems: string[]; newProblems: string[]; breakthrough: string;
  keyContributors?: string[];
  papers: {title: string; year: number; url: string}[];
  products: {name: string; type: string; description?: string}[];
  relatedCourseItems: {courseId: string; title: string; filePath: string; relevance: string}[];
  industrialImpact: string[]; learningPath: string[];
  influence: number; tags: string[]; futureExtension: string;
}

export interface EvolutionEdge {
  id: string; source: string; target: string; label: string;
  relationType: string; description: string;
}

export interface CourseKnowledgeNode {
  id: string; sourceRepo: string; filePath: string; title: string; topic: string;
  relatedTimelineNodes: string[];
  learningStatus: string; priority: string; notes: string;
  courseType: string; futureExtension: string;
}
