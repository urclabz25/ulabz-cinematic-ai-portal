export const phases = [
  {
    id: 'phase-1',
    name: 'Phase 01',
    title: 'AI Foundations',
    progress: 72,
    topics: [
      { title: 'What is AI, ML, DL, GenAI?', duration: '18 min', completed: true },
      { title: 'Prompt Engineering Core Moves', duration: '24 min', completed: true },
      { title: 'LLM Behavior and Limits', duration: '21 min', completed: false },
      { title: 'Responsible AI and Safety Basics', duration: '14 min', completed: false }
    ]
  },
  {
    id: 'phase-2',
    name: 'Phase 02',
    title: 'AI Tools and Workflows',
    progress: 34,
    topics: [
      { title: 'ChatGPT, Claude, Gemini for work', duration: '26 min', completed: false },
      { title: 'Image and Video Generation Systems', duration: '22 min', completed: false },
      { title: 'Automation maps for creators and teams', duration: '19 min', completed: false }
    ]
  },
  {
    id: 'phase-3',
    name: 'Phase 03',
    title: 'Agent Systems',
    progress: 8,
    topics: [
      { title: 'How agent loops work', duration: '28 min', completed: false },
      { title: 'Memory, tools, retrieval and guardrails', duration: '31 min', completed: false },
      { title: 'Monetizable agent product patterns', duration: '25 min', completed: false }
    ]
  }
];

export const tutorials = [
  {
    title: 'Build your first AI agent map',
    category: 'Agent Design',
    level: 'Beginner',
    duration: '32 min',
    description: 'A visual walkthrough for turning one use-case into a task loop, tool plan, and output contract.'
  },
  {
    title: 'Create a cinematic AI content workflow',
    category: 'Automation',
    level: 'Intermediate',
    duration: '41 min',
    description: 'Plan research, script, image, video, QA, and publishing flow as one reusable system.'
  },
  {
    title: 'Prompt framework for founders and freelancers',
    category: 'Prompting',
    level: 'Beginner',
    duration: '24 min',
    description: 'Use a repeatable framework that improves consistency, outputs, and iteration speed.'
  },
  {
    title: 'Ship an AI copilot dashboard UI',
    category: 'Build',
    level: 'Advanced',
    duration: '54 min',
    description: 'Design a premium product front-end with motion, glass layers, conversion flow, and credibility sections.'
  }
];

export const tests = [
  { title: 'Foundations Checkpoint', score: '18 / 20', status: 'Passed' },
  { title: 'Prompt Engineering Challenge', score: 'Pending', status: 'Locked' },
  { title: 'Agent Design Readiness', score: 'Pending', status: 'Upcoming' }
];

export const ideas = [
  {
    title: 'AI Proposal Studio',
    difficulty: 'Medium',
    monetization: 'Subscription + services',
    summary: 'Generate client discovery docs, proposals, roadmaps, SOWs, and handover packs with a guided agent workflow.'
  },
  {
    title: 'AI Content Launch Engine',
    difficulty: 'Medium',
    monetization: 'Agency + templates',
    summary: 'Build reusable campaign systems for script generation, image prompts, video concepts, captioning, and analytics loops.'
  },
  {
    title: 'Personal Learning Copilot',
    difficulty: 'Advanced',
    monetization: 'Membership',
    summary: 'Adaptive study plans, lesson summaries, quiz generation, weak-area recovery, and milestone reporting.'
  }
];

export const stats = [
  { label: 'Guided lessons', value: '72+' },
  { label: 'Hands-on tutorials', value: '36+' },
  { label: 'Agent blueprints', value: '18+' },
  { label: 'Assessments', value: '24+' }
];
