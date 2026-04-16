import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const SymptomChecker = () => {
  const navigate = useNavigate();
  const [symptoms, setSymptoms] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAnalyze = () => {
    if (!symptoms.trim()) {
      alert("Please describe your symptoms!");
      return;
    }
    
    setLoading(true);
    // Dummy AI logic - Isse hum baad mein Gemini API se connect karenge
    setTimeout(() => {
      setResult("AI Suggestion: Based on your symptoms, it could be a viral fever or common cold. Please stay hydrated and consult a doctor if it persists.");
      setLoading(false);
    }, 1500);
  };

  return (
    <div style={{ padding: '40px', background: '#f8fafc', minHeight: '100 screen', fontFamily: 'sans-serif' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        
        <button 
          onClick={() => navigate('/dashboard')}
          style={{ marginBottom: '20px', cursor: 'pointer', border: 'none', background: 'none', color: '#2563eb', fontWeight: 'bold' }}
        >
          ← Back to Dashboard
        </button>

        <div style={{ background: 'white', padding: '30px', borderRadius: '24px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
          <h2 style={{ color: '#1e293b', marginBottom: '10px' }}>AI Symptom Checker</h2>
          <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '20px' }}>Describe how you are feeling in detail.</p>
          
          <textarea 
            style={{ width: '100%', padding: '15px', borderRadius: '12px', border: '1px solid #e2e8f0', minHeight: '150px', marginBottom: '15px', boxSizing: 'border-box', outline: 'none' }}
            placeholder="e.g. I have a headache and I am feeling cold..."
            value={symptoms}
            onChange={(e) => setSymptoms(e.target.value)}
          />

          <button 
            onClick={handleAnalyze}
            disabled={loading}
            style={{ width: '100%', padding: '15px', borderRadius: '12px', border: 'none', background: loading ? '#cbd5e1' : '#2563eb', color: 'white', fontWeight: 'bold', cursor: 'pointer', fontSize: '16px' }}
          >
            {loading ? "Analyzing..." : "Analyze Symptoms"}
          </button>

          {result && (
            <div style={{ marginTop: '30px', padding: '20px', background: '#eff6ff', borderRadius: '16px', border: '1px solid #dbeafe', color: '#1e40af' }}>
              <strong style={{ display: 'block', marginBottom: '10px' }}>AI Insights:</strong>
              <p style={{ lineHeight: '1.5', margin: 0 }}>{result}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SymptomChecker;