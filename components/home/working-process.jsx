'use client';

import useTabs from '../behavior/use-tabs';

const steps = [
  { name: 'Discover', icon: '⌕', image: '/insight-1.webp', detail: 'We review your current marketing and talk through your audience, competitors and goals.', next: 'Share your website, current channels and the type of enquiry you want to attract.' },
  { name: 'Plan', icon: '≡', image: '/insight-3.webp', detail: 'We agree on channels, scope, budget and how we’ll measure progress.', next: 'You’ll see which channels we recommend and how ad spend and service fees are scoped.' },
  { name: 'Launch', icon: '↗', image: '/studio-photo.webp', detail: 'We set up tracking, build the creative and launch the agreed work.', next: 'Your team reviews the messaging and creative before campaigns go live.' },
  { name: 'Improve', icon: '↕', image: '/insight-2.webp', detail: 'We report on performance and adjust campaigns based on what we learn.', next: 'We discuss what the numbers show and which audiences, ads or pages to test next.' },
];

export default function WorkingProcess() {
  const { active, setActive, id, tabList, handleKeys } = useTabs(steps.length);

  return (
    <section className="working-process" id="process" aria-labelledby={id + '-title'}>
      <div className="showcase-inner">
        <header className="process-heading" data-stagger>
          <p data-reveal="text">Working process</p>
          <h2 id={id + '-title'} data-reveal="text">From discovery to optimisation</h2>
        </header>
        <div className="process-shell" data-reveal="up">
          <div className="process-tabs" role="tablist" aria-label="Project steps" ref={tabList} onKeyDown={handleKeys}>
            {steps.map(({ name, icon }, index) => (
              <button key={name} id={id + '-tab-' + index} type="button" role="tab" aria-selected={active === index}
                aria-controls={id + '-panel-' + index} tabIndex={active === index ? 0 : -1} onClick={() => setActive(index)}>
                <span aria-hidden="true">{icon}</span>{name}
              </button>
            ))}
          </div>
          {steps.map(({ name, image, detail, next }, index) => (
            <div className="process-panel" id={id + '-panel-' + index} role="tabpanel" aria-labelledby={id + '-tab-' + index}
              hidden={active !== index} tabIndex={0} key={name}>
              <div className="process-panel-copy">
                <span className="process-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <h3>{name}</h3><p>{detail}</p><p>{next}</p>
              </div>
              <img src={image} alt="" width="640" height="420" loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
