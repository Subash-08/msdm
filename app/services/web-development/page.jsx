import Link from 'next/link';
import { DiscoveryBanner, FrequentlyAsked } from '../../../components/home/closing-sections';
import ServiceHero from '../../../components/services/service-hero';
import ServiceSections from '../../../components/services/service-sections';
import { pageMeta } from '../../../lib/seo';
import '../../../styles/web-development.css';

const slug = 'web-development';

export const metadata = pageMeta({
  path: '/services/web-development/',
  title: 'Web Development Company in Chennai',
  description: 'Plan a business website, redesign, online store or custom web application with MS Digital Media in Chennai. Explore responsive design, integrations and launch support.',
  image: '/services/web-development.webp',
  alt: 'Responsive website layouts shown on a laptop and mobile phone',
  imageWidth: 1536,
  imageHeight: 1024,
});

const builds = [
  ['Static Website Development', 'Give customers a clear place to learn about your business, compare your services and get in touch. This suits sites whose content changes infrequently.'],
  ['Dynamic Website Development', 'Plan an editable website around the content your team updates regularly, with a CMS, database or admin controls where needed.'],
  ['E-Commerce Website Development', 'Scope an online store around your products, inventory, checkout and payment requirements.'],
  ['Custom Web Application Development', 'Discuss an application around the work you need to simplify, such as forms, approvals, records or customer access.'],
  ['SaaS Development', 'Define what the product needs to do, who can access it and how subscriptions or billing should work before committing to a build.'],
  ['Landing Pages & Website Redesign', 'Give a campaign its own page or improve an existing site’s design, content and navigation. Plan redirects when URLs change.'],
];

const integrationOptions = ['CMS and admin panels', 'APIs', 'Payment gateways', 'CRM tools', 'Workflow automation', 'Cloud deployment'];
const stack = [
  ['React', 'react'], ['Next.js', 'nextjs'], ['Node.js', 'nodejs'], ['PostgreSQL', 'postgresql'],
  ['MongoDB', 'mongodb'], ['Shopify', 'shopify'], ['Google Analytics', 'googleanalytics'], ['Tag Manager', 'googletagmanager'],
];

const developmentPriorities = [
  ['Clear Design & Navigation', 'Help visitors find the right page, understand your offer and complete forms with less effort.'],
  ['Speed & Mobile Usability', 'Keep images and scripts light, reserve space for media and check the main pages on phones, tablets and computers.'],
  ['Search-Friendly Pages', 'Use clear headings, useful page content, crawlable links and relevant structured data. These foundations also help search systems understand your site.'],
  ['Useful Landing Pages', 'Give each offer a clear page with the details a customer needs, a working contact form and an agreed way to record enquiries.'],
  ['Measurement That Matters', 'Choose the actions worth tracking, such as form submissions, purchases or booking requests, and agree where your team will review them.'],
  ['Access, Updates & Maintenance', 'Plan account permissions, backups, software updates and hosting around the site and the people who maintain it.'],
];

const journey = [
  ['Discover', 'Land on the page that matches the need.'],
  ['Understand', 'See what the business offers and who it helps.'],
  ['Compare', 'Find the details needed to make a choice.'],
  ['Act', 'Enquire, buy or complete a task.'],
];

const questions = [
  ['How do I choose the right web development company in Chennai?', 'Ask how the team will scope the build, test important user journeys and hand over the site. A useful proposal explains what is included, who owns the accounts and how changes will be reviewed.'],
  ['What is the difference between static and dynamic website development?', 'A static website serves pages built ahead of time and works well for content that changes occasionally. A dynamic website can use a CMS, database or account data to display and update content. Both can be responsive.'],
  ['Can we discuss a custom web application or SaaS platform?', 'Yes. Bring the problem you need to solve and the people who will use it. We’ll discuss workflows, user accounts, data and subscriptions to determine the scope and delivery requirements.'],
  ['What should I look for when choosing a web design agency in Chennai?', 'Ask the web designers to show how their work handles mobile navigation, content and key actions. Agree on how you’ll review layouts and approve changes before development.'],
  ['How much does website development cost in Chennai?', 'The cost depends on the page count, content, design, editing requirements and integrations. We define the work before quoting and identify any recurring hosting or licence costs in the agreed scope.'],
  ['Will my website support SEO and digital advertising?', 'We can scope search-friendly page structure, metadata and redirects at launch, alongside campaign landing pages and agreed tracking for calls, forms or purchases.'],
  ['Can you integrate CRM, payment gateways and other business tools?', 'We review the available APIs, account requirements and data flow before proposing an integration. The scope covers what connects, what gets tested and who maintains it.'],
  ['Do you provide website maintenance and support after launch?', 'We confirm access, handover and any post-launch support in the proposal. Ongoing maintenance can be discussed based on the platform and the updates your team needs.'],
];

// Add approved projects with their delivery credit and original desktop and mobile screenshots.
// Each project needs { title, category, credit, href, desktop, mobile }, with normal img attributes for both screenshots.
const portfolio = [];

function DevelopmentCards({ items }) {
  return <ul className="web-development-cards">
    {items.map(([title, description]) => <li key={title}>
      <h3>{title}</h3>
      <p>{description}</p>
    </li>)}
  </ul>;
}

function DecisionJourney() {
  return <figure className="web-development-journey">
    <figcaption>A customer’s path through a website</figcaption>
    <ol>
      {journey.map(([step, description]) => <li key={step}>
        <strong>{step}</strong>
        <span>{description}</span>
      </li>)}
    </ol>
  </figure>;
}

function DevelopmentPortfolio() {
  if (!portfolio.length) return null;

  return <section className="story-container web-development-portfolio" aria-labelledby="web-development-portfolio-title">
    <header>
      <p className="service-section-label">Our work in action</p>
      <h2 id="web-development-portfolio-title">Real Businesses. Purposeful Digital Solutions.</h2>
      <p>Explore how business requirements shaped the design and functionality of these projects.</p>
      <a className="service-method-link" href="#web-development-projects">Explore Our Portfolio <span aria-hidden="true">↗</span></a>
    </header>
    <ul className="web-development-cards" id="web-development-projects" tabIndex={-1}>
      {portfolio.map(project => <li key={project.href}>
        <div className="web-development-screens">
          <img {...project.desktop} loading="lazy" decoding="async" />
          <img {...project.mobile} loading="lazy" decoding="async" />
        </div>
        <p>{project.category}</p>
        <h3>{project.title}</h3>
        <p>{project.credit}</p>
        <Link className="service-method-link" href={project.href} aria-label={'Explore project: ' + project.title}>Explore Project <span aria-hidden="true">↗</span></Link>
      </li>)}
    </ul>
  </section>;
}

export default function Page() {
  return <>
    <ServiceHero slug={slug} />
    <section className="wrap mp-body web-development-services" id="service-details" aria-labelledby="web-development-services">
      <p className="service-section-label">What we build</p>
      <h2 className="mp-section-title" id="web-development-services">The Right Digital Solution for Every Business.</h2>
      <p>Our web development services start with what your customers and team need to do. That tells us whether you need a straightforward business site, an editable platform or a more specialised build.</p>
      <DevelopmentCards items={builds} />
      <div className="web-development-strip">
        <h3>Integration options</h3>
        <p>We confirm which capabilities fit your project before the build.</p>
        <ul>{integrationOptions.map(option => <li key={option}>{option}</li>)}</ul>
      </div>
    </section>

    <ServiceSections
      slug={slug}
      approachOnly
      approachVisual={<DecisionJourney />}
      approachNote={<div className="web-development-philosophy">
        <p><strong>Every page has a purpose. Every interaction supports a decision.</strong></p>
        <p>For custom applications and SaaS platforms, the same approach shapes the user experience and the workflows your team needs to complete.</p>
      </div>}
      betweenApproachAndProcess={<>
        <section className="service-project web-development-priorities" aria-labelledby="web-development-priorities">
          <div className="story-container">
            <p className="service-section-label">Built beyond design</p>
            <h2 id="web-development-priorities">Easy to Use. Ready for Your Business.</h2>
            <p>A useful website needs more than a good layout. We plan how people find information, how your team updates it and how you measure the actions that matter.</p>
            <DevelopmentCards items={developmentPriorities} />
            <div className="web-development-strip">
              <h3>Technologies &amp; Integrations</h3>
              <p>These are tools we can discuss for your build. We choose them after agreeing on your content, features, budget and who will maintain the site.</p>
              <ul className="web-development-stack">{stack.map(([tool, icon]) => <li key={icon}>
                <img src={`/platforms/${icon}.png`} alt="" width="32" height="32" loading="lazy" decoding="async" />
                <span>{tool}</span>
              </li>)}</ul>
              <dl className="web-development-tool-guide">
                <div><dt>Website and application development</dt><dd>React and Next.js support page layouts and interactive features. Node.js can handle server tasks and connections to other systems.</dd></div>
                <div><dt>Content and business records</dt><dd>PostgreSQL or MongoDB can store the data an application needs. A CMS or admin panel gives your team an agreed way to update content.</dd></div>
                <div><dt>Online stores</dt><dd>Shopify is one option for a product catalogue and checkout. Payment gateways, stock updates and delivery tools depend on your store’s needs.</dd></div>
                <div><dt>Measurement and integrations</dt><dd>Google Analytics and Tag Manager can support agreed events. We review consent requirements and discuss CRM, payment or booking connections before adding them.</dd></div>
              </dl>
            </div>
          </div>
        </section>
        <DevelopmentPortfolio />
      </>}
    />

    <nav className="story-container web-development-related" aria-label="Related services">
      <Link href="/services/seo/">SEO for your website <span>Plan useful content, local visibility and ongoing search improvements</span></Link>
      <Link href="/services/personal-branding/">Personal websites for professionals <span>Bring your expertise, work and contact details together</span></Link>
    </nav>

    <FrequentlyAsked items={questions} service={slug} heading="Your Questions, Answered." />
    <DiscoveryBanner service={slug} showPhone showBenefits={false} copy={{
      label: 'Let’s build something that matters',
      heading: 'Build the Right Digital Foundation for Your Business.',
      description: 'Tell us what your customers or team need to do online. We’ll discuss the scope for a website, online store or custom application.',
    }} />
  </>;
}
