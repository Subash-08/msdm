import Link from 'next/link';
import { DiscoveryBanner, FrequentlyAsked } from '../../../components/home/closing-sections';
import ServiceHero from '../../../components/services/service-hero';
import ServiceSections from '../../../components/services/service-sections';
import { pageMeta } from '../../../lib/seo';
import CreativeWork from './creative-work';
import '../../../styles/organic-social.css';

const slug = 'social-media-management';

export const metadata = pageMeta({
  path: '/services/social-media-management/',
  title: 'Social Media Management Services in Chennai',
  description: 'Build your brand presence with MS Digital Media’s social media management services in Chennai. Content strategy, posts, reels, publishing and performance reviews.',
  image: '/services/social-media-management.webp',
  alt: 'Camera, phone and content calendar on a creative worktable',
  imageWidth: 1536,
  imageHeight: 1024,
});

const capabilities = [
  ['Content Strategy & Planning', 'Build a calendar around the topics your customers care about. Each entry can show the format, publish date and material your team needs to share.'],
  ['Creative Content Production', 'Create posts, captions, carousels and reels in the formats agreed for your brand.'],
  ['Social Media Publishing', 'Review content with your team and schedule approved posts on the agreed channels.'],
  ['Engagement & Content Insights', 'Look at the posts people save, share or respond to, then use those patterns to plan future content.'],
];

const goals = ['Brand awareness', 'Content consistency', 'Audience engagement', 'Customer trust'];
const measurements = ['Organic reach', 'Audience engagement', 'Profile activity', 'Content performance'];

const questions = [
  ['What is included in your social media management services?', 'The agreed scope can include content strategy, a monthly calendar, creative production, captions, publishing and performance reviews.'],
  ['How much does social media management cost in Chennai?', 'Pricing depends on the channels, publishing frequency, formats and how much creative work is needed. We agree on the scope before quoting.'],
  ['Do I need to post on social media every day?', 'Choose a schedule your team can sustain and your audience can get value from. We review performance and adjust the frequency as we learn what works.'],
  ['Do you create Instagram Reels and social media posts?', 'Yes. Instagram management can include posts, carousels and reels. We agree on the formats, assets and any filming requirements before production.'],
  ['How do you use AI in social media content creation?', 'AI can support topic research, early ideas and performance analysis. Our team develops the content, checks the facts and tone, and shares it for your approval.'],
  ['Will I retain ownership of my social media accounts?', 'Yes. Your business retains ownership and grants the access needed for the agreed work through the platform’s permissions.'],
  ['What is the difference between social media management and social media marketing?', 'Social media management covers organic content planning, publishing and reviews. Our social media marketing service covers paid Facebook and Instagram campaigns.'],
];

const approachImage = {
  src: '/services/social-media-management-approach.webp',
  alt: 'Content planning desk with a post design, a reels recording setup and a content calendar',
  width: 1278,
  height: 1230,
};

const discoveryCopy = {
  label: 'Let’s build your brand presence',
  heading: 'Give Your Brand a Voice Worth Following.',
  description: 'Tell us what you want your brand to be known for. We’ll discuss which channels, formats and publishing rhythm fit your business.',
};

export default function Page() {
  return <>
    <ServiceHero slug={slug} />
    <section className="wrap mp-body organic-social-services" id="service-details" aria-labelledby="organic-social-services">
      <p className="service-section-label">What we manage</p>
      <h2 id="organic-social-services" className="mp-section-title">More Than Posting. Building Your Brand Presence.</h2>
      <p>As a social media management agency in Chennai, we bring content planning, creative production and publishing together so customers hear from your business regularly.</p>
      <div className="mp-grid" data-stagger>
        {capabilities.map(([title, description]) => <article className="mp-card" key={title} data-reveal="up">
          <h3>{title}</h3>
          <p>{description}</p>
        </article>)}
      </div>
      <ul className="organic-social-goals" aria-label="Content goals">
        {goals.map(goal => <li key={goal}>{goal}</li>)}
      </ul>
    </section>

    <CreativeWork />

    <ServiceSections
      slug={slug}
      approachOnly
      approachImage={approachImage}
      approachCaption="Planning posts, reels and stories around a shared content calendar."
      approachNote={<p>Technology supports our creativity. Your brand’s identity guides every piece of content.</p>}
      processNote={<div className="organic-social-measurement">
        <h3>What we measure</h3>
        <ul>{measurements.map(metric => <li key={metric}>{metric}</li>)}</ul>
      </div>}
    />

    <nav className="story-container organic-social-related" aria-label="Related services">
      <Link href="/services/social-media-marketing/">Social Media Marketing <span>Reach new customers through paid advertising</span></Link>
      <Link href="/services/personal-branding/">Personal Branding <span>Build a recognisable professional identity</span></Link>
    </nav>

    <FrequentlyAsked items={questions} service={slug} heading="Your Questions, Answered." />
    <DiscoveryBanner service={slug} copy={discoveryCopy} showPhone showBenefits={false} />
  </>;
}
