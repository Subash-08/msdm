
import Link from 'next/link';
export default function CaseCard({ study, featured = false }) {
  return (
    <Link className={(featured ? 'case-card case-card-featured' : 'case-card') + (study.evidenceImage ? ' case-card-evidence' : '')} href={`/case-study/${study.slug}/`}>
      <div className="case-card-image"><img src={study.image} alt={study.alt} width={study.imageWidth || 640} height={study.imageHeight || 480} loading={featured ? 'eager' : 'lazy'} /><span className="case-open" aria-hidden="true">↗</span>{study.sample && <span className="sample-label">Sample case study</span>}</div>
      <div className="case-card-caption"><div><p>{study.name} <span>{study.category}</span></p><h2>{study.title}</h2></div><span className="case-card-arrow" aria-hidden="true">↗</span></div>
    </Link>
  );
}
