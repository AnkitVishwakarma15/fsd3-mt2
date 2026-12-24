const API_BASE_URL = (
  import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
).replace(/\/$/, '');

const handleResponse = async (response) => {
  let payload = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  if (!response.ok) {
    const errorMessage =
      payload?.errors?.join(', ') ||
      payload?.message ||
      `Request failed with status ${response.status}`;
    throw new Error(errorMessage);
  }

  return payload;
};

export const CATEGORIES = [
  'Classroom',
  'Laboratory',
  'Library',
  'Washroom',
  'Electricity',
  'Internet',
  'Other',
];

export const STATUSES = ['Pending', 'In Progress', 'Resolved'];

// GET /api/complaints (supports optional rollNumber, category, status filters)
export const getAllComplaints = async (filters = {}) => {
  const params = new URLSearchParams();
  if (filters.rollNumber && filters.rollNumber.trim() !== '') {
    params.append('rollNumber', filters.rollNumber.trim());
  }
  if (filters.category && filters.category !== 'All') {
    params.append('category', filters.category);
  }
  if (filters.status && filters.status !== 'All') {
    params.append('status', filters.status);
  }

  const query = params.toString();
  const url = `${API_BASE_URL}/complaints${query ? `?${query}` : ''}`;

  const response = await fetch(url);
  const result = await handleResponse(response);
  return result.data || [];
};

// GET /api/complaints/:id
export const getComplaintById = async (id) => {
  const response = await fetch(`${API_BASE_URL}/complaints/${id}`);
  const result = await handleResponse(response);
  return result.data;
};

// POST /api/complaints
export const createComplaint = async (complaintData) => {
  const response = await fetch(`${API_BASE_URL}/complaints`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(complaintData),
  });
  const result = await handleResponse(response);
  return result.data;
};

// PUT /api/complaints/:id
export const updateComplaint = async (id, updateData) => {
  const response = await fetch(`${API_BASE_URL}/complaints/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(updateData),
  });
  const result = await handleResponse(response);
  return result.data;
};

// DELETE /api/complaints/:id
export const deleteComplaint = async (id) => {
  const response = await fetch(`${API_BASE_URL}/complaints/${id}`, {
    method: 'DELETE',
  });
  return handleResponse(response);
};
