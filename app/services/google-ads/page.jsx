import Link from 'next/link';
import { DiscoveryBanner, FrequentlyAsked } from '../../../components/home/closing-sections';
import ServiceHero from '../../../components/services/service-hero';
import ServiceSections from '../../../components/services/service-sections';
import { pageMeta } from '../../../lib/seo';
import '../../../styles/google-ads.css';

export const metadata = pageMeta({
  path: '/services/google-ads/',
  title: 'Google Ads Management Company in Chennai',
  description: 'Reach customers with Google Ads management in Chennai. MS Digital Media plans Search campaigns, tracks conversions and reviews performance with your team.',
  image: '/services/seo.webp',
  alt: 'Illustration of local search results on a laptop',
  imageWidth: 1536,
  imageHeight: 1024,
});

const capabilities = [
  ['Keyword & Market Research', 'Identify the terms customers use when they are ready to compare products, book a service or make an enquiry.'],
  ['Campaign Strategy & Management', 'Plan and manage Google Search campaigns around your products, services, locations and budget.'],
  ['Ad Copy & Landing Page Review', 'Match each ad to a page that explains the offer and gives visitors a clear next step.'],
  ['Tracking & Optimisation', 'Review actual search terms, bids, recorded conversions and campaign costs to decide what to adjust.'],
];

const objectives = ['Relevant traffic', 'Lead generation', 'Sales and bookings', 'Customer acquisition'];

const formats = [
  ['Google Search Ads', 'Show ads in search results when people look for relevant products or services. This is the focus of our Google Ads management.'],
  ['Google Shopping Ads', 'Show product listings to shoppers comparing items and prices.'],
  ['Display & YouTube Ads', 'Reach people with visual and video ads as they browse websites or watch videos.'],
  ['Performance Max', 'Use a goal-based campaign to reach people across Google channels with AI-supported optimisation.'],
];

const measurements = [
  ['Search Relevance', 'Compare campaign keywords with the actual searches that triggered ads.'],
  ['Customer Response', 'Review clicks, calls and other actions recorded as conversions.'],
  ['Enquiry Quality', 'Use your team’s feedback to see which enquiries fit your business and which resulted in sales or bookings.'],
  ['Budget Efficiency', 'Track cost per click and cost per conversion. Review return on ad spend where revenue can be measured.'],
];

const questions = [
  ['How do I choose a Google Ads agency in Chennai?', 'Ask how the agency researches search terms, sets conversion goals and reports spending. Look for relevant Google Ads evidence and make sure your business keeps access to its account.'],
  ['How much does Google Ads management cost in Chennai?', 'The fee depends on the campaign scope, locations and tracking requirements. We discuss the management fee and the ad budget paid to Google separately.'],
  ['Can you manage my existing Google Ads account?', 'We can review your existing Search campaigns and discuss taking over management. Your business keeps ownership and can grant access through Google Ads permissions.'],
  ['How is AI used in Google Ads campaigns?', 'Google Smart Bidding can adjust bids in each auction to optimise for conversions or conversion value. The strategy depends on the goal and whether tracking reliably captures the actions you value.'],
  ['Do I need a new landing page for Google Ads?', 'An existing page can work if it matches the ad, explains the offer and gives customers a clear next step. We review the page before recommending changes.'],
  ['What is the difference between Google Ads and SEO?', 'Google Search Ads pay for placement in search results. SEO improves how people find your site through organic search. The two can support different parts of the same search strategy.'],
  ['How are ChatGPT Ads different from Google Ads?', 'ChatGPT Ads are sponsored placements in ChatGPT. Google Search Ads appear in Google search results. Each runs through its own advertising platform.'],
];

const approachImage = {
  src: '/services/google-ads-approach.webp',
  alt: 'Example Google Ads dashboard beside a campaign planning checklist',
  width: 1312,
  height: 1199,
};

const discoveryCopy = {
  label: 'Let’s plan your next campaign',
  heading: 'Your Customers Are Searching. Let’s Help Them Find You.',
  description: 'Tell us about your business, your target customers and your advertising goals. We’ll discuss where to start and what to measure.',
};

function AdsCards({ items }) {
  return <div className="mp-grid google-ads-grid" data-stagger>
    {items.map(([title, description]) => <article className="mp-card" key={title} data-reveal="up">
      <h3>{title}</h3>
      <p>{description}</p>
    </article>)}
  </div>;
}

function CampaignPerformance() {
  return <section className="service-project" aria-labelledby="google-ads-performance">
    <div className="story-container google-ads-copy">
      <p className="service-section-label">What We Measure</p>
      <h2 id="google-ads-performance">Make Every Advertising Rupee Count.</h2>
      <p>Understand where your advertising budget goes, how customers respond and what you can improve.</p>
      <AdsCards items={measurements} />
    </div>
  </section>;
}

export default function Page() {
  return <>
    <ServiceHero slug="google-ads" />
    <section className="wrap mp-body google-ads-copy" id="service-details" aria-labelledby="google-ads-services">
      <p className="service-section-label">Our Google Ads services</p>
      <h2 id="google-ads-services" className="mp-section-title">Make Your Advertising Budget Work Smarter.</h2>
      <p>As a Google Ads agency in Chennai, we build Search campaigns around your business goals, how customers search and what you can spend.</p>
      <AdsCards items={capabilities} />
      <div className="google-ads-objectives">
        <h3>Campaign objectives</h3>
        <ul>{objectives.map(objective => <li key={objective}>{objective}</li>)}</ul>
      </div>
    </section>

    <CampaignPerformance />

    <section className="service-project" aria-labelledby="google-ads-formats">
      <div className="story-container google-ads-copy">
        <p className="service-section-label">The right campaign for your business</p>
        <h2 id="google-ads-formats">Different Goals. Different Advertising Opportunities.</h2>
        <p>Google offers several campaign formats for different stages of a customer’s search and buying journey.</p>
        <AdsCards items={formats} />
        <a className="service-method-link" href="https://support.google.com/google-ads/answer/2567043">Explore campaign types in Google Ads Help</a>
      </div>
    </section>

    <ServiceSections
      slug="google-ads"
      approachOnly
      approachImage={approachImage}
      approachCaption="A sample Google Ads dashboard for reviewing clicks, conversions and campaign costs."
      approachNote={<p className="google-ads-approach-note">Technology supports our decisions. Business understanding guides our strategy. <a href="https://support.google.com/google-ads/answer/7065882">Read how Google Smart Bidding works.</a></p>}
    />

    <section className="service-project" aria-labelledby="google-ads-emerging">
      <div className="story-container google-ads-copy">
        <p className="service-section-label">When customers compare their options</p>
        <h2 id="google-ads-emerging">Search Ads and ChatGPT Ads Serve Different Moments.</h2>
        <p>Start with where your customers look for help. Google Search Ads can reach people searching for a service now. ChatGPT Ads adds another place to consider when customers ask questions and compare options.</p>
        <AdsCards items={[
          ['Google Ads', 'Use Google Search Ads to reach people searching for your products or services, with keywords, locations and conversion goals agreed before launch.'],
          ['ChatGPT Ads', 'Sponsored placements in eligible ChatGPT experiences. OpenAI lists India for self-service Ads Manager access, subject to its account and advertising requirements.'],
        ]} />
        <a className="service-method-link" href="https://help.openai.com/en/articles/20001245-ads-manager-availability-by-country">Check OpenAI Ads Manager availability</a>
        <nav className="google-ads-related" aria-label="Related services">
          <Link href="/services/chatgpt-ads/">ChatGPT Ads <span>Explore readiness for a first campaign</span></Link>
          <Link href="/services/seo/">SEO <span>Build long-term organic search visibility</span></Link>
          <Link href="/services/web-development/">Landing Page Development <span>Give visitors a page that matches the ad and makes enquiries easy</span></Link>
        </nav>
      </div>
    </section>

    <FrequentlyAsked items={questions} service="google-ads" heading="Your Questions, Answered." />
    <DiscoveryBanner service="google-ads" copy={discoveryCopy} />
  </>;
}
