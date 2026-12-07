'use client';

import useTabs from '../behavior/use-tabs';

import { workflowSteps as steps } from '../../content/workflow';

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
