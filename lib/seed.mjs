import { insights } from '../content/insights.js';
import { caseStudies } from '../content/case-studies.js';

export const seedEntries = [
  ...insights.map(article => ({
    ...article, alt: ['Chennai business owner working at a laptop', 'Team reviewing campaign plans', 'Website content being reviewed on paper'][insights.indexOf(article)], kind: 'blog', slug: article.href.split('/')[2], status: 'published',
  })),
  ...caseStudies.map(study => ({
    ...study, kind: 'case-study', status: 'published', sample: study.sample ?? true,
  })),
];
