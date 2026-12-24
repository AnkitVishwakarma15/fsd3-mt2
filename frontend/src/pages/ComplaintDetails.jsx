import { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import StatusBadge from '../components/StatusBadge.jsx';
import {
  STATUSES,
  CATEGORIES,
  getComplaintById,
  updateComplaint,
  deleteComplaint,
} from '../services/complaint.service.js';

const formatDateTime = (dateValue) => {
  if (!dateValue) return '—';
  return new Date(dateValue).toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

function ComplaintDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [complaint, setComplaint] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState('Pending');
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    category: 'Classroom',
    location: '',
    description: '',
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');

  const loadComplaint = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getComplaintById(id);
      setComplaint(data);
      setSelectedStatus(data.status);
      setEditForm({
        category: data.category,
        location: data.location,
        description: data.description,
      });
    } catch (err) {
      setError(err.message || 'Failed to load complaint details.');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadComplaint();
  }, [loadComplaint]);

  const handleStatusUpdate = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    setFeedback('');
    try {
      const updated = await updateComplaint(id, { status: selectedStatus });
      setComplaint(updated);
      setFeedback(`Complaint status updated to "${updated.status}".`);
    } catch (err) {
      setError(err.message || 'Failed to update status.');
    } finally {
      setSaving(false);
    }
  };

  const handleDetailsSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    setFeedback('');
    try {
      const updated = await updateComplaint(id, {
        category: editForm.category,
        location: editForm.location.trim(),
        description: editForm.description.trim(),
      });
      setComplaint(updated);
      setIsEditing(false);
      setFeedback('Complaint details updated successfully.');
    } catch (err) {
      setError(err.message || 'Failed to update complaint details.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    setError('');
    try {
      await deleteComplaint(id);
      navigate('/complaints');
    } catch (err) {
      setError(err.message || 'Failed to delete complaint.');
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <section className="page">
        <div className="card loading-state">Loading complaint details...</div>
      </section>
    );
  }

  if (!complaint) {
    return (
      <section className="page">
        <div className="alert alert-error" role="alert">
          {error || 'Complaint not found.'}
        </div>
        <Link to="/complaints" className="btn btn-secondary">
          &larr; Back to All Complaints
        </Link>
      </section>
    );
  }

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <Link to="/complaints" className="back-link">
            &larr; Back to All Complaints
          </Link>
          <div className="title-with-badge">
            <h1>Complaint Details</h1>
            <StatusBadge status={complaint.status} />
          </div>
          <p className="page-subtitle">Complaint ID: {complaint._id}</p>
        </div>

        <div className="header-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => {
              setIsEditing((prev) => !prev);
              setFeedback('');
              setError('');
            }}
          >
            {isEditing ? 'Cancel Edit' : 'Edit Details'}
          </button>
          {confirmDelete ? (
            <>
              <button
                type="button"
                className="btn btn-danger"
                onClick={handleDelete}
                disabled={deleting}
              >
                {deleting ? 'Deleting...' : 'Confirm Delete'}
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setConfirmDelete(false)}
                disabled={deleting}
              >
                Cancel
              </button>
            </>
          ) : (
            <button
              type="button"
              className="btn btn-danger-outline"
              onClick={() => setConfirmDelete(true)}
            >
              Delete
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

      <div className="details-grid">
        <div className="card">
          <div className="card-header">
            <h2>Submitted Information</h2>
          </div>

          <dl className="detail-list">
            <div>
              <dt>Student Name</dt>
              <dd>{complaint.studentName}</dd>
            </div>
            <div>
              <dt>Roll Number</dt>
              <dd>
                <span className="roll-pill">{complaint.rollNumber}</span>
              </dd>
            </div>
            <div>
              <dt>Email Address</dt>
              <dd>{complaint.email}</dd>
            </div>
            <div>
              <dt>Category</dt>
              <dd>{complaint.category}</dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>{complaint.location}</dd>
            </div>
            <div>
              <dt>Current Status</dt>
              <dd>
                <StatusBadge status={complaint.status} />
              </dd>
            </div>
            <div>
              <dt>Submitted On</dt>
              <dd>{formatDateTime(complaint.createdAt)}</dd>
            </div>
            <div>
              <dt>Last Updated</dt>
              <dd>{formatDateTime(complaint.updatedAt)}</dd>
            </div>
            <div className="detail-full">
              <dt>Description</dt>
              <dd className="detail-description">{complaint.description}</dd>
            </div>
          </dl>

          {isEditing && (
            <form className="edit-form" onSubmit={handleDetailsSave}>
              <h3>Edit Complaint Details</h3>
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="editCategory">Category</label>
                  <select
                    id="editCategory"
                    value={editForm.category}
                    onChange={(e) =>
                      setEditForm((prev) => ({
                        ...prev,
                        category: e.target.value,
                      }))
                    }
                  >
                    {CATEGORIES.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="editLocation">Location</label>
                  <input
                    id="editLocation"
                    type="text"
                    required
                    value={editForm.location}
                    onChange={(e) =>
                      setEditForm((prev) => ({
                        ...prev,
                        location: e.target.value,
                      }))
                    }
                  />
                </div>

                <div className="form-group form-group-full">
                  <label htmlFor="editDescription">Description</label>
                  <textarea
                    id="editDescription"
                    rows="3"
                    required
                    value={editForm.description}
                    onChange={(e) =>
                      setEditForm((prev) => ({
                        ...prev,
                        description: e.target.value,
                      }))
                    }
                  />
                </div>
              </div>
              <div className="form-actions">
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={saving}
                >
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          )}
        </div>

        <div className="card status-panel">
          <div className="card-header">
            <h2>Update Status</h2>
          </div>
          <p className="panel-help">
            Move this complaint through its lifecycle as campus staff resolve
            the issue.
          </p>

          <form onSubmit={handleStatusUpdate} className="status-form">
            <div className="form-group">
              <label htmlFor="statusSelect">Select New Status</label>
              <select
                id="statusSelect"
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                disabled={saving}
              >
                {STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-block"
              disabled={saving || selectedStatus === complaint.status}
            >
              {saving ? 'Updating...' : 'Update Status'}
            </button>
          </form>

          <div className="quick-status-actions">
            <span className="quick-label">Quick actions:</span>
            <div className="quick-buttons">
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                disabled={saving || complaint.status === 'In Progress'}
                onClick={async () => {
                  setSelectedStatus('In Progress');
                  setSaving(true);
                  setError('');
                  setFeedback('');
                  try {
                    const updated = await updateComplaint(id, {
                      status: 'In Progress',
                    });
                    setComplaint(updated);
                    setFeedback('Complaint marked as "In Progress".');
                  } catch (err) {
                    setError(err.message || 'Failed to update status.');
                  } finally {
                    setSaving(false);
                  }
                }}
              >
                Mark In Progress
              </button>
              <button
                type="button"
                className="btn btn-success btn-sm"
                disabled={saving || complaint.status === 'Resolved'}
                onClick={async () => {
                  setSelectedStatus('Resolved');
                  setSaving(true);
                  setError('');
                  setFeedback('');
                  try {
                    const updated = await updateComplaint(id, {
                      status: 'Resolved',
                    });
                    setComplaint(updated);
                    setFeedback('Complaint marked as "Resolved".');
                  } catch (err) {
                    setError(err.message || 'Failed to update status.');
                  } finally {
                    setSaving(false);
                  }
                }}
              >
                Mark Resolved
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ComplaintDetails;
