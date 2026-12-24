import { useState } from 'react';
import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge.jsx';
import { STATUSES } from '../services/complaint.service.js';

const formatDate = (dateValue) => {
  if (!dateValue) return '—';
  return new Date(dateValue).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

function ComplaintList({
  complaints,
  onStatusChange,
  onDelete,
  updatingId,
  deletingId,
}) {
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  if (!complaints || complaints.length === 0) {
    return (
      <div className="card empty-state">
        <h3>No complaints found</h3>
        <p>Try adjusting your search or filter criteria, or submit a new complaint.</p>
        <Link to="/submit" className="btn btn-primary">
          Submit Complaint
        </Link>
      </div>
    );
  }

  const handleConfirmDelete = async (id) => {
    await onDelete(id);
    setConfirmDeleteId(null);
  };

  return (
    <div className="card table-card">
      <div className="table-responsive">
        <table className="data-table">
          <thead>
            <tr>
              <th>Student</th>
              <th>Roll No.</th>
              <th>Category</th>
              <th>Location</th>
              <th>Status</th>
              <th>Date</th>
              <th>Update Status</th>
              <th className="text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {complaints.map((complaint) => {
              const isUpdating = updatingId === complaint._id;
              const isDeleting = deletingId === complaint._id;
              const isConfirming = confirmDeleteId === complaint._id;

              return (
                <tr key={complaint._id}>
                  <td>
                    <div className="cell-primary">{complaint.studentName}</div>
                    <div className="cell-sub">{complaint.email}</div>
                  </td>
                  <td>
                    <span className="roll-pill">{complaint.rollNumber}</span>
                  </td>
                  <td>{complaint.category}</td>
                  <td className="location-cell">{complaint.location}</td>
                  <td>
                    <StatusBadge status={complaint.status} />
                  </td>
                  <td className="nowrap">{formatDate(complaint.createdAt)}</td>
                  <td>
                    <select
                      aria-label={`Change status for ${complaint.rollNumber}`}
                      className="inline-select"
                      value={complaint.status}
                      disabled={isUpdating || isDeleting}
                      onChange={(e) =>
                        onStatusChange(complaint._id, e.target.value)
                      }
                    >
                      {STATUSES.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="text-right actions-cell">
                    {isConfirming ? (
                      <div className="inline-confirm">
                        <button
                          type="button"
                          className="btn btn-danger btn-sm"
                          disabled={isDeleting}
                          onClick={() => handleConfirmDelete(complaint._id)}
                        >
                          {isDeleting ? 'Deleting...' : 'Confirm'}
                        </button>
                        <button
                          type="button"
                          className="btn btn-secondary btn-sm"
                          disabled={isDeleting}
                          onClick={() => setConfirmDeleteId(null)}
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <div className="action-buttons">
                        <Link
                          to={`/complaints/${complaint._id}`}
                          className="btn btn-secondary btn-sm"
                        >
                          View
                        </Link>
                        <button
                          type="button"
                          className="btn btn-danger-outline btn-sm"
                          disabled={isDeleting}
                          onClick={() => setConfirmDeleteId(complaint._id)}
                        >
                          Delete
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ComplaintList;
