import type { CSSProperties } from 'react';

export const metadata = {
  title: 'Contact Ramply',
  description: 'Schedule a workshop or reach the Ramply team for support.'
};

export default function ContactPage() {
  return (
    <div className="section" style={{ paddingTop: '6rem' }}>
      <div className="container" style={{ display: 'grid', gap: '3rem', maxWidth: '820px' }}>
        <div className="section-intro" style={{ marginBottom: 0 }}>
          <span>Contact</span>
          <h2>Let us know what milestone you are targeting.</h2>
          <p>
            Tell us about your operating goals and we will prepare a working session tailored to your data and systems. Expect a
            response within one business day.
          </p>
        </div>
        <form className="card" style={{ display: 'grid', gap: '1rem' }}>
          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
            <Field label="Name" name="name" required placeholder="Jordan Williams" />
            <Field label="Email" name="email" type="email" required placeholder="jordan@company.com" />
          </div>
          <Field label="Company" name="company" required placeholder="Acme Robotics" />
          <Field label="Goal for the next quarter" name="goal" required placeholder="Increase net retention to 110%" />
          <Field
            label="How can we help?"
            name="message"
            as="textarea"
            required
            placeholder="Share context, challenges, or the systems you are using today."
          />
          <button type="submit" className="button" style={{ width: 'fit-content' }}>
            Request workshop
          </button>
          <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
            Prefer email? Reach us directly at <a href="mailto:hello@ramply.com">hello@ramply.com</a>.
          </p>
        </form>
      </div>
    </div>
  );
}

function Field({
  label,
  name,
  type = 'text',
  as,
  required,
  placeholder
}: {
  label: string;
  name: string;
  type?: string;
  as?: 'textarea';
  required?: boolean;
  placeholder?: string;
}) {
  const shared = {
    name,
    required,
    placeholder,
    style: inputStyle
  } as const;

  return (
    <label style={{ display: 'grid', gap: '0.45rem' }}>
      <span>{label}</span>
      {as === 'textarea' ? (
        <textarea rows={5} {...shared} />
      ) : (
        <input type={type} {...shared} />
      )}
    </label>
  );
}

const inputStyle: CSSProperties = {
  width: '100%',
  padding: '0.75rem 1rem',
  borderRadius: '14px',
  border: '1px solid rgba(255, 255, 255, 0.2)',
  background: 'rgba(255, 255, 255, 0.04)',
  color: 'var(--color-text)'
};
