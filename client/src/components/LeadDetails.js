import React, { useState } from 'react';
import { leadsAPI } from '../api';
import { toast } from 'react-toastify';
import './LeadDetails.css';

const LeadDetails = ({ lead, onClose, onUpdate, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    status: lead.status,
    priority: lead.priority,
    estimatedValue: lead.estimatedValue
  });
  const [noteContent, setNoteContent] = useState('');

  const handleEditChange = (e) => {
    setEditData({
      ...editData,
      [e.target.name]: e.target.value
    });
  };

  const handleUpdate = async () => {
    await onUpdate(lead._id, editData);
    setIsEditing(false);
  };

  const handleAddNote = async () => {
    if (!noteContent.trim()) {
      toast.warning('Please enter a note');
      return;
    }

    try {
      await leadsAPI.addNote(lead._id, { content: noteContent });
      toast.success('Note added successfully');
      setNoteContent('');
      // Refresh lead data
      const response = await leadsAPI.getById(lead._id);
      Object.assign(lead, response.data);
    } catch (error) {
      toast.error('Failed to add note');
    }
  };

  const handleDeleteNote = async (noteId) => {
    try {
      await leadsAPI.deleteNote(lead._id, noteId);
      toast.success('Note deleted');
      // Refresh lead data
      const response = await leadsAPI.getById(lead._id);
      Object.assign(lead, response.data);
    } catch (error) {
      toast.error('Failed to delete note');
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content lead-details" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2>{lead.name}</h2>
            <p className="text-muted">{lead.email}</p>
          </div>
          <button className="close-button" onClick={onClose}>✕</button>
        </div>

        <div className="lead-details-body">
          <div className="details-section">
            <h3>Lead Information</h3>
            <div className="details-grid">
              <div className="detail-item">
                <span className="detail-label">Email:</span>
                <span className="detail-value">{lead.email}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Phone:</span>
                <span className="detail-value">{lead.phone || 'N/A'}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Company:</span>
                <span className="detail-value">{lead.company || 'N/A'}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Source:</span>
                <span className="detail-value">{lead.source}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Created:</span>
                <span className="detail-value">{formatDate(lead.createdAt)}</span>
              </div>
              {lead.lastContactedAt && (
                <div className="detail-item">
                  <span className="detail-label">Last Contacted:</span>
                  <span className="detail-value">{formatDate(lead.lastContactedAt)}</span>
                </div>
              )}
            </div>

            {lead.message && (
              <div className="message-box">
                <h4>Initial Message</h4>
                <p>{lead.message}</p>
              </div>
            )}
          </div>

          <div className="details-section">
            <div className="section-header">
              <h3>Lead Status</h3>
              {!isEditing && (
                <button className="btn btn-outline btn-sm" onClick={() => setIsEditing(true)}>
                  ✏️ Edit
                </button>
              )}
            </div>

            {isEditing ? (
              <div className="edit-form">
                <div className="form-group">
                  <label className="form-label">Status</label>
                  <select
                    name="status"
                    className="form-control"
                    value={editData.status}
                    onChange={handleEditChange}
                  >
                    <option value="new">New</option>
                    <option value="contacted">Contacted</option>
                    <option value="qualified">Qualified</option>
                    <option value="converted">Converted</option>
                    <option value="lost">Lost</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Priority</label>
                  <select
                    name="priority"
                    className="form-control"
                    value={editData.priority}
                    onChange={handleEditChange}
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Estimated Value ($)</label>
                  <input
                    type="number"
                    name="estimatedValue"
                    className="form-control"
                    value={editData.estimatedValue}
                    onChange={handleEditChange}
                  />
                </div>

                <div className="edit-actions">
                  <button className="btn btn-outline" onClick={() => setIsEditing(false)}>
                    Cancel
                  </button>
                  <button className="btn btn-primary" onClick={handleUpdate}>
                    Save Changes
                  </button>
                </div>
              </div>
            ) : (
              <div className="status-display">
                <div className="status-item">
                  <span className="status-label">Status:</span>
                  <span className={`badge badge-${lead.status}`}>{lead.status}</span>
                </div>
                <div className="status-item">
                  <span className="status-label">Priority:</span>
                  <span className={`priority-badge priority-${lead.priority}`}>{lead.priority}</span>
                </div>
                <div className="status-item">
                  <span className="status-label">Estimated Value:</span>
                  <span className="value-display">${lead.estimatedValue.toLocaleString()}</span>
                </div>
              </div>
            )}
          </div>

          <div className="details-section">
            <h3>Follow-up Notes</h3>
            
            <div className="note-input">
              <textarea
                className="form-control"
                placeholder="Add a follow-up note..."
                value={noteContent}
                onChange={(e) => setNoteContent(e.target.value)}
                rows="3"
              />
              <button className="btn btn-primary btn-sm mt-2" onClick={handleAddNote}>
                Add Note
              </button>
            </div>

            <div className="notes-list">
              {lead.notes && lead.notes.length > 0 ? (
                lead.notes.map((note) => (
                  <div key={note._id} className="note-item">
                    <div className="note-header">
                      <span className="note-author">{note.createdBy}</span>
                      <div>
                        <span className="note-date">{formatDate(note.createdAt)}</span>
                        <button
                          className="btn-icon"
                          onClick={() => handleDeleteNote(note._id)}
                          title="Delete note"
                        >
                          🗑️
                        </button>
                      </div>
                    </div>
                    <p className="note-content">{note.content}</p>
                  </div>
                ))
              ) : (
                <p className="text-muted text-center">No notes yet. Add your first note above.</p>
              )}
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-danger" onClick={() => onDelete(lead._id)}>
            Delete Lead
          </button>
          <button className="btn btn-outline" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default LeadDetails;
