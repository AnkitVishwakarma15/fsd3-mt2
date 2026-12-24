import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { getDashboardStats } from '../services/dashboard.service.js';
import { getAllComplaints } from '../services/complaint.service.js';
import StatusBadge from '../components/StatusBadge.jsx';

function Dashboard() {
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    resolved: 0,
  });
  const [recentComplaints, setRecentComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [statsData, complaintsData] = await Promise.all([
        getDashboardStats(),
        getAllComplaints(),
      ]);
      setStats(statsData);
      setRecentComplaints(complaintsData.slice(0, 5));
    } catch (err) {
      setError(err.message || 'Unable to load dashboard data.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const statCards = [
    {
      label: 'Total Complaints',
      value: stats.total,
      className: 'stat-total',
      description: 'All recorded facility issues',
    },
    {
      label: 'Pending',
      value: stats.pending,
      className: 'stat-pending',
      description: 'Awaiting review or assignment',
    },
    {
      label: 'In Progress',
      value: stats.inProgress,
      className: 'stat-progress',
      description: 'Currently being addressed',
    },
    {
      label: 'Resolved',
      value: stats.resolved,
      className: 'stat-resolved',
      description: 'Successfully closed issues',
    },
  ];

  const getPercentage = (value) => {
    if (!stats.total) return 0;
    return Math.round((value / stats.total) * 100);
  };

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p className="page-subtitle">
            Overview of campus facility complaints and resolution status.
          </p>
        </div>
        <div className="header-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={loadDashboard}
            disabled={loading}
          >
            Refresh
          </button>
          <Link to="/submit" className="btn btn-primary">
            + Submit Complaint
          </Link>
        </div>
      </div>

      {error && (
        <div className="alert alert-error" role="alert">
          {error}
        </div>
      )}

      {loading ? (
        <div className="card loading-state">Loading dashboard statistics...</div>
      ) : (
        <>
          <div className="stats-grid">
            {statCards.map((card) => (
              <div key={card.label} className={`card stat-card ${card.className}`}>
                <span className="stat-label">{card.label}</span>
                <strong className="stat-value">{card.value}</strong>
                <span className="stat-desc">{card.description}</span>
              </div>
            ))}
          </div>

          <div className="dashboard-grid">
            <div className="card">
              <div className="card-header">
                <h2>Status Breakdown</h2>
                <span className="muted-text">{stats.total} total</span>
              </div>

              <div className="progress-list">
                <div className="progress-item">
                  <div className="progress-label">
                    <span>Pending</span>
                    <strong>
                      {stats.pending} ({getPercentage(stats.pending)}%)
                    </strong>
                  </div>
                  <div className="progress-track">
                    <div
                      className="progress-fill fill-pending"
                      style={{ width: `${getPercentage(stats.pending)}%` }}
                    />
                  </div>
                </div>

                <div className="progress-item">
                  <div className="progress-label">
                    <span>In Progress</span>
                    <strong>
                      {stats.inProgress} ({getPercentage(stats.inProgress)}%)
                    </strong>
                  </div>
                  <div className="progress-track">
                    <div
                      className="progress-fill fill-progress"
                      style={{ width: `${getPercentage(stats.inProgress)}%` }}
                    />
                  </div>
                </div>

                <div className="progress-item">
                  <div className="progress-label">
                    <span>Resolved</span>
                    <strong>
                      {stats.resolved} ({getPercentage(stats.resolved)}%)
                    </strong>
                  </div>
                  <div className="progress-track">
                    <div
                      className="progress-fill fill-resolved"
                      style={{ width: `${getPercentage(stats.resolved)}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="card-header">
                <h2>Recent Complaints</h2>
                <Link to="/complaints" className="text-link">
                  View all &rarr;
                </Link>
              </div>

              {recentComplaints.length === 0 ? (
                <div className="empty-inline">
                  <p>No complaints submitted yet.</p>
                  <Link to="/submit" className="btn btn-primary btn-sm">
                    Create First Complaint
                  </Link>
                </div>
              ) : (
                <ul className="recent-list">
                  {recentComplaints.map((item) => (
                    <li key={item._id} className="recent-item">
                      <div>
                        <Link
                          to={`/complaints/${item._id}`}
                          className="recent-title"
                        >
                          {item.category} — {item.location}
                        </Link>
                        <div className="recent-meta">
                          {item.studentName} ({item.rollNumber})
                        </div>
                      </div>
                      <StatusBadge status={item.status} />
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </>
      )}
    </section>
  );
}

export default Dashboard;
