import { pageMeta } from '../../lib/seo';
import { publishedEntries } from '../../lib/public-content';
import CaseCard from '../../components/case-study/case-card';
import FilterCollection from '../../components/behavior/filter-collection';
import { DiscoveryBanner } from '../../components/home/closing-sections';

export const metadata = pageMeta({"path": "/case-study/", "title": "Digital Marketing Case Studies", "description": "Review project approaches to local search, advertising and business websites. Illustrative examples are identified as samples."});

export const dynamic = 'force-dynamic';
export default async function Page() {
  const caseStudies = await publishedEntries('case-study');
  return (
    <>
      <div className="story-container">
        <header className="work-intro" data-stagger>
          <p className="story-kicker">Case studies</p><h1>From a business<br />question to a plan.</h1>
          <div className="work-intro-bottom"><p>Explore campaign figures and approaches to local visibility, paid advertising and websites.</p><p className="sample-note">Fictional examples are marked as samples.</p></div>
        </header>
        {caseStudies.length > 0 && <div className="case-featured" data-reveal="image"><CaseCard study={caseStudies[0]} featured /></div>}
        <section className="work-archive" aria-label="Browse case studies">
          <FilterCollection label="Filter case studies" items={caseStudies.map(study => ({id: study.slug, category: study.category, content: <CaseCard study={study} />}))} />
        </section>
      </div>
      <DiscoveryBanner />
    </>
  );
}
