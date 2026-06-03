import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchAdminActivities } from '../api/admin.js';
import './AdminDashboard.css';


export default function AdminDashboard() {
  const [activities, setActivities] = useState({ summary: [], feed: [] });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadActivities() {
      setLoading(true);
      try {
        const response = await fetchAdminActivities();
        setActivities(response);
      } catch (err) {
        setError(err.message || 'Failed to load admin activity.');
      } finally {
        setLoading(false);
      }
    }
    loadActivities();
  }, []);

  return (
    <main className="admin-main">
      <div className="container">
        <div className="admin-dashboard-header">
          <div>
            <h1>Admin Dashboard</h1>
            <p className="admin-dashboard-copy">
              Monitor daily activity, review site metrics, and navigate the SANOP website from a single admin view.
            </p>
          </div>
          <div className="admin-dashboard-actions">
            <Link className="alefox-btn" to="/">
              View Public Site
            </Link>
          </div>
        </div>

        {loading ? (
          <p>Loading dashboard data…</p>
        ) : error ? (
          <p className="admin-error">{error}</p>
        ) : (
          <>
            <section className="admin-dashboard-grid">
              {activities.summary.map((item) => (
                <div key={item.label} className="dashboard-card">
                  <p className="admin-dashboard-stat-label">{item.label}</p>
                  <h2 className="admin-dashboard-stat-value">{item.value}</h2>
                </div>
              ))}
            </section>

            <section className="admin-section-bottom">
              <h2>Recent activity</h2>
              <div className="activity-table">
                <div className="activity-table__row activity-table__header">
                  <span>Time</span>
                  <span>Event</span>
                </div>
                {activities.feed.map((item) => (
                  <div key={item.time + item.description} className="activity-table__row">
                    <span>{item.time}</span>
                    <span>{item.description}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="admin-panel-grid">
              <article className="dashboard-section">
                <h3>Site Pages</h3>
                <ul>
                  <li>
                    <Link to="/">Homepage</Link>
                  </li>
                  <li>
                    <Link to="/about">About Page</Link>
                  </li>
                  <li>
                    <Link to="/contact">Contact Page</Link>
                  </li>
                </ul>
              </article>
              <article className="dashboard-section">
                <h3>Quick actions</h3>
                <ul>
                  <li>Review contact submissions</li>
                  <li>Monitor ecommerce activity</li>
                  <li>Check organic harvest performance</li>
                </ul>
              </article>
            </section>
          </>
        )}
      </div>
    </main>
  );
}
