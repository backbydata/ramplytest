'use client';

import type { CSSProperties } from 'react';
import { useMemo, useState } from 'react';

export default function BreakEvenTool() {
  const [price, setPrice] = useState(120);
  const [variableCost, setVariableCost] = useState(45);
  const [fixedCost, setFixedCost] = useState(18000);
  const [monthlyDemand, setMonthlyDemand] = useState(550);

  const contributionMargin = useMemo(() => price - variableCost, [price, variableCost]);
  const breakEvenUnits = useMemo(() => {
    if (contributionMargin <= 0) return Infinity;
    return Math.ceil(fixedCost / contributionMargin);
  }, [contributionMargin, fixedCost]);

  const breakEvenRevenue = useMemo(() => breakEvenUnits * price, [breakEvenUnits, price]);
  const utilization = useMemo(() => {
    if (monthlyDemand === 0 || breakEvenUnits === Infinity) return 0;
    return Math.min(1, monthlyDemand / breakEvenUnits);
  }, [monthlyDemand, breakEvenUnits]);

  return (
    <div className="section" style={{ paddingTop: '6rem' }}>
      <div className="container" style={{ maxWidth: '860px' }}>
        <div className="section-intro">
          <span>Break-even analyzer</span>
          <h2>Balance pricing, cost, and demand in real time.</h2>
          <p>
            Use this calculator to test price changes, cost reductions, and pipeline scenarios. Ramply highlights the unit
            economics that deliver sustainable growth.
          </p>
        </div>
        <div className="card" style={{ marginBottom: '2rem' }}>
          <form className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
            <label style={{ display: 'grid', gap: '0.5rem' }}>
              <span>Average selling price ($)</span>
              <input
                type="number"
                min={1}
                value={price}
                onChange={(event) => setPrice(Number(event.target.value))}
                style={inputStyle}
              />
            </label>
            <label style={{ display: 'grid', gap: '0.5rem' }}>
              <span>Variable cost per unit ($)</span>
              <input
                type="number"
                min={0}
                value={variableCost}
                onChange={(event) => setVariableCost(Number(event.target.value))}
                style={inputStyle}
              />
            </label>
            <label style={{ display: 'grid', gap: '0.5rem' }}>
              <span>Fixed monthly cost ($)</span>
              <input
                type="number"
                min={0}
                value={fixedCost}
                onChange={(event) => setFixedCost(Number(event.target.value))}
                style={inputStyle}
              />
            </label>
            <label style={{ display: 'grid', gap: '0.5rem' }}>
              <span>Expected monthly demand (units)</span>
              <input
                type="number"
                min={0}
                value={monthlyDemand}
                onChange={(event) => setMonthlyDemand(Number(event.target.value))}
                style={inputStyle}
              />
            </label>
          </form>
        </div>
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))' }}>
          <div className="card">
            <span className="tag" style={{ marginBottom: '1rem' }}>
              Contribution margin
            </span>
            <h3>${contributionMargin.toLocaleString()}</h3>
            <p>Revenue retained after variable costs on each unit sold.</p>
          </div>
          <div className="card">
            <span className="tag" style={{ marginBottom: '1rem' }}>
              Break-even volume
            </span>
            <h3>{breakEvenUnits === Infinity ? 'Not reachable' : `${breakEvenUnits.toLocaleString()} units`}</h3>
            <p>Units required to cover fixed costs with the current price and cost mix.</p>
          </div>
          <div className="card">
            <span className="tag" style={{ marginBottom: '1rem' }}>
              Break-even revenue
            </span>
            <h3>{breakEvenUnits === Infinity ? 'Not reachable' : `$${breakEvenRevenue.toLocaleString()}`}</h3>
            <p>Total revenue needed to operate at zero loss.</p>
          </div>
          <div className="card">
            <span className="tag" style={{ marginBottom: '1rem' }}>
              Demand coverage
            </span>
            <h3>{breakEvenUnits === Infinity ? '0%' : `${Math.round(utilization * 100)}%`}</h3>
            <p>How much of the required break-even volume your current demand fulfills.</p>
          </div>
        </div>
      </div>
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
