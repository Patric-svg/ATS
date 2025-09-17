// Main App Page
import React from 'react';
import Library from '../components/Library';
import Dashboard from '../components/Dashboard';
import Reports from '../components/Reports';
import Notifications from '../components/Notifications';
import Profile from '../components/Profile';

export default function App() {
  // Simulated data for dashboard
  const signals = ['BTCUSD BUY @ 28600', 'ETHUSD SELL @ 1800'];
  const trades = ['BTCUSD +2.5%', 'ETHUSD -1.2%'];
  const performanceData = [];
  const latestLibrary = [
    { id: 1, title: 'Breakout Guide.pdf' },
    { id: 2, title: 'Pin Bar Example.mp4' },
  ];
  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: 24 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Patrick ATS</h1>
        <Notifications />
      </div>
      <Profile />
      <Dashboard signals={signals} trades={trades} performanceData={performanceData} latestLibrary={latestLibrary} />
      <Library />
      <Reports />
    </div>
  );
}
