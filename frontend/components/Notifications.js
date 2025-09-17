// 🔔 Notifications
import React, { useState } from 'react';

export default function Notifications() {
  const [unread, setUnread] = useState(1);
  const [show, setShow] = useState(false);
  const notifications = [
    { id: 1, text: 'New Signal: BTCUSD BUY @ 28600', time: 'now' },
  ];
  return (
    <div style={{ position: 'relative', display: 'inline-block' }}>
      <span style={{ fontSize: 28, cursor: 'pointer' }} onClick={() => { setShow(!show); setUnread(0); }}>
        🔔
        {unread > 0 && <span style={{ color: 'white', background: 'red', borderRadius: '50%', fontSize: 12, padding: '2px 6px', position: 'absolute', top: 0, right: 0 }}>{unread}</span>}
      </span>
      {show && (
        <div style={{ position: 'absolute', right: 0, top: 32, background: '#fff', border: '1px solid #ccc', borderRadius: 6, minWidth: 220, zIndex: 10, boxShadow: '0 2px 8px #0001' }}>
          {notifications.map(n => (
            <div key={n.id} style={{ padding: 8, borderBottom: '1px solid #eee' }}>{n.text} <span style={{ color: '#888', fontSize: 12 }}>({n.time})</span></div>
          ))}
        </div>
      )}
    </div>
  );
}
