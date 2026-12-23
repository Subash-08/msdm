import { insights } from '../content/insights.js';
import { caseStudies } from '../content/case-studies.js';

export const seedEntries = [
  ...insights.map(article => ({
    ...article, alt: ['A local business reception desk with a laptop and opening-hours notebook', 'Team reviewing campaign plans', 'Website content being reviewed on paper'][insights.indexOf(article)], kind: 'blog', slug: article.href.split('/')[2], status: 'published',
  })),
  ...caseStudies.map(study => ({
    ...study, kind: 'case-study', status: 'published', sample: study.sample ?? true,
  })),
];
