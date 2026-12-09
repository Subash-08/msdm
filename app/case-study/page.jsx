import { pageMeta } from '../../lib/seo';
import { publishedEntries } from '../../lib/public-content';
import CaseCard from '../../components/case-study/case-card';
import FilterCollection from '../../components/behavior/filter-collection';
import { DiscoveryBanner } from '../../components/home/closing-sections';
import { BreadcrumbSchema } from '../../components/seo/structured-data';

export const metadata = pageMeta({ path: '/case-study/', title: 'Digital Marketing Case Studies', description: 'See campaign objectives, work and recorded outcomes from MS Digital Media. Explore a catering campaign measured in Meta Ads Manager and clearly marked sample briefs.' });

export const dynamic = 'force-dynamic';
export default async function Page() {
  const caseStudies = await publishedEntries('case-study');
  return (
    <>
      <BreadcrumbSchema items={[[ 'Case studies', '/case-study/' ]]} />
      <div className="story-container">
        <header className="work-intro" data-stagger>
          <p className="story-kicker">Our work</p><h1>Digital marketing<br />case studies.</h1>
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
