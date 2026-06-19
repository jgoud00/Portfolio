import React from 'react';

const AdminPanel = ({ logout }) => {
  return (
    <section className="py-24">
      <div className="container">
        <div className="glass-card" style={{ padding: '3rem' }}>
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold">Admin Dashboard</h2>
            <button onClick={logout} className="glass-btn primary" style={{ padding: '0.5rem 1rem' }}>
              Logout
            </button>
          </div>
          <p className="text-secondary text-lg mb-8">
            Welcome to the protected admin area. Only authenticated users can see this.
          </p>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-6 rounded-xl" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)' }}>
              <h3 className="text-xl font-semibold mb-2">Message Inbox</h3>
              <p className="text-secondary">0 new messages from Contact Form.</p>
            </div>
            <div className="p-6 rounded-xl" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)' }}>
              <h3 className="text-xl font-semibold mb-2">Manage Projects</h3>
              <p className="text-secondary">Add or edit portfolio entries.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdminPanel;
