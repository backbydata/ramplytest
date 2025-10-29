import Link from 'next/link';
import { capabilities, faqs, metrics, serviceTiers, testimonials, toolHighlights } from '@/lib/data';

export default function HomePage() {
  return (
    <>
      <section className="hero" id="platform">
        <div className="container">
          <div className="hero-grid">
            <div>
              <span className="tag">Ramply Operating System</span>
              <h1>Run revenue, finance, and lifecycle as one connected motion.</h1>
              <p>
                Ramply combines a real-time revenue intelligence layer with automation, forecasting, and embedded RevOps support.
                Operate every growth ritual from one console and close the loop between strategy and execution.
              </p>
              <div className="hero-actions">
                <Link href="/contact" className="button">
                  Book a strategy workshop
                </Link>
                <Link href="#tools" className="button secondary">
                  Explore the operator toolkit
                </Link>
              </div>
              <div className="badge-grid">
                <span>Connected dashboards</span>
                <span>Predictive scoring</span>
                <span>Automated playbooks</span>
                <span>Dedicated RevOps crew</span>
              </div>
            </div>
            <div className="hero-visual">
              <h3>Live command center snapshot</h3>
              <strong>$18.7M ARR</strong>
              <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.5rem' }}>
                Growth outlook combines win rates, renewals, and usage indicators updated hourly across every channel.
              </p>
              <ul>
                <li>Forecast bias reduced by 7.4%</li>
                <li>Churn risk program triggered 18 accounts</li>
                <li>Upsell motion projected to add $420K this quarter</li>
              </ul>
            </div>
          </div>
          <div className="metrics-grid">
            {metrics.map((metric) => (
              <div key={metric.label} className="metric-card">
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="capabilities-heading">
        <div className="container">
          <div className="section-intro">
            <span>Platform pillars</span>
            <h2 id="capabilities-heading">Every operator on one nervous system.</h2>
            <p>
              Ramply integrates with your go-to-market stack and synthesizes insights into a shared workspace. Financial, revenue,
              and lifecycle teams co-create plans, monitor execution, and act on one truth.
            </p>
          </div>
          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
            {capabilities.map((capability) => (
              <article key={capability.title} className="card">
                <h3>{capability.title}</h3>
                <p>{capability.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section surface" id="tools" aria-labelledby="toolkit-heading">
        <div className="container">
          <div className="section-intro">
            <span>Operator toolkit</span>
            <h2 id="toolkit-heading">Automations and calculators built for daily rituals.</h2>
            <p>
              Launch Ramply tools independently or wire them into your CRM and billing data. Each tool comes with guidance, guard
              rails, and best practices authored by our RevOps team.
            </p>
          </div>
          <div className="tools-grid">
            {toolHighlights.map((tool) => (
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
      </section>

      <section className="section" id="services" aria-labelledby="services-heading">
        <div className="container">
          <div className="section-intro">
            <span>Advisory + enablement</span>
            <h2 id="services-heading">Choose the partnership that meets your growth stage.</h2>
            <p>
              Combine our software with a RevOps crew that embeds with your leadership team. We operationalize planning cadences,
              run experiments, and coach teams through adoption.
            </p>
          </div>
          <div className="pricing-grid">
            {serviceTiers.map((tier) => (
              <div key={tier.name} className="pricing-card">
                <h3>{tier.name}</h3>
                <strong>{tier.price}</strong>
                <ul>
                  {tier.bullets.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <Link href="/contact" className="button" style={{ marginTop: '1.8rem' }}>
                  Schedule intro
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section surface" id="stories" aria-labelledby="stories-heading">
        <div className="container">
          <div className="section-intro">
            <span>Customer stories</span>
            <h2 id="stories-heading">Impact that compounds across revenue and finance.</h2>
            <p>
              Ramply connects playbooks with data-driven guardrails so every team knows what to execute and why. Here is what
              growth leaders are saying after their first quarter.
            </p>
          </div>
          <div className="testimonials">
            {testimonials.map((testimonial) => (
              <blockquote key={testimonial.name} className="testimonial">
                <p style={{ margin: 0, fontSize: '1.05rem', lineHeight: 1.6 }}>{testimonial.quote}</p>
                <footer style={{ marginTop: '1.5rem', fontWeight: 600 }}>
                  {testimonial.name} · <span style={{ color: 'var(--color-text-muted)', fontWeight: 400 }}>{testimonial.role}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="faq" aria-labelledby="faq-heading">
        <div className="container">
          <div className="section-intro">
            <span>FAQ</span>
            <h2 id="faq-heading">Answers to the questions operators ask first.</h2>
            <p>
              We partner with scale-ups that demand clarity. If you do not see your answer here, reach our team and we will walk
              through the details together.
            </p>
          </div>
          <div className="faq-list">
            {faqs.map((item) => (
              <article key={item.question} className="faq-item">
                <h3>{item.question}</h3>
                <p>{item.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section surface" aria-label="Ready to orchestrate growth">
        <div className="container">
          <div className="cta-banner">
            <h2>Ready to ship your next revenue milestone?</h2>
            <p style={{ margin: 0, color: 'var(--color-text-muted)', fontSize: '1.05rem' }}>
              Book a 45-minute strategy workshop with our RevOps architects. We will map your data, run a health diagnostic, and
              show the first automations we would deploy.
            </p>
            <div className="hero-actions" style={{ marginTop: 0 }}>
              <Link href="/contact" className="button">
                Reserve a workshop
              </Link>
              <Link href="/tools" className="button secondary">
                Browse all tools
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
