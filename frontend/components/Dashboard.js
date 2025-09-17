// 📊 Dashboard
import React from 'react';

export default function Dashboard({ signals = [], trades = [], performanceData = [], latestLibrary = [] }) {
  return (
    <div>
      <h2>📊 Dashboard</h2>
      <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
        <div>
          <h4>Current Signals</h4>
          <ul>{signals.map((s, i) => <li key={i}>{s}</li>)}</ul>
        </div>
        <div>
          <h4>Recent Trades</h4>
          <ul>{trades.map((t, i) => <li key={i}>{t}</li>)}</ul>
        </div>
        <div>
          <h4>Performance</h4>
          <div style={{ width: 220, height: 120, background: '#e3e3f7', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {/* Simulate a chart */}
            <span style={{ fontSize: 32 }}>📈</span>
          </div>
        </div>
        <div>
          <h4>Latest Library Items</h4>
          <ul>{latestLibrary.map((f, i) => <li key={i}>{f.title}</li>)}</ul>
        </div>
      </div>
    </div>
  );
}
