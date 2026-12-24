import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import ComplaintList from '../components/ComplaintList.jsx';
import {
  CATEGORIES,
  STATUSES,
  getAllComplaints,
  updateComplaint,
  deleteComplaint,
} from '../services/complaint.service.js';

function Complaints() {
  const [complaints, setComplaints] = useState([]);
  const [searchRoll, setSearchRoll] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');
  const [updatingId, setUpdatingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const fetchComplaints = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getAllComplaints({
        rollNumber: searchRoll,
        category: selectedCategory,
        status: selectedStatus,
      });
      setComplaints(data);
    } catch (err) {
      setError(err.message || 'Failed to load complaints.');
    } finally {
      setLoading(false);
    }
  }, [searchRoll, selectedCategory, selectedStatus]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchComplaints();
    }, 200);
    return () => clearTimeout(timer);
  }, [fetchComplaints]);

  const handleStatusChange = async (id, newStatus) => {
    setUpdatingId(id);
    setError('');
    setFeedback('');
    try {
      const updated = await updateComplaint(id, { status: newStatus });
      setComplaints((prev) =>
        selectedStatus !== 'All' && updated.status !== selectedStatus
          ? prev.filter((item) => item._id !== id)
          : prev.map((item) => (item._id === id ? updated : item))
      );
      setFeedback(`Status updated to "${updated.status}".`);
    } catch (err) {
      setError(err.message || 'Failed to update complaint status.');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDelete = async (id) => {
    setDeletingId(id);
    setError('');
    setFeedback('');
    try {
      await deleteComplaint(id);
      setComplaints((prev) => prev.filter((item) => item._id !== id));
      setFeedback('Complaint deleted successfully.');
    } catch (err) {
      setError(err.message || 'Failed to delete complaint.');
    } finally {
      setDeletingId(null);
    }
  };

  const handleClearFilters = () => {
    setSearchRoll('');
    setSelectedCategory('All');
    setSelectedStatus('All');
  };

  const hasFilters =
    searchRoll.trim() !== '' ||
    selectedCategory !== 'All' ||
    selectedStatus !== 'All';

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <h1>All Complaints</h1>
          <p className="page-subtitle">
            Search by roll number, filter by category or status, and manage
            resolution progress.
          </p>
        </div>
        <Link to="/submit" className="btn btn-primary">
          + New Complaint
        </Link>
      </div>

      <div className="card filter-bar">
        <div className="filter-group filter-search">
          <label htmlFor="searchRoll">Search by Roll Number</label>
          <input
            id="searchRoll"
            type="text"
            placeholder="e.g., 22CS045"
            value={searchRoll}
            onChange={(e) => setSearchRoll(e.target.value)}
          />
        </div>

        <div className="filter-group">
          <label htmlFor="filterCategory">Category</label>
          <select
            id="filterCategory"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="All">All Categories</option>
            {CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="filterStatus">Status</label>
          <select
            id="filterStatus"
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
          >
            <option value="All">All Statuses</option>
            {STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-actions">
          {hasFilters && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleClearFilters}
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {error && (
        <div className="alert alert-error" role="alert">
          {error}
        </div>
      )}

      {feedback && (
        <div className="alert alert-success" role="status">
          {feedback}
        </div>
      )}

      <div className="results-meta">
        Showing <strong>{complaints.length}</strong>{' '}
        {complaints.length === 1 ? 'complaint' : 'complaints'}
      </div>

      {loading ? (
        <div className="card loading-state">Loading complaints...</div>
      ) : (
        <ComplaintList
          complaints={complaints}
          onStatusChange={handleStatusChange}
          onDelete={handleDelete}
          updatingId={updatingId}
          deletingId={deletingId}
        />
      )}
    </section>
  );
}

export default Complaints;
