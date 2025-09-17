// SignalReport with mock data
import React from 'react';
import { mockSignalReport } from './mockLibraryData';

function SignalReportMock() {
  const report = mockSignalReport;
  return (
    <div style={{ border: '1px solid #2563eb', borderRadius: 8, padding: 16, margin: 16 }}>
      <h2>Signal Report (Mock Data)</h2>
      <div><b>Symbol:</b> {report.symbol} <b>Timeframe:</b> {report.timeframe}</div>
      <div><b>Triggered at:</b> {new Date(report.triggered_at).toLocaleString()}</div>
      <div style={{ margin: '12px 0' }}><b>Reason:</b> {report.reason}</div>
      <div>
        <b>Order Suggestion:</b>
        <ul>
          <li>Entry: {report.order_suggestion.entry}</li>
          <li>Limit: {report.order_suggestion.limit}</li>
          <li>SL: {report.order_suggestion.sl}</li>
          <li>TP: {report.order_suggestion.tp}</li>
        </ul>
      </div>
      <div>
        <b>References:</b>
        <ul>
          {report.library_references.map((ref, i) => (
            <li key={i}>
              <a href={ref.link} target="_blank" rel="noopener noreferrer">
                File #{ref.file_id}
                {ref.page && ` (page ${ref.page})`}
                {ref.timecode && ` (at ${ref.timecode})`}
              </a>
              : {ref.snippet}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default SignalReportMock;
