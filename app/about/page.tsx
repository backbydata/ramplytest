export const metadata = {
  title: 'About Ramply',
  description: 'Learn about the mission, values, and team behind Ramply.'
};

export default function AboutPage() {
  return (
    <div className="section" style={{ paddingTop: '6rem' }}>
      <div className="container" style={{ display: 'grid', gap: '3rem', maxWidth: '860px' }}>
        <div className="section-intro" style={{ marginBottom: 0 }}>
          <span>About Ramply</span>
          <h2>We build the operating system for modern revenue teams.</h2>
          <p>
            Ramply started as a collective of RevOps leaders who were tired of stitching together spreadsheets, BI tools, and
            disparate automation stacks. We designed a connected system that pairs the power of software with a battle-tested
            operating playbook.
          </p>
        </div>
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
          <article className="card">
            <h3>Our mission</h3>
            <p>
              Give operators the clarity to make bold decisions. Ramply eliminates manual work and surfaces insights that move
              companies forward.
            </p>
          </article>
          <article className="card">
            <h3>Our principles</h3>
            <p>
              We default to transparency, design for measurable outcomes, and operate with the same urgency as the teams we
              serve.
            </p>
          </article>
          <article className="card">
            <h3>Our crew</h3>
            <p>
              Ramply is built by revenue operators, engineers, and analysts from the fastest-growing SaaS companies in North
              America and Europe.
            </p>
          </article>
        </div>
        <div className="card" style={{ display: 'grid', gap: '1.25rem' }}>
          <h3 style={{ margin: 0 }}>Careers</h3>
          <p style={{ margin: 0, color: 'var(--color-text-muted)' }}>
            We are hiring operators, product thinkers, and builders who care deeply about customer outcomes. Remote-first with
            hubs in New York and Amsterdam.
          </p>
          <a href="mailto:careers@ramply.com" className="button" style={{ width: 'fit-content' }}>
            Join the team
          </a>
        </div>
      </div>
    </div>
  );
}
