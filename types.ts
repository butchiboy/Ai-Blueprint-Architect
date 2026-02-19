
export interface Resource {
  name: string;
  url: string;
  type: 'video' | 'article' | 'course' | 'book' | 'repo';
}

export interface LearningStage {
  id: string;
  title: string;
  description: string;
  topics: string[];
  projectIdea: string;
  resources: Resource[];
  estimatedWeeks: number;
}

export interface Blueprint {
  title: string;
  overview: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  focusArea: string;
  totalDuration: string;
  stages: LearningStage[];
}

export enum UserExpertise {
  BEGINNER = 'Beginner',
  INTERMEDIATE = 'Intermediate',
  ADVANCED = 'Advanced'
}

export enum FocusArea {
  GENERAL = 'General AI',
  LLM = 'Large Language Models',
  COMPUTER_VISION = 'Computer Vision',
  DATA_SCIENCE = 'Data Science & ML',
  ROBOTICS = 'Robotics',
  AI_ETHICS = 'AI Ethics & Policy'
}
