import React from 'react';
import './LeadsList.css';

const LeadsList = ({ leads, loading, onSelectLead, onDeleteLead }) => {
  const getStatusBadgeClass = (status) => {
    return `badge badge-${status}`;
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="card">
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading leads...</p>
        </div>
      </div>
    );
  }

  if (leads.length === 0) {
    return (
      <div className="card">
        <div className="empty-state">
          <div className="empty-icon">📭</div>
          <h3>No leads found</h3>
          <p>Start by adding your first lead or adjust your filters</p>
        </div>
      </div>
    );
  }

  return (
    <div className="leads-list card">
      <div className="leads-header">
        <h2>All Leads ({leads.length})</h2>
      </div>
      
      <div className="table-responsive">
        <table className="leads-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Company</th>
              <th>Source</th>
              <th>Status</th>
              <th>Priority</th>
              <th>Created</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {leads.map((lead) => (
              <tr key={lead._id}>
                <td className="lead-name">{lead.name}</td>
                <td>{lead.email}</td>
                <td>{lead.company || '-'}</td>
                <td>
                  <span className="source-badge">{lead.source}</span>
                </td>
                <td>
                  <span className={getStatusBadgeClass(lead.status)}>
                    {lead.status}
                  </span>
                </td>
                <td>
                  <span className={`priority-badge priority-${lead.priority}`}>
                    {lead.priority}
                  </span>
                </td>
                <td className="text-sm text-muted">
                  {formatDate(lead.createdAt)}
                </td>
                <td>
                  <div className="action-buttons">
                    <button
                      className="btn-icon btn-view"
                      onClick={() => onSelectLead(lead)}
                      title="View details"
                    >
                      👁️
                    </button>
                    <button
                      className="btn-icon btn-delete"
                      onClick={() => onDeleteLead(lead._id)}
                      title="Delete lead"
                    >
                      🗑️
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LeadsList;
