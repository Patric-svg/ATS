// 👤 Profile / Settings
import React, { useState } from 'react';

export default function Profile() {
  const [prefs, setPrefs] = useState({ email: true, sms: false, web: true });
  return (
    <div>
      <h2>👤 Welcome, Patrick!</h2>
      <div style={{ margin: '12px 0' }}>
        <b>Notification Preferences:</b>
        <form>
          <label><input type="checkbox" checked={prefs.email} onChange={e => setPrefs({ ...prefs, email: e.target.checked })} /> Email</label>{' '}
          <label><input type="checkbox" checked={prefs.sms} onChange={e => setPrefs({ ...prefs, sms: e.target.checked })} /> SMS</label>{' '}
          <label><input type="checkbox" checked={prefs.web} onChange={e => setPrefs({ ...prefs, web: e.target.checked })} /> Web</label>
        </form>
      </div>
    </div>
  );
}
