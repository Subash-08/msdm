import Link from 'next/link';
import { DiscoveryBanner, FrequentlyAsked } from '../../../components/home/closing-sections';
import ServiceHero from '../../../components/services/service-hero';
import ServiceSections from '../../../components/services/service-sections';
import MarketingIcon from '../../../components/ui/marketing-icon';
import { pageMeta } from '../../../lib/seo';
import '../../../styles/chatgpt-ads.css';

const slug = 'chatgpt-ads';
const enquiry = 'ai-advertising';
const availability = 'https://help.openai.com/en/articles/20001245-ads-manager-availability-by-country';
const advertiserGuide = 'https://help.openai.com/en/articles/20001220-chatgpt-ads-faq-for-advertisers';
const answerIndependence = 'https://help.openai.com/en/articles/20001047-ads-and-privacy-controls-in-chatgpt';

export const metadata = pageMeta({
  path: '/services/chatgpt-ads/',
  title: 'ChatGPT Ads & AI Advertising Readiness',
  description: 'Explore ChatGPT Ads and prepare your business for AI advertising with clear brand messaging, relevant landing pages and reliable measurement.',
  image: '/services/chatgpt-ads.webp',
  alt: 'Illustration of conversational advertising and campaign planning',
  imageWidth: 1536,
  imageHeight: 1024,
});

const capabilities = [
  ['Brand & Audience Readiness', 'Understand who you want to reach and make it easy for them to see why your offer matters.'],
  ['Advertising Creative Readiness', 'Prepare clear ad messages and visuals around the questions customers ask before they buy.'],
  ['Website & Landing Page Readiness', 'Review how well your site explains the offer, answers questions and helps visitors take the next step.'],
  ['Tracking & Analytics Readiness', 'Decide which actions to measure, such as completed enquiries or purchases, and check how your website records them.'],
];

const businessHub = 'https://help.openai.com/en/articles/20001635-setting-up-your-business-on-chatgpt';

const channels = [
  ['chatgpt-ads', 'ChatGPT Ads', 'When people ask and compare', 'Reach eligible ChatGPT users with sponsored placements while they explore products or services. Ads are labelled and kept separate from answers.'],
  ['google-ads', 'Google Search Ads', 'When people search', 'Reach people searching Google for the products or services you offer.'],
  ['social-media-marketing', 'Meta Ads', 'When people browse', 'Introduce your offer to people browsing Facebook and Instagram.'],

];

const questions = [
  ['What are ChatGPT Ads?', 'ChatGPT Ads are sponsored placements shown to eligible users in ChatGPT. OpenAI provides Ads Manager Beta for campaign setup, delivery and reporting.'],
  ['Is ChatGPT Ads Manager available in India?', 'OpenAI lists India for self-service access when the legal entity advertising and being billed is based in India. Check OpenAI’s availability guidance before setting up an account.'],
  ['How do ChatGPT Ads differ from Google Search Ads?', 'ChatGPT Ads appear within eligible ChatGPT experiences. Google Search Ads appear in search results. Choose a channel based on where customers research your offer and how you plan to measure results.'],
  ['What is the difference between ChatGPT Ads and GEO?', 'ChatGPT Ads are paid placements. Generative engine optimisation, or GEO, focuses on making your public content useful and accessible to AI search systems.'],
  ['Can businesses pay to influence ChatGPT recommendations?', 'No. OpenAI runs ads separately from ChatGPT’s answers. Ads are labelled, and advertisers cannot shape, rank or change the answers.'],
  ['How can my business prepare for AI advertising?', 'Start with a clear offer, useful website content, a relevant landing page and tracking for customer actions you care about.'],
  ['What is ChatGPT Business Hub?', 'Business Hub lets eligible businesses claim and verify their profile, update business and product information, and review available insights. Some businesses can also publish an agent that answers customer questions. Profile approval does not guarantee recommendations or ad delivery.'],
  ['Does MSDM currently manage ChatGPT Ads campaigns?', 'Our current service covers AI advertising readiness. We help you assess the opportunity and identify what to prepare before considering a campaign.'],
];

export default function Page() {
  return <>
    <ServiceHero slug={slug} primaryHref={`/contact/?service=${enquiry}#enquiry`} primaryLabel="Explore AI Advertising" />
    <section className="wrap mp-body chatgpt-ads-channels" id="service-details" aria-labelledby="chatgpt-ads-channels">
      <p className="service-section-label">Understanding ChatGPT Ads</p>
      <h2 className="mp-section-title" id="chatgpt-ads-channels">Reach People While They Explore Their Options.</h2>
      <div className="mp-grid" data-stagger>
        {channels.map(([icon, title, label, description]) => <article className="mp-card" key={icon} data-reveal="up">
          <MarketingIcon name={icon} className="chatgpt-ads-channel-icon" />
          <h3>{title}</h3><p><strong>{label}</strong><br />{description}</p>
        </article>)}
      </div>
    </section>
    <section className="service-project chatgpt-ads-services" aria-labelledby="chatgpt-ads-services">
      <div className="story-container">
        <p className="service-section-label">AI advertising readiness</p>
        <h2 id="chatgpt-ads-services">What Should You Prepare Before Spending on Ads?</h2>
        <div className="mp-grid" data-stagger>
          {capabilities.map(([title, description]) => <article className="mp-card" key={title} data-reveal="up">
            <h3>{title}</h3><p>{description}</p>
          </article>)}
        </div>
        <aside className="chatgpt-ads-availability" aria-labelledby="chatgpt-ads-india">
          <h3 id="chatgpt-ads-india">Availability in India</h3>
          <p>OpenAI currently lists self-service Ads Manager access for eligible India-based billing entities. Account eligibility, ad review and the features available to your business still need checking before launch.</p>
          <a className="service-method-link" href={availability}>Check country availability <span aria-hidden="true">↗</span></a>
          <a className="service-method-link" href={advertiserGuide}>Read OpenAI’s advertiser FAQ <span aria-hidden="true">↗</span></a>
          <a className="service-method-link" href={answerIndependence}>How OpenAI separates ads and answers <span aria-hidden="true">↗</span></a>
        </aside>
      </div>
    </section>
    <section className="service-project chatgpt-manager-example" aria-labelledby="chatgpt-manager-title">
      <div className="story-container">
        <p className="service-section-label">Inside Ads Manager</p>
        <h2 id="chatgpt-manager-title">A Look at ChatGPT Ads Manager.</h2>
        <p>Ads Manager brings campaign setup and reporting together. This screenshot shows a campaign overview and the available navigation.</p>
        <figure className="chatgpt-manager-capture">
          <a href="/services/chatgpt-ads-manager-capture.webp" aria-label="Open the full-size ChatGPT Ads Manager screenshot">
            <img src="/services/chatgpt-ads-manager-capture.webp" width="1600" height="769" alt="ChatGPT Ads Manager campaign overview showing campaign status, impressions, reach and clicks" loading="lazy" decoding="async" />
          </a>
          <figcaption>Ads Manager screenshot supplied by MS Digital Media. The account identifier is obscured.</figcaption>
        </figure>
      </div>
    </section>
    <section className="service-project" aria-labelledby="chatgpt-business-hub">
      <div className="story-container">
        <p className="service-section-label">ChatGPT Business Hub</p>
        <h2 id="chatgpt-business-hub">Keep Your Business Information Ready for Customer Questions.</h2>
        <p>Business Hub lets eligible businesses claim a profile in ChatGPT and manage details such as business information and product data. OpenAI checks that you are authorised to represent the business.</p>
        <p>Available features can include insights into mentions and website clicks, plus a business agent that answers questions using information you provide. Your location, business type and verification options affect what you can use.</p>
        <p>You can claim an eligible profile without buying ads. Keep your services, website, policies and contact details accurate before starting verification.</p>
        <a className="service-method-link" href={businessHub}>Read OpenAI’s Business Hub setup guide <span aria-hidden="true">↗</span></a>
      </div>
    </section>
    <ServiceSections slug={slug} approachOnly approachImage={{
      src: '/services/chatgpt-conversation-approach.webp',
      alt: 'ChatGPT conversation about comparing interior designers in Chennai',
      width: 1312,
      height: 1199,
    }} approachCaption="An example of how people use ChatGPT to compare local businesses before making an enquiry." />
    <nav className="story-container chatgpt-ads-related" aria-label="Related services">
      <Link href="/services/seo/#aeo">SEO, AEO &amp; GEO <span aria-hidden="true">↗</span></Link>
      <Link href="/services/web-development/">Website and Landing Page Development <span aria-hidden="true">↗</span></Link>
    </nav>
    <FrequentlyAsked items={questions} service={enquiry} heading="Questions About ChatGPT Ads and Business Hub" />
    <DiscoveryBanner service={enquiry} showPhone showBenefits={false} copy={{
      label: 'AI advertising strategy',
      heading: 'Work Out Whether ChatGPT Ads Fits Your Business.',
      description: 'Tell us about your audience and your current marketing. We’ll discuss where AI advertising might fit and what to prepare first.',
      action: 'Discuss Your ChatGPT Ads Readiness',
    }} />
  </>;
}
