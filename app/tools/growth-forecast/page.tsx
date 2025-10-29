'use client';

import type { CSSProperties } from 'react';
import { useMemo, useState } from 'react';

const toCurrency = (value: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);

export default function GrowthForecastTool() {
  const [startingArr, setStartingArr] = useState(3200000);
  const [netRetention, setNetRetention] = useState(108);
  const [newBusiness, setNewBusiness] = useState(850000);
  const [quarters, setQuarters] = useState(8);

  const forecast = useMemo(() => {
    const rows = [] as { quarter: number; arr: number; newBusiness: number; expansion: number }[];
    let currentArr = startingArr;
    for (let quarter = 1; quarter <= quarters; quarter += 1) {
      const expansion = currentArr * (netRetention / 100 - 1);
      const arr = currentArr + expansion + newBusiness;
      rows.push({ quarter, arr, expansion, newBusiness });
      currentArr = arr;
    }
    return rows;
  }, [startingArr, netRetention, newBusiness, quarters]);

  const terminalArr = forecast.at(-1)?.arr ?? startingArr;
  const cumulativeNewBusiness = forecast.reduce((total, row) => total + row.newBusiness, 0);
  const cumulativeExpansion = forecast.reduce((total, row) => total + row.expansion, 0);

  return (
    <div className="section" style={{ paddingTop: '6rem' }}>
      <div className="container" style={{ maxWidth: '900px' }}>
        <div className="section-intro">
          <span>Growth scenario forecaster</span>
          <h2>Project ARR with clarity and quantify what is driving it.</h2>
          <p>
            Model retention improvements and pipeline plans in minutes. Align leadership on the trajectory and the inputs needed
            to reach it.
          </p>
        </div>
        <div className="card" style={{ marginBottom: '2rem' }}>
          <form className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
            <InputField label="Starting ARR ($)" value={startingArr} onChange={setStartingArr} min={0} step={10000} />
            <InputField
              label="Net revenue retention (%)"
              value={netRetention}
              onChange={setNetRetention}
              min={80}
              max={160}
              step={1}
            />
            <InputField label="New ARR per quarter ($)" value={newBusiness} onChange={setNewBusiness} min={0} step={5000} />
            <InputField label="Projection length (quarters)" value={quarters} onChange={setQuarters} min={4} max={16} step={1} />
          </form>
        </div>
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', marginBottom: '2.5rem' }}>
          <div className="card">
            <span className="tag" style={{ marginBottom: '1rem' }}>
              Terminal ARR
            </span>
            <h3>{toCurrency(terminalArr)}</h3>
            <p>Total ARR after {quarters} quarters with the assumptions above.</p>
          </div>
          <div className="card">
            <span className="tag" style={{ marginBottom: '1rem' }}>
              Expansion sourced
            </span>
            <h3>{toCurrency(cumulativeExpansion)}</h3>
            <p>Cumulative expansion revenue created by retention uplift.</p>
          </div>
          <div className="card">
            <span className="tag" style={{ marginBottom: '1rem' }}>
              New business impact
            </span>
            <h3>{toCurrency(cumulativeNewBusiness)}</h3>
            <p>Net new ARR across the projection horizon.</p>
          </div>
        </div>
        <div className="card" style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '540px' }}>
            <thead>
              <tr style={{ textAlign: 'left', color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
                <th style={tableHeadStyle}>Quarter</th>
                <th style={tableHeadStyle}>Projected ARR</th>
                <th style={tableHeadStyle}>Expansion ARR</th>
                <th style={tableHeadStyle}>New ARR</th>
              </tr>
            </thead>
            <tbody>
              {forecast.map((row) => (
                <tr key={row.quarter} style={{ borderTop: '1px solid rgba(255, 255, 255, 0.08)' }}>
                  <td style={tableCellStyle}>Q{row.quarter}</td>
                  <td style={tableCellStyle}>{toCurrency(row.arr)}</td>
                  <td style={tableCellStyle}>{toCurrency(row.expansion)}</td>
                  <td style={tableCellStyle}>{toCurrency(row.newBusiness)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function InputField({
  label,
  value,
  onChange,
  min,
  max,
  step
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
}) {
  return (
    <label style={{ display: 'grid', gap: '0.5rem' }}>
      <span>{label}</span>
      <input
        type="number"
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        min={min}
        max={max}
        step={step}
        style={inputStyle}
      />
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

const tableHeadStyle: CSSProperties = {
  padding: '0.75rem 0.5rem'
};

const tableCellStyle: CSSProperties = {
  padding: '0.75rem 0.5rem',
  color: 'var(--color-text-muted)'
};
