import React from 'react';
import './Statistics.css';

const Statistics = ({ stats }) => {
  const statCards = [
    {
      title: 'Total Leads',
      value: stats.totalLeads,
      icon: '📊',
      color: '#4f46e5'
    },
    {
      title: 'New Leads',
      value: stats.newLeads,
      icon: '🆕',
      color: '#3b82f6'
    },
    {
      title: 'Contacted',
      value: stats.contactedLeads,
      icon: '📞',
      color: '#f59e0b'
    },
    {
      title: 'Qualified',
      value: stats.qualifiedLeads,
      icon: '⭐',
      color: '#8b5cf6'
    },
    {
      title: 'Converted',
      value: stats.convertedLeads,
      icon: '✅',
      color: '#10b981'
    },
    {
      title: 'Conversion Rate',
      value: `${stats.conversionRate}%`,
      icon: '📈',
      color: '#06b6d4'
    }
  ];

  return (
    <div className="statistics">
      <div className="stats-grid">
        {statCards.map((stat, index) => (
          <div key={index} className="stat-card" style={{ borderTopColor: stat.color }}>
            <div className="stat-icon" style={{ backgroundColor: `${stat.color}20`, color: stat.color }}>
              {stat.icon}
            </div>
            <div className="stat-content">
              <p className="stat-title">{stat.title}</p>
              <h3 className="stat-value">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      {stats.leadsBySource && stats.leadsBySource.length > 0 && (
        <div className="card mt-3">
          <h3 className="mb-2">Leads by Source</h3>
          <div className="source-breakdown">
            {stats.leadsBySource.map((item, index) => (
              <div key={index} className="source-item">
                <span className="source-name">{item._id || 'Unknown'}</span>
                <span className="source-count badge badge-new">{item.count}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Statistics;
