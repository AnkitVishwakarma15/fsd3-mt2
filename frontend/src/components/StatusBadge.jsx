function StatusBadge({ status }) {
  const variantMap = {
    Pending: 'badge-pending',
    'In Progress': 'badge-progress',
    Resolved: 'badge-resolved',
  };

  const badgeClass = variantMap[status] || 'badge-default';

  return <span className={`status-badge ${badgeClass}`}>{status}</span>;
}

export default StatusBadge;
