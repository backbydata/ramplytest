'use client';

import type { CSSProperties } from 'react';
import { useMemo, useState } from 'react';

interface LineItem {
  id: number;
  description: string;
  quantity: number;
  rate: number;
}

export default function InvoiceGenerator() {
  const [company, setCompany] = useState('Ramply Inc.');
  const [client, setClient] = useState('Northwind Labs');
  const [dueDate, setDueDate] = useState('2024-12-31');
  const [taxRate, setTaxRate] = useState(7.5);
  const [lineItems, setLineItems] = useState<LineItem[]>([
    { id: 1, description: 'RevOps program design', quantity: 1, rate: 4200 },
    { id: 2, description: 'Automation implementation', quantity: 1, rate: 2800 }
  ]);

  const totals = useMemo(() => {
    const subtotal = lineItems.reduce((sum, item) => sum + item.quantity * item.rate, 0);
    const tax = subtotal * (taxRate / 100);
    const total = subtotal + tax;
    return { subtotal, tax, total };
  }, [lineItems, taxRate]);

  const updateItem = (id: number, patch: Partial<LineItem>) => {
    setLineItems((items) => items.map((item) => (item.id === id ? { ...item, ...patch } : item)));
  };

  const addLine = () => {
    setLineItems((items) => [
      ...items,
      {
        id: Date.now(),
        description: 'New service',
        quantity: 1,
        rate: 0
      }
    ]);
  };

  const removeLine = (id: number) => {
    setLineItems((items) => items.filter((item) => item.id !== id));
  };

  return (
    <div className="section" style={{ paddingTop: '6rem' }}>
      <div className="container" style={{ maxWidth: '900px' }}>
        <div className="section-intro">
          <span>Invoice generator</span>
          <h2>Create a branded invoice with totals in seconds.</h2>
          <p>
            Populate the fields below, export the summary, and share with clients. Ramply keeps your invoices consistent and
            accurate.
          </p>
        </div>
        <div className="card" style={{ marginBottom: '2rem' }}>
          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem' }}>
            <Field label="Your company" value={company} onChange={setCompany} />
            <Field label="Client" value={client} onChange={setClient} />
            <Field label="Due date" value={dueDate} onChange={setDueDate} type="date" />
            <Field label="Tax rate (%)" value={taxRate} onChange={setTaxRate} type="number" step={0.1} />
          </div>
        </div>
        <div className="card" style={{ overflowX: 'auto', marginBottom: '2rem' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '640px' }}>
            <thead>
              <tr style={{ textAlign: 'left', color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
                <th style={tableHeadStyle}>Description</th>
                <th style={tableHeadStyle}>Qty</th>
                <th style={tableHeadStyle}>Rate ($)</th>
                <th style={tableHeadStyle}>Line total</th>
                <th style={tableHeadStyle}></th>
              </tr>
            </thead>
            <tbody>
              {lineItems.map((item) => (
                <tr key={item.id} style={{ borderTop: '1px solid rgba(255, 255, 255, 0.08)' }}>
                  <td style={tableCellStyle}>
                    <input
                      type="text"
                      value={item.description}
                      onChange={(event) => updateItem(item.id, { description: event.target.value })}
                      style={inlineInputStyle}
                    />
                  </td>
                  <td style={tableCellStyle}>
                    <input
                      type="number"
                      min={0}
                      value={item.quantity}
                      onChange={(event) => updateItem(item.id, { quantity: Number(event.target.value) })}
                      style={inlineInputStyle}
                    />
                  </td>
                  <td style={tableCellStyle}>
                    <input
                      type="number"
                      min={0}
                      value={item.rate}
                      onChange={(event) => updateItem(item.id, { rate: Number(event.target.value) })}
                      style={inlineInputStyle}
                    />
                  </td>
                  <td style={tableCellStyle}>${(item.quantity * item.rate).toLocaleString()}</td>
                  <td style={tableCellStyle}>
                    <button type="button" onClick={() => removeLine(item.id)} style={removeButtonStyle}>
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div style={{ marginTop: '1.5rem' }}>
            <button type="button" className="button secondary" onClick={addLine}>
              Add line item
            </button>
          </div>
        </div>
        <div className="card" style={{ display: 'grid', gap: '0.75rem' }}>
          <h3 style={{ margin: 0 }}>Invoice summary</h3>
          <p style={{ margin: 0, color: 'var(--color-text-muted)' }}>
            {company} → {client} · Due {new Date(dueDate).toLocaleDateString()}
          </p>
          <div style={{ display: 'grid', gap: '0.35rem', marginTop: '1rem' }}>
            <SummaryRow label="Subtotal" value={`$${totals.subtotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`} />
            <SummaryRow label={`Tax (${taxRate}%)`} value={`$${totals.tax.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`} />
            <SummaryRow label="Total due" value={`$${totals.total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`} emphasize />
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  type = 'text',
  step
}: {
  label: string;
  value: string | number;
  onChange: (value: string | number) => void;
  type?: string;
  step?: number;
}) {
  return (
    <label style={{ display: 'grid', gap: '0.5rem' }}>
      <span>{label}</span>
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(type === 'number' ? Number(event.target.value) : event.target.value)}
        step={step}
        style={inputStyle}
      />
    </label>
  );
}

function SummaryRow({ label, value, emphasize }: { label: string; value: string; emphasize?: boolean }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: emphasize ? 700 : 500 }}>
      <span>{label}</span>
      <span>{value}</span>
    </div>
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

const inlineInputStyle: CSSProperties = {
  width: '100%',
  padding: '0.45rem 0.65rem',
  borderRadius: '10px',
  border: '1px solid rgba(255, 255, 255, 0.2)',
  background: 'rgba(255, 255, 255, 0.05)',
  color: 'var(--color-text)'
};

const tableHeadStyle: CSSProperties = {
  padding: '0.75rem 0.5rem'
};

const tableCellStyle: CSSProperties = {
  padding: '0.75rem 0.5rem',
  color: 'var(--color-text-muted)',
  verticalAlign: 'middle'
};

const removeButtonStyle: CSSProperties = {
  background: 'transparent',
  border: '1px solid rgba(255, 255, 255, 0.1)',
  borderRadius: '999px',
  padding: '0.25rem 0.75rem',
  color: 'var(--color-text-muted)',
  cursor: 'pointer'
};
