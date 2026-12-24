import { useState } from 'react';
import { CATEGORIES } from '../services/complaint.service.js';

const INITIAL_FORM = {
  studentName: '',
  rollNumber: '',
  email: '',
  category: 'Classroom',
  location: '',
  description: '',
};

function ComplaintForm({ onSubmit, isSubmitting }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const nextErrors = {};

    if (!formData.studentName.trim() || formData.studentName.trim().length < 2) {
      nextErrors.studentName = 'Student name must be at least 2 characters.';
    }

    if (!formData.rollNumber.trim()) {
      nextErrors.rollNumber = 'Roll number is required.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!CATEGORIES.includes(formData.category)) {
      nextErrors.category = 'Please select a valid category.';
    }

    if (!formData.location.trim() || formData.location.trim().length < 2) {
      nextErrors.location = 'Location is required (e.g., Block A - Room 204).';
    }

    if (!formData.description.trim() || formData.description.trim().length < 5) {
      nextErrors.description = 'Description must be at least 5 characters.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const payload = {
      studentName: formData.studentName.trim(),
      rollNumber: formData.rollNumber.trim(),
      email: formData.email.trim().toLowerCase(),
      category: formData.category,
      location: formData.location.trim(),
      description: formData.description.trim(),
    };

    const success = await onSubmit(payload);
    if (success) {
      setFormData(INITIAL_FORM);
      setErrors({});
    }
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM);
    setErrors({});
  };

  return (
    <form className="complaint-form" onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="studentName">
            Student Name <span className="required">*</span>
          </label>
          <input
            id="studentName"
            name="studentName"
            type="text"
            placeholder="e.g., Aarav Sharma"
            value={formData.studentName}
            onChange={handleChange}
            disabled={isSubmitting}
            className={errors.studentName ? 'input-error' : ''}
          />
          {errors.studentName && (
            <span className="field-error">{errors.studentName}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="rollNumber">
            Roll Number <span className="required">*</span>
          </label>
          <input
            id="rollNumber"
            name="rollNumber"
            type="text"
            placeholder="e.g., 22CS045"
            value={formData.rollNumber}
            onChange={handleChange}
            disabled={isSubmitting}
            className={errors.rollNumber ? 'input-error' : ''}
          />
          {errors.rollNumber && (
            <span className="field-error">{errors.rollNumber}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="email">
            Email Address <span className="required">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="e.g., aarav@campus.edu"
            value={formData.email}
            onChange={handleChange}
            disabled={isSubmitting}
            className={errors.email ? 'input-error' : ''}
          />
          {errors.email && <span className="field-error">{errors.email}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="category">
            Facility Category <span className="required">*</span>
          </label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            disabled={isSubmitting}
            className={errors.category ? 'input-error' : ''}
          >
            {CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          {errors.category && (
            <span className="field-error">{errors.category}</span>
          )}
        </div>

        <div className="form-group form-group-full">
          <label htmlFor="location">
            Location <span className="required">*</span>
          </label>
          <input
            id="location"
            name="location"
            type="text"
            placeholder="e.g., Science Block, 2nd Floor - Lab 203"
            value={formData.location}
            onChange={handleChange}
            disabled={isSubmitting}
            className={errors.location ? 'input-error' : ''}
          />
          {errors.location && (
            <span className="field-error">{errors.location}</span>
          )}
        </div>

        <div className="form-group form-group-full">
          <label htmlFor="description">
            Complaint Description <span className="required">*</span>
          </label>
          <textarea
            id="description"
            name="description"
            rows="4"
            placeholder="Describe the facility issue clearly..."
            value={formData.description}
            onChange={handleChange}
            disabled={isSubmitting}
            className={errors.description ? 'input-error' : ''}
          />
          {errors.description && (
            <span className="field-error">{errors.description}</span>
          )}
        </div>
      </div>

      <p className="form-note">
        Note: Every newly submitted complaint starts with status{' '}
        <strong>Pending</strong>.
      </p>

      <div className="form-actions">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={handleReset}
          disabled={isSubmitting}
        >
          Clear Form
        </button>
        <button
          type="submit"
          className="btn btn-primary"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Submitting...' : 'Submit Complaint'}
        </button>
      </div>
    </form>
  );
}

export default ComplaintForm;
