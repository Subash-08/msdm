'use client';

import Link from 'next/link';
import useTabs from '../behavior/use-tabs';
import { industryInsights } from '../../content/industry-insights';

const planningPriorities = ['Audience research', 'Channel selection', 'Enquiry tracking'];

export default function IndustryInsights() {
  const { active, setActive, id, tabList, handleKeys } = useTabs(industryInsights.length);

  return (
    <section id="industry-insights" className="industry-insights" aria-labelledby={id + '-title'}>
      <div className="home-story-width">
        <header className="industry-heading" data-stagger>
          <p data-reveal="text">Industry insights</p>
          <h2 id={id + '-title'} data-reveal="text">
            How we plan marketing for <em>different industries</em>
          </h2>
        </header>
        <div className="industry-card" data-reveal="up">
          <div className="industry-tabs" role="tablist" aria-label="Industries" ref={tabList} onKeyDown={handleKeys}>
            {industryInsights.map(({ name, icon }, index) => (
              <button key={name} id={id + '-tab-' + index} type="button" role="tab"
                aria-selected={active === index} aria-controls={id + '-panel-' + index}
                tabIndex={active === index ? 0 : -1} onClick={() => setActive(index)}>
                <span aria-hidden="true">{icon}</span>{name}
              </button>
            ))}
          </div>
          {industryInsights.map(({ name, heading, approach, measure, image, alt, service, action }, index) => (
            <div className="industry-panel" key={name} role="tabpanel" id={id + '-panel-' + index}
              aria-labelledby={id + '-tab-' + index} hidden={active !== index} tabIndex={0}>
              <div className="industry-panel-copy">
                <h3>{heading}</h3>
                <dl>
                  <div><dt>Where we start</dt><dd>{approach}</dd></div>
                  <div><dt>What we measure</dt><dd>{measure}</dd></div>
                </dl>
                <Link href={`/services/${service}/`}>{action} <span aria-hidden="true">↗</span></Link>
              </div>
              <div className="industry-panel-image">
                <img src={image} alt={alt || heading} loading="lazy" />
              </div>
            </div>
          ))}
        </div>
        <ul className="industry-priorities" data-stagger>
          {planningPriorities.map(priority => (
            <li key={priority} data-reveal="up"><span aria-hidden="true">✓</span>{priority}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
