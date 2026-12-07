import { workflowSteps } from '../../content/workflow';
import MarketingIcon from '../ui/marketing-icon';
import '../../styles/workflow-summary.css';

export default function WorkflowSummary() {
  return <section className="workflow-summary" aria-labelledby="workflow-summary-title">
    <div className="workflow-summary-inner">
      <header data-stagger><p data-reveal="text">How we work</p><h2 id="workflow-summary-title" data-reveal="text">From first call to campaign review</h2></header>
      <ol className="workflow-summary-grid" data-stagger>{workflowSteps.map(step =>
        <li key={step.name} data-reveal="up">
          <MarketingIcon name={step.name} />
          <div><h3>{step.name}</h3><p>{step.detail}</p></div>
        </li>
      )}</ol>
    </div>
  </section>;
}
