import Link from 'next/link';
import { pageMeta } from '../../../lib/seo';
import ServiceSections from '../../../components/services/service-sections';
import ServiceHero from '../../../components/services/service-hero';
import { DiscoveryBanner, FrequentlyAsked } from '../../../components/home/closing-sections';
import { cateringCaseStudy } from '../../../content/catering-case-study';
import '../../../styles/paid-social.css';
import '../../../styles/service-proof.css';

export const metadata = pageMeta({
  path: '/services/social-media-marketing/',
  title: 'Social Media Marketing Company in Chennai',
  description: 'Plan Facebook and Instagram advertising with MS Digital Media in Chennai. Explore campaign strategy, creative testing and how we measure customer responses.',
  image: '/studio-photo.webp',
  alt: 'A laptop and printed materials on a worktable',
});

const capabilities = [
  ['Campaign strategy', 'Agree on the audience, offer, budget and the action you want people to take.'],
  ['Facebook and Instagram ads', 'Reach new audiences or reconnect with people who have shown interest. Choose a campaign objective that fits your offer and your team’s ability to follow up.'],
  ['Creative and communication', 'Develop and test messages and visuals. Match each ad to a message, lead form or landing page.'],
  ['Performance and optimisation', 'Review results with your sales team to decide which messages, audiences or enquiry steps to improve.'],
];

const questions = [
  ['How do I choose a social media marketing agency in Chennai?', 'Ask how the team learns about your customers, plans creative and reports on outcomes. Look for real campaign evidence and agree on what useful results look like before you spend.'],
  ['What is included in your Instagram marketing services?', 'Our paid campaigns can include audience planning, ad copy and creative, setup, testing and reporting. We agree on the formats, tracking and enquiry destination before launch.'],
  ['How much does social media marketing cost in Chennai?', 'The cost depends on the campaign scope, creative and budget. The management fee and the ad spend paid to Meta are discussed separately.'],
  ['How does AI support social media advertising?', 'AI can help compare creative ideas and highlight patterns in campaign data. A person reviews the output, checks it against the brief and decides what changes to make.'],
  ['What is the difference between social media marketing and social media management?', 'This service focuses on paid Facebook and Instagram campaigns. Social media management covers regular content planning, approvals and publishing.'],
  ['Can Facebook and Instagram advertising work for my business?', 'The fit depends on your offer, audience and ability to follow up. A discovery call can help you choose an objective, such as awareness, enquiries or bookings.'],
  ['How soon can I expect results from social media advertising?', 'Timing depends on the objective, budget, creative and follow-up. We agree on an initial review point and use the data to decide what to adjust.'],
];

const campaigns = [
  {
    id: 'catering', category: 'Catering & hospitality', title: 'Customer Conversations', name: 'Catering enquiries campaign',
    image: '/services/meta-catering-proof.webp', width: 998, height: 88,
    summary: 'Meta recorded 89 messaging conversations on ₹4,361.26 in ad spend, at an average cost of ₹49.00 per conversation.',
    figures: [['89', 'Messaging conversations'], ['₹49.00', 'Cost per conversation'], ['48,296', 'Impressions']],
    href: `/case-study/${cateringCaseStudy.slug}/`
  },
  {
    id: 'property', category: 'Property & real estate', title: 'Lead Generation', name: 'Property enquiries campaign',
    image: '/services/meta-property-proof.webp', width: 1230, height: 97,
    summary: 'Meta recorded 112 form leads on ₹6,643.51 in ad spend, at an average cost of ₹59.32 per form lead.',
    figures: [['112', 'Form leads'], ['₹59.32', 'Cost per form lead'], ['77,878', 'Impressions']]
  },
  {
    id: 'orchestra', category: 'Orchestra & events', title: 'Audience Response', name: 'Live music enquiries campaign · 28 September 2026',
    image: '/services/meta-orchestra-proof.webp', width: 1161, height: 96,
    summary: 'Meta recorded 330 messaging conversations on ₹4,096.07 in ad spend, at an average cost of ₹12.41 per conversation.',
    figures: [['330', 'Messaging conversations'], ['₹12.41', 'Cost per conversation'], ['86,992', 'Impressions']]
  },
];

function Campaigns() {
  return (
    <section className="service-project service-proof paid-social-work" id="client-campaigns" aria-labelledby="client-campaigns-title">
      <div className="story-container">
        <header className="service-proof-header">
          <p className="service-section-label">Our work in action</p>
          <h2 id="client-campaigns-title">Real Campaigns. Measurable Results.</h2>
          <p>See how Facebook and Instagram advertising supported different campaign objectives.</p>
        </header>
        <div className="paid-social-campaigns">
          {campaigns.map(campaign => (
            <article className="service-proof-card paid-social-campaign" key={campaign.name}>
              <div className="paid-social-campaign-copy">
                <p className="service-section-label">{campaign.category}</p>
                <h3>{campaign.title}</h3>
                <p>{campaign.name}</p>
                {campaign.href && <Link className="story-context-link" href={campaign.href}>Read the catering case study <span aria-hidden="true">↗</span></Link>}
              </div>
              <div className="paid-social-campaign-evidence">
                <a className="service-proof-image" href={`#campaign-screenshot-${campaign.id}`} aria-label={`See the full campaign capture for ${campaign.name}`}>
                  <img src={campaign.image} alt={`Meta Ads Manager campaign row for ${campaign.name}`}
                    width={campaign.width} height={campaign.height} loading="lazy" decoding="async" />
                  <span>See full campaign capture <span aria-hidden="true">↓</span></span>
                </a>
                <dl className="paid-social-figures">
                  {campaign.figures.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
                </dl>
              </div>
            </article>
          ))}
        </div>
        <p className="service-proof-note">Source: Meta Ads Manager. Messaging conversations and form leads measure initial responses. Confirmed sales and bookings are tracked separately.</p>
      </div>
    </section>
  );
}

function CampaignScreenshots() {
  return (
    <section className="paid-social-screenshots" id="full-campaign-screenshots" aria-labelledby="campaign-screenshots-title">
      <div className="story-container">
        <header className="service-proof-header">
          <p className="service-section-label">Meta Ads Manager</p>
          <h2 className="mp-section-title" id="campaign-screenshots-title">Inside the Campaigns</h2>
          <p>See the full dashboard captures behind these results. Client names, campaign names and account identifiers are hidden for privacy. Each summary refers to the results shown in its campaign capture.</p>
        </header>
        <div className="paid-social-screenshot-list">
          {campaigns.map(campaign => {
            const image = `/services/meta-${campaign.id}-full.webp`;
            return (
              <figure className="service-proof-card paid-social-screenshot" id={`campaign-screenshot-${campaign.id}`} key={campaign.id}>
                <figcaption>
                  <h3>{campaign.name}</h3>
                  <p>{campaign.summary}</p>
                </figcaption>
                <a className="service-proof-image" href={image} aria-label={`Open full-size Meta Ads Manager screenshot for ${campaign.name}`}>
                  <img src={image} alt={`Full Meta Ads Manager dashboard showing the ${campaign.name} row. Client names, campaign names and account identifiers are hidden.`}
                    width="1600" height="852" loading="lazy" decoding="async" />
                </a>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export const dynamic = 'force-dynamic';
export default function Page() {
  return (
    <>
      <ServiceHero slug="social-media-marketing" actionHref="#client-campaigns" />
      <section className="wrap mp-body paid-social-services" id="service-details" aria-labelledby="service-scope">
        <p className="service-section-label">What we do</p>
        <h2 id="service-scope" className="mp-section-title">Built around your business. Focused on your goals.</h2>
        <p>As a social media marketing agency in Chennai, we bring audience research, creative and paid advertising together around your business goals.</p>
        <div className="mp-grid" data-stagger>
          {capabilities.map(([title, copy]) => <article className="mp-card" key={title} data-reveal="up"><h3>{title}</h3><p>{copy}</p></article>)}
        </div>
        <div className="paid-social-measurement">
          <h3>Campaign objectives</h3>
          <ul><li>Brand awareness</li><li>Lead generation</li><li>Customer acquisition</li><li>Sales and bookings</li></ul>
        </div>
      </section>
      <Campaigns />
      <CampaignScreenshots />
      <ServiceSections slug="social-media-marketing" approachOnly approachImage={{
        src: '/services/meta-ads-approach.webp',
        alt: 'People planning a Meta campaign with an example dashboard and printed reports',
        width: 1122,
        height: 1402,
      }} approachCaption="An example of how we review campaign results and cost per enquiry in Meta Ads Manager." />
      <section className="connected-services" aria-labelledby="paid-social-related">
        <div className="connected-services-inner">
          <p className="service-section-label">Connected digital marketing</p>
          <h2 id="paid-social-related">Build a stronger digital presence.</h2>
          <div>
            <Link href="/services/social-media-management/">Social Media Management <span aria-hidden="true">↗</span></Link>
            <Link href="/services/web-development/">Web Development <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>
      <FrequentlyAsked items={questions} service="social-media-marketing" heading="Your questions, answered." />
      <DiscoveryBanner service="social-media-marketing" />
    </>
  );
}
