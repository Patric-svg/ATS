// 📝 Reports
import React, { useState } from 'react';

const mockReports = [
  { id: 1, symbol: 'BTCUSD', timeframe: '1h', type: 'Breakout', date: '2025-09-17', reason: 'Breakout at resistance', orders: { entry: 28600, limit: 28700, sl: 28400, tp: 29200 }, refs: [{ type: 'pdf', title: 'Breakout Guide', page: 3 }] },
  { id: 2, symbol: 'ETHUSD', timeframe: '4h', type: 'Pin Bar', date: '2025-09-16', reason: 'Pin Bar at S/R', orders: { entry: 1800, limit: 1810, sl: 1780, tp: 1850 }, refs: [{ type: 'video', title: 'Pin Bar Example', time: '00:01:23' }] },
];

export default function Reports() {
  const [selected, setSelected] = useState(null);

  return (
    <div>
      <h2>📝 Reports</h2>
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Symbol</th><th>Timeframe</th><th>Type</th><th>Date</th><th>Action</th>
          </tr>
        </thead>
        <tbody>
          {mockReports.map(r => (
            <tr key={r.id}>
              <td>{r.symbol}</td><td>{r.timeframe}</td><td>{r.type}</td><td>{r.date}</td>
              <td><button className="btn btn-sm btn-primary" onClick={() => setSelected(r)}>View</button></td>
            </tr>
          ))}
        </tbody>
      </table>
      {selected && (
        <div style={{ border: '1px solid #2563eb', borderRadius: 8, padding: 16, margin: 16 }}>
          <h4>Report Details</h4>
          <div><b>Reason:</b> {selected.reason}</div>
          <div><b>Suggested Orders:</b> Entry: {selected.orders.entry}, Limit: {selected.orders.limit}, SL: {selected.orders.sl}, TP: {selected.orders.tp}</div>
          <div><b>References:</b>
            <ul>
              {selected.refs.map((ref, i) => (
                <li key={i}>{ref.type === 'pdf' ? '📄' : ref.type === 'video' ? '🎬' : '🖼️'} {ref.title} {ref.page && `(page ${ref.page})`}{ref.time && ` (at ${ref.time})`}</li>
              ))}
            </ul>
          </div>
          <button className="btn btn-outline-success" onClick={() => alert('Simulated PDF download!')}>Download PDF</button>
          <button className="btn btn-outline-secondary ms-2" onClick={() => setSelected(null)}>Close</button>
        </div>
      )}
    </div>
  );
}
