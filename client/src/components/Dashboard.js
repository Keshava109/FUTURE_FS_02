import React, { useState, useEffect } from 'react';
import { leadsAPI } from '../api';
import { toast } from 'react-toastify';
import Navbar from './Navbar';
import LeadsList from './LeadsList';
import LeadForm from './LeadForm';
import LeadDetails from './LeadDetails';
import Statistics from './Statistics';
import './Dashboard.css';

const Dashboard = () => {
  const [leads, setLeads] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [selectedLead, setSelectedLead] = useState(null);
  const [filters, setFilters] = useState({
    status: '',
    source: '',
    search: ''
  });

  useEffect(() => {
    fetchLeads();
    fetchStats();
  }, [filters]);

  const fetchLeads = async () => {
    try {
      setLoading(true);
      const response = await leadsAPI.getAll(filters);
      setLeads(response.data);
    } catch (error) {
      toast.error('Failed to fetch leads');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await leadsAPI.getStats();
      setStats(response.data);
    } catch (error) {
      console.error('Failed to fetch stats:', error);
    }
  };

  const handleCreateLead = async (leadData) => {
    try {
      await leadsAPI.create(leadData);
      toast.success('Lead created successfully!');
      setShowForm(false);
      fetchLeads();
      fetchStats();
    } catch (error) {
      toast.error('Failed to create lead');
      console.error(error);
    }
  };

  const handleUpdateLead = async (id, leadData) => {
    try {
      await leadsAPI.update(id, leadData);
      toast.success('Lead updated successfully!');
      setSelectedLead(null);
      fetchLeads();
      fetchStats();
    } catch (error) {
      toast.error('Failed to update lead');
      console.error(error);
    }
  };

  const handleDeleteLead = async (id) => {
    if (window.confirm('Are you sure you want to delete this lead?')) {
      try {
        await leadsAPI.delete(id);
        toast.success('Lead deleted successfully!');
        setSelectedLead(null);
        fetchLeads();
        fetchStats();
      } catch (error) {
        toast.error('Failed to delete lead');
        console.error(error);
      }
    }
  };

  const handleFilterChange = (name, value) => {
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="dashboard">
      <Navbar />
      
      <div className="dashboard-container">
        <div className="dashboard-header">
          <div>
            <h1>Lead Management Dashboard</h1>
            <p className="text-muted">Manage and track your business leads</p>
          </div>
          <button 
            className="btn btn-primary"
            onClick={() => setShowForm(true)}
          >
            ➕ Add New Lead
          </button>
        </div>

        {stats && <Statistics stats={stats} />}

        <div className="dashboard-content">
          <div className="filters-section card">
            <h3 className="mb-2">Filters</h3>
            <div className="filters-grid">
              <div className="form-group">
                <label className="form-label">Search</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search by name, email, company..."
                  value={filters.search}
                  onChange={(e) => handleFilterChange('search', e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Status</label>
                <select
                  className="form-control"
                  value={filters.status}
                  onChange={(e) => handleFilterChange('status', e.target.value)}
                >
                  <option value="">All Statuses</option>
                  <option value="new">New</option>
                  <option value="contacted">Contacted</option>
                  <option value="qualified">Qualified</option>
                  <option value="converted">Converted</option>
                  <option value="lost">Lost</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Source</label>
                <select
                  className="form-control"
                  value={filters.source}
                  onChange={(e) => handleFilterChange('source', e.target.value)}
                >
                  <option value="">All Sources</option>
                  <option value="Website">Website</option>
                  <option value="Referral">Referral</option>
                  <option value="Social Media">Social Media</option>
                  <option value="Advertisement">Advertisement</option>
                  <option value="Cold Call">Cold Call</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>
          </div>

          <LeadsList
            leads={leads}
            loading={loading}
            onSelectLead={setSelectedLead}
            onDeleteLead={handleDeleteLead}
          />
        </div>
      </div>

      {showForm && (
        <LeadForm
          onClose={() => setShowForm(false)}
          onSubmit={handleCreateLead}
        />
      )}

      {selectedLead && (
        <LeadDetails
          lead={selectedLead}
          onClose={() => setSelectedLead(null)}
          onUpdate={handleUpdateLead}
          onDelete={handleDeleteLead}
        />
      )}
    </div>
  );
};

export default Dashboard;
