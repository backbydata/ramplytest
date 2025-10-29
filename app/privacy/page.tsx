export const metadata = {
  title: 'Ramply Privacy Policy',
  description: 'Understand how Ramply collects, uses, and protects your data.'
};

export default function PrivacyPage() {
  return (
    <div className="section" style={{ paddingTop: '6rem' }}>
      <div className="container" style={{ maxWidth: '820px', display: 'grid', gap: '1.75rem' }}>
        <h1 style={{ fontSize: '2.75rem', margin: 0 }}>Privacy Policy</h1>
        <p style={{ color: 'var(--color-text-muted)' }}>
          Last updated: November 6, 2024. Ramply is committed to safeguarding the information entrusted to us. This policy
          explains what data we collect, how we use it, and the rights you have.
        </p>
        <section className="card" style={{ display: 'grid', gap: '1rem' }}>
          <h2 style={{ margin: 0 }}>1. Data we collect</h2>
          <p>
            Ramply collects account information (such as name, email, and role), usage telemetry, and billing records. When you
            connect third-party systems we ingest only the data required to power the features you enable.
          </p>
        </section>
        <section className="card" style={{ display: 'grid', gap: '1rem' }}>
          <h2 style={{ margin: 0 }}>2. How we use data</h2>
          <p>
            We use your information to deliver the service, improve platform performance, provide customer support, and send
            relevant operational communications. Ramply never sells customer data.
          </p>
        </section>
        <section className="card" style={{ display: 'grid', gap: '1rem' }}>
          <h2 style={{ margin: 0 }}>3. Security</h2>
          <p>
            Ramply maintains SOC 2 Type II controls, encryption in transit and at rest, and granular access policies. Production
            environments are monitored continuously for threats.
          </p>
        </section>
        <section className="card" style={{ display: 'grid', gap: '1rem' }}>
          <h2 style={{ margin: 0 }}>4. Your rights</h2>
          <p>
            You can request access, correction, or deletion of your data at any time by contacting privacy@ramply.com. Ramply
            responds within 30 days.
          </p>
        </section>
      </div>
    </div>
  );
}
