const formats = [
  { id: 'brand', title: 'Brand Content', description: 'Visual storytelling and brand communication' },
  { id: 'reels', title: 'Reels & Video Content', description: 'Short videos that show the people, products and work behind a brand' },
  { id: 'informative', title: 'Informative Content', description: 'Posts and carousels that answer customer questions' },
];

// Add owner-approved client work under a matching format ID.
// Each entry needs { approved, client, image, alt, width, height, href }.
const portfolio = {};

const previewArtwork = {
  brand: { image: '/services/social-media-management.webp', alt: 'Camera and content calendar on a creative worktable', width: 1536, height: 1024 },
  reels: { image: '/campaign-planning.webp', alt: 'Hands arranging printed planning material', width: 640, height: 674 },
  informative: { image: '/services/social-campaign-team.webp', alt: 'People reviewing printed materials together', width: 1280, height: 853 },
};

export default function CreativeWork() {
  const approvedProjects = formats.flatMap(format => {
    const work = portfolio[format.id];
    return work?.approved && work.client && work.image && work.alt && work.width > 0 && work.height > 0 && work.href
      ? [{ ...format, ...work }]
      : [];
  });

  const preview = process.env.NODE_ENV === 'development' && !approvedProjects.length;
  const projects = preview
    ? formats.map(format => {
        const artwork = previewArtwork[format.id];
        return { ...format, ...artwork, client: 'Layout sample', href: artwork.image };
      })
    : approvedProjects;

  if (!projects.length) return null;

  return (
    <section className="creative-work" id="creative-work" aria-labelledby="creative-work-title">
      <div className="story-container">
        <header className="creative-work-intro">
          <div>
            <p className="service-section-label">Our work in action</p>
            <h2 id="creative-work-title">Content That Brings Brands to Life.</h2>
          </div>
          <div>
            <p>{preview
              ? 'Local layout preview using existing website imagery. Approved client work will appear here when available.'
              : 'Every brand has a different story to tell. Our content approach reflects the business, its audience and the conversations it wants to build.'}</p>
            <a className="service-method-link" href="#creative-work-gallery">Explore Our Creative Work <span aria-hidden="true">↗</span></a>
          </div>
        </header>
        <ul className="creative-work-gallery" id="creative-work-gallery" tabIndex={-1}>
          {projects.map(project => (
            <li key={project.id}>
              <a className="creative-work-project" data-format={project.id} href={project.href}>
                <div className="creative-work-art">
                  <img src={project.image} alt={project.alt} width={project.width} height={project.height} loading="lazy" decoding="async" />
                </div>
                <div className="creative-work-caption">
                  <p className="creative-work-client">{project.client}</p>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <span className="creative-work-arrow" aria-hidden="true">↗</span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
