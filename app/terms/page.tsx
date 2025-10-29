export const metadata = {
  title: 'Ramply Terms of Service',
  description: 'Review the contractual terms that govern use of the Ramply platform.'
};

export default function TermsPage() {
  return (
    <div className="section" style={{ paddingTop: '6rem' }}>
      <div className="container" style={{ maxWidth: '820px', display: 'grid', gap: '1.75rem' }}>
        <h1 style={{ fontSize: '2.75rem', margin: 0 }}>Terms of Service</h1>
        <p style={{ color: 'var(--color-text-muted)' }}>
          Last updated: November 6, 2024. These terms outline the conditions under which Ramply provides access to the platform
          and related services.
        </p>
        <section className="card" style={{ display: 'grid', gap: '1rem' }}>
          <h2 style={{ margin: 0 }}>1. Accounts</h2>
          <p>
            Customers must provide accurate information and maintain the confidentiality of their credentials. You are
            responsible for all activity that occurs under your account.
          </p>
        </section>
        <section className="card" style={{ display: 'grid', gap: '1rem' }}>
          <h2 style={{ margin: 0 }}>2. Acceptable use</h2>
          <p>
            Ramply may not be used to violate applicable law, distribute malicious code, or infringe on intellectual property.
            We may suspend access if usage poses risk to the platform or other customers.
          </p>
        </section>
        <section className="card" style={{ display: 'grid', gap: '1rem' }}>
          <h2 style={{ margin: 0 }}>3. Payment terms</h2>
          <p>
            Fees are invoiced annually in advance unless otherwise agreed. Late payments may result in service suspension after
            reasonable notice.
          </p>
        </section>
        <section className="card" style={{ display: 'grid', gap: '1rem' }}>
          <h2 style={{ margin: 0 }}>4. Limitation of liability</h2>
          <p>
            Ramply is provided “as-is.” Our aggregate liability is limited to the fees paid in the 12 months preceding the claim.
          </p>
        </section>
      </div>
    </div>
  );
}
