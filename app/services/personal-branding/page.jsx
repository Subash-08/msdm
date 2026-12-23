import { existsSync } from 'node:fs';
import path from 'node:path';
import Link from 'next/link';
import { DiscoveryBanner, FrequentlyAsked } from '../../../components/home/closing-sections';
import ServiceHero from '../../../components/services/service-hero';
import ServiceSections from '../../../components/services/service-sections';
import MarketingIcon from '../../../components/ui/marketing-icon';
import { company } from '../../../content/company';
import { pageMeta } from '../../../lib/seo';
import '../../../styles/personal-branding.css';

const slug = 'personal-branding';

export const metadata = pageMeta({
  path: '/services/personal-branding/',
  title: 'Personal Branding Agency in Chennai',
  description: 'Build your professional identity with MS Digital Media in Chennai. Explore personal brand strategy, LinkedIn branding and Instagram content for founders and professionals.',
  image: '/services/personal-branding.webp',
  alt: 'Red photography studio with a camera, portrait stool and lighting',
  imageWidth: 1536,
  imageHeight: 1024,
});

const capabilities = [
  ['Personal Brand Strategy', 'Define what you want to be known for, who you want to reach and which parts of your experience set you apart.'],
  ['Profile & Identity Optimisation', 'Sharpen your professional headline, biography and profile message so people can quickly understand what you do.'],
  ['Thought Leadership & Content', 'Turn questions, decisions and lessons from your work into topics you can speak about with authority.'],
  ['Digital Presence & Visibility', 'Keep your introduction, message and examples of work consistent across the channels your audience uses.'],
];

const platforms = [
  ['social-media-management', 'Instagram Personal Branding', 'Use posts, reels or carousels to show your work, share practical lessons and tell the story behind your experience.'],
  ['social-media-management', 'YouTube Personal Branding', 'Share useful videos that explain your work, answer common questions and let people hear your point of view.'],
  ['personal-branding', 'LinkedIn Branding', 'Make your profile clear and share lessons that help peers and potential clients understand your expertise.'],
  ['web-development', 'Personal Website', 'Give people one place to understand your work, see relevant examples and contact you.'],
];

const goals = ['Professional authority', 'Audience trust', 'Brand recognition', 'Business opportunities'];
const review = ['Professional visibility', 'Audience engagement', 'Meaningful connections', 'Relevant business opportunities'];

const questions = [
  ['What should I look for when comparing personal branding companies?', 'Look for a partner who asks about your professional goals, can explain how they develop positioning and builds content around your work. Agree on how you’ll review drafts and recognise progress.'],
  ['Who can benefit from personal branding services?', 'Founders, business leaders, consultants and other professionals can use personal branding to make their expertise easier to understand and connect with the people they want to reach.'],
  ['What is included in your LinkedIn branding services?', 'The agreed scope can include positioning, an updated headline and About section, and recurring content topics. We develop the messaging and examples with your feedback.'],
  ['Can you help me build my personal brand on Instagram?', 'Yes. We can plan visual content and formats around your experience, your audience and the material you can share. We agree on any production needs before starting.'],
  ['How much does personal branding cost in Chennai?', 'Pricing depends on the profiles, content formats and ongoing support you need. We discuss your goals and agree on a scope before quoting.'],
  ['How do you use AI in personal branding?', 'AI can assist with research, topic exploration and draft structures. We use your real experience as the source and review the tone and details with you.'],
  ['Will I have control over my personal brand content?', 'Yes. We agree on your review and approval process, including the examples you’re comfortable sharing and the topics you want to keep private.'],
];

const brandingVideoPath = '/videos/personal-branding.mp4';

const discoveryCopy = {
  label: 'Let’s build your personal brand',
  heading: 'Let Your Reputation Reflect Your Expertise.',
  description: 'Tell us about your professional journey and what you want to be known for. We’ll discuss how to build your personal brand around that.',
};

export default function Page() {
  const hasBrandingVideo = existsSync(path.join(process.cwd(), 'public', brandingVideoPath));

  return <>
    <ServiceHero slug={slug} actionHref="#service-focus-title" />
    <section className="wrap mp-body personal-branding-services" id="service-details" aria-labelledby="personal-branding-services">
      <p className="service-section-label">What we do</p>
      <h2 id="personal-branding-services" className="mp-section-title">Your Expertise Deserves Recognition.</h2>
      <p>We help founders, business leaders and professionals communicate what they do, show the experience behind it and build a consistent professional presence.</p>
      <div className="mp-grid" data-stagger>
        {capabilities.map(([title, description]) => <article className="mp-card" key={title} data-reveal="up">
          <h3>{title}</h3>
          <p>{description}</p>
        </article>)}
      </div>
      <ul className="personal-branding-goals" aria-label="Personal branding goals">
        {goals.map(goal => <li key={goal}>{goal}</li>)}
      </ul>
    </section>

    <section className="service-project personal-branding-platforms" aria-labelledby="personal-branding-platforms">
      <div className="story-container">
        <p className="service-section-label">Personal branding platforms</p>
        <h2 id="personal-branding-platforms">Be Visible Where It Matters.</h2>
        <p>Choose the platforms where your audience looks for expertise and where you can keep showing up with something worth sharing.</p>
        <ul className="personal-branding-platform-list" data-stagger>
          {platforms.map(([icon, title, description]) => <li key={title} data-reveal="up">
            <MarketingIcon name={icon} className="personal-branding-platform-icon" />
            <div><h3>{title}</h3><p>{description}</p></div>
          </li>)}
        </ul>
      </div>
    </section>

    <ServiceSections
      slug={slug}
      approachOnly
      approachVisual={hasBrandingVideo ? (
        <figure className="personal-branding-reel">
          <video
            controls
            playsInline
            preload="metadata"
            poster="/videos/personal-branding-poster.webp"
            aria-label="Personal branding in action"
          >
            <source src={brandingVideoPath} type="video/mp4" />
          </video>
        </figure>
      ) : <></>}
      approachNote={<div className="personal-branding-founder">
        <p><strong>Malathy M Suresh</strong><br />Founder, MS Digital Media</p>
        <a className="service-method-link" href={company.instagram}>Explore Our Instagram <span aria-hidden="true">↗</span></a>
      </div>}
      processNote={<div className="personal-branding-review">
        <h3>What we focus on</h3>
        <ul>{review.map(item => <li key={item}>{item}</li>)}</ul>
      </div>}
    />

    <nav className="story-container personal-branding-related" aria-label="Related services">
      <Link href="/services/social-media-management/">Social Media Management <span>Maintain a consistent online presence</span></Link>
      <Link href="/services/web-development/">Web Development <span>Establish your professional website</span></Link>
    </nav>

    <FrequentlyAsked items={questions} service={slug} heading="Your Questions, Answered." />
    <DiscoveryBanner service={slug} copy={discoveryCopy} showPhone showBenefits={false} />
  </>;
}
