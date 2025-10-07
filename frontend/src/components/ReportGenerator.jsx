import React, { useState } from 'react';

const ReportGenerator = ({ onGenerateReport, loading, disabled }) => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      onGenerateReport(email);
      setEmail(''); // Clear email after submission
    }
  };

  return (
    <div className="report-section">
      <h3>📄 Generate Report</h3>
      <p style={{ marginBottom: '1rem', color: '#495057' }}>
        Enter your email to download a detailed HTML report of your ROI analysis.
      </p>
      
      <form onSubmit={handleSubmit} className="report-input">
        <input
          type="email"
          placeholder="Enter your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          disabled={loading || disabled}
        />
        <button 
          type="submit"
          className="btn btn-success"
          disabled={loading || disabled || !email.trim()}
        >
          {loading && <span className="loading"></span>}
          {loading ? 'Generating...' : 'Download Report'}
        </button>
      </form>
      
      <div style={{ marginTop: '1rem', fontSize: '0.9rem', color: '#6c757d' }}>
        <p>📧 Your email will be used for lead capture and follow-up communications.</p>
        <p>📊 The report includes detailed calculations, charts, and recommendations.</p>
      </div>
    </div>
  );
};

export default ReportGenerator;
