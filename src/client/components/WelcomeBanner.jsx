import React from 'react';
import { display } from '../utils/fields.js';

export default function WelcomeBanner({ user }) {
  const today = new Date().toLocaleDateString('en-AU', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const firstName = user ? display(user.first_name) : 'User';

  return (
    <div className="welcome-banner">
      <h1>Welcome, {firstName}</h1>
      <p className="welcome-date">{today}</p>
    </div>
  );
}