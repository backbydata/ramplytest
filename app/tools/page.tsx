import Link from 'next/link';
import { toolHighlights } from '@/lib/data';

const additionalTools = [
  {
    title: 'Health Score Modeler',
    description: 'Blend product usage, sentiment, and contract signals to prioritize customer success motions.',
    href: '/contact'
  },
  {
    title: 'Board Readiness Pack',
    description: 'Auto-assemble the slides leadership needs: forecast, burn, pipeline, and growth experiments.',
    href: '/contact'
  }
];

export default function ToolsPage() {
  return (
    <div className="section" style={{ paddingTop: '6rem' }}>
      <div className="container">
        <div className="section-intro">
          <span>Ramply tools</span>
          <h2>Operator-grade calculators, workflows, and automation starters.</h2>
          <p>
            Launch any tool for free or embed it into the Ramply console for live data connections, audit trails, and shared
            playbooks.
          </p>
        </div>
        <div className="tools-grid">
          {[...toolHighlights, ...additionalTools].map((tool) => (
            <Link key={tool.title} href={tool.href} className="card" style={{ display: 'block' }}>
              <h3>{tool.title}</h3>
              <p>{tool.description}</p>
              <span style={{ display: 'inline-flex', marginTop: '1rem', color: 'var(--color-accent)', fontWeight: 600 }}>
                Open tool →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
