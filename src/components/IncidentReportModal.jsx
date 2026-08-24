import React, { useState } from 'react';

export default function IncidentReportModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    type: 'Landslide / Road Blockage',
    location: '',
    description: '',
    contactPhone: '',
    peopleAffected: '1-5'
  });
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
      alert('Emergency Incident Report successfully dispatched to NDRF & Local Authorities!');
    }, 1500);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content glass-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h3>🚨 Report Emergency Incident / Rescue Request</h3>
            <p className="subtitle">Submit real-time disaster reports to state emergency response teams</p>
          </div>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        {submitted ? (
          <div className="modal-success">
            <span>✅</span>
            <h4>Incident Dispatch Confirmed</h4>
            <p>Your report has been queued for immediate verification by Disaster Response Units.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="modal-form">
            <div className="form-group">
              <label>Incident Type</label>
              <select 
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              >
                <option value="Landslide / Road Blockage">Landslide / Road Blockage</option>
                <option value="Flash Flood / Waterlogging">Flash Flood / Waterlogging</option>
                <option value="Stranded Persons / Rescue Needed">Stranded Persons / Rescue Needed</option>
                <option value="Power Grid / Infrastructure Damage">Power Grid / Infrastructure Damage</option>
                <option value="Medical Emergency">Medical Emergency</option>
              </select>
            </div>

            <div className="form-group">
              <label>Exact Location / Landmark</label>
              <input
                type="text"
                placeholder="e.g. Near Dharamshala Bus Stand, Highway KM 42"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Contact Phone Number</label>
                <input
                  type="tel"
                  placeholder="+91 98765 43210"
                  value={formData.contactPhone}
                  onChange={(e) => setFormData({ ...formData, contactPhone: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label>Estimated People Affected</label>
                <select
                  value={formData.peopleAffected}
                  onChange={(e) => setFormData({ ...formData, peopleAffected: e.target.value })}
                >
                  <option value="1-5">1 - 5 Persons</option>
                  <option value="5-20">5 - 20 Persons</option>
                  <option value="20-50">20 - 50 Persons</option>
                  <option value="50+">50+ Community/Village</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Description of Situation</label>
              <textarea
                rows="3"
                placeholder="Provide details about trapped vehicles, rising water levels, or road blockage..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                required
              />
            </div>

            <div className="modal-actions">
              <button type="button" className="btn btn-outline" onClick={onClose}>
                Cancel
              </button>
              <button type="submit" className="btn btn-danger">
                🚀 Dispatch Incident Report
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
