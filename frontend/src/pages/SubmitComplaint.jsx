import { useState } from 'react';
import { Link } from 'react-router-dom';
import ComplaintForm from '../components/ComplaintForm.jsx';
import { createComplaint } from '../services/complaint.service.js';

function SubmitComplaint() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submittedComplaint, setSubmittedComplaint] = useState(null);

  const handleCreateComplaint = async (formData) => {
    setIsSubmitting(true);
    setError('');
    setSubmittedComplaint(null);

    try {
      const created = await createComplaint(formData);
      setSubmittedComplaint(created);
      return true;
    } catch (err) {
      setError(err.message || 'Failed to submit complaint. Please try again.');
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <h1>Submit a Complaint</h1>
          <p className="page-subtitle">
            Report issues related to classrooms, labs, library, washrooms,
            electricity, internet, or other campus facilities.
          </p>
        </div>
        <Link to="/complaints" className="btn btn-secondary">
          View All Complaints
        </Link>
      </div>

      {error && (
        <div className="alert alert-error" role="alert">
          {error}
        </div>
      )}

      {submittedComplaint && (
        <div className="alert alert-success" role="status">
          <div>
            <strong>Complaint submitted successfully!</strong> Recorded for{' '}
            <strong>{submittedComplaint.rollNumber}</strong> under{' '}
            <strong>{submittedComplaint.category}</strong> with initial status{' '}
            <strong>{submittedComplaint.status}</strong>.
          </div>
          <div className="alert-actions">
            <Link
              to={`/complaints/${submittedComplaint._id}`}
              className="btn btn-secondary btn-sm"
            >
              View Details
            </Link>
            <Link to="/complaints" className="btn btn-primary btn-sm">
              Go to Complaints
            </Link>
          </div>
        </div>
      )}

      <div className="card">
        <ComplaintForm
          onSubmit={handleCreateComplaint}
          isSubmitting={isSubmitting}
        />
      </div>
    </section>
  );
}

export default SubmitComplaint;
