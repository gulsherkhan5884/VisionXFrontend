import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ThreatCard from '../../components/ThreatCard/ThreatCard';
import Sidebar from '../../components/Sidebar/Sidebar';
import './AllThreatsView.css';

const AllThreatsView = () => {
  const navigate = useNavigate();
  const [threats, setThreats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [totalThreats, setTotalThreats] = useState(0);
  const [page, setPage] = useState(1);
  const limit = 12;

  // Simulated threat data
  const dummyThreats = Array.from({ length: 25 }, (_, i) => ({
    _id: `threat-${i + 1}`,
    title: `Threat ${i + 1}`,
    description: `Description for threat ${i + 1}`,
    severity: ['Low', 'Medium', 'High'][i % 3],
    date: new Date().toISOString().split('T')[0],
  }));

  useEffect(() => {
    setLoading(true);
    const start = (page - 1) * limit;
    const end = start + limit;
    const pageThreats = dummyThreats.slice(start, end);

    setTimeout(() => {
      setThreats(pageThreats);
      setTotalThreats(dummyThreats.length);
      setLoading(false);
    }, 500); // Simulate network delay
  }, [page]);

  const totalPages = Math.ceil(totalThreats / limit) || 1;

  return (
    <div className="dashboard-container">
      <Sidebar />
      
      <div className="threats-view">
        <h2 className="dashboard-heading">Security Threat Reports</h2>
        
        <div className="threats-header">
          <div className="stats-card">
            <h3>Total Verified Threats</h3>
            <p className="stat-value">{totalThreats}</p>
          </div>
          
          <div className="pagination-controls">
            <button 
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1 || loading}
            >
              Previous
            </button>
            <span>Page {page} of {totalPages}</span>
            <button 
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              disabled={page === totalPages || loading || totalThreats === 0}
            >
              Next
            </button>
          </div>
        </div>

        {loading ? (
          <div className="loading-spinner">
            Loading threat reports...
          </div>
        ) : threats.length === 0 ? (
          <div className="no-threats">
            No verified threats found. Detected threats will appear here after verification.
          </div>
        ) : (
          <div className="threats-grid">
            {threats.map(threat => (
              <ThreatCard 
                key={threat._id} 
                threat={threat}
                onClick={() => navigate(`/threats/${threat._id}`)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AllThreatsView;
