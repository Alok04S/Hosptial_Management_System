import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { jsPDF } from "jspdf";
import axios from 'axios';
import ReactMarkdown from 'react-markdown'; // Taki UI par sundar dikhe
import { generateInvoice } from './InvoiceGenerator';

const SymptomChecker = () => {
  const navigate = useNavigate();
  const [symptoms, setSymptoms] = useState(""); 
  const [result, setResult] = useState("");     
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!symptoms.trim()) {
      alert("Please describe your symptoms first!");
      return;
    }

    setLoading(true);
    setResult(""); 
    try {
      const response = await axios.post('http://localhost:5001/api/ai/analyze', {
        symptoms: symptoms
      });

      if (response.data && response.data.analysis) {
        setResult(response.data.analysis);
      } else {
        setResult("AI could not generate a response. Please try again.");
      }
    } catch (err) {
      console.error("Axios Error:", err);
      setResult("Error: Backend connection failed. Check if server is running.");
    } finally {
      setLoading(false);
    }
  };

  const downloadReport = () => {
    const doc = new jsPDF();
    
    // Cleanup function: PDF se saare * aur # hatane ke liye
    const cleanText = (text) => {
      return text
        .replace(/[#*]/g, "") // Saare Markdown symbols remove karega
        .replace(/\n\s*\n/g, "\n"); // Extra spacing theek karega
    };

    doc.setFontSize(22);
    doc.setTextColor(37, 99, 235);
    doc.text("MediConnect AI - Health Report", 20, 20);

    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text(`Generated on: ${new Date().toLocaleString()}`, 20, 30);
    doc.line(20, 35, 190, 35);

    doc.setFontSize(14);
    doc.setTextColor(0);
    doc.text("Symptoms:", 20, 50);
    doc.setFontSize(12);
    const splitSymptoms = doc.splitTextToSize(cleanText(symptoms), 170);
    doc.text(splitSymptoms, 20, 60);

    doc.setFontSize(14);
    doc.text("AI Analysis:", 20, 90);
    doc.setFontSize(12);
    const splitResult = doc.splitTextToSize(cleanText(result), 170);
    doc.text(splitResult, 20, 100);

    doc.save("MediConnect_Report.pdf");
  };

const handleOrder = async () => {
    const userId = localStorage.getItem('userId');
    
    if (!userId || userId === "undefined") {
        alert("Bhai, login session expire ho gaya. Phir se login karo.");
        return;
    }

    const orderData = {
        patient: userId, // Backend 'patient' hi mang raha hai
        medicines: result,
        amount: 500
    };

    try {
        await axios.post('http://localhost:5001/api/orders/place', orderData);
        alert("✅ Order Placed Successfully!");
    } catch (err) {
        console.error("Order Error:", err.response?.data);
        alert("Order Failed: " + (err.response?.data?.message || "Server Error"));
    }
};

  return (
    <div style={{ padding: '40px', background: '#f8fafc', minHeight: '100vh', fontFamily: 'sans-serif' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        
        <button 
          onClick={() => navigate('/dashboard')}
          style={{ marginBottom: '20px', cursor: 'pointer', border: 'none', background: 'none', color: '#2563eb', fontWeight: 'bold' }}
        >
          ← Back to Dashboard
        </button>

        <div style={{ background: 'white', padding: '30px', borderRadius: '24px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
          <h2 style={{ color: '#1e293b', marginBottom: '10px' }}>🤖 MediConnect AI</h2>
          <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '20px' }}>Our AI will analyze your symptoms and provide guidance.</p>
          
          <textarea 
            style={{ width: '100%', padding: '15px', borderRadius: '12px', border: '1px solid #e2e8f0', minHeight: '150px', marginBottom: '15px', boxSizing: 'border-box', outline: 'none', fontSize: '16px' }}
            placeholder="Describe your symptoms (e.g., stomach pain, headache)..."
            value={symptoms}
            onChange={(e) => setSymptoms(e.target.value)}
          />

          <button 
            onClick={handleAnalyze}
            disabled={loading}
            style={{ width: '100%', padding: '15px', borderRadius: '12px', border: 'none', background: loading ? '#cbd5e1' : '#2563eb', color: 'white', fontWeight: 'bold', cursor: 'pointer', fontSize: '16px' }}
          >
            {loading ? "AI is thinking..." : "Analyze Symptoms"}
          </button>

          {result && (
            <div style={{ marginTop: '30px', padding: '20px', background: '#eff6ff', borderRadius: '16px', border: '1px solid #dbeafe' }}>
              <strong style={{ display: 'block', marginBottom: '10px', fontSize: '18px', color: '#1e40af' }}>AI Analysis:</strong>
              
              {/* ReactMarkdown symbols ko Bold/List mein convert kar dega UI par */}
              <div style={{ color: '#1e40af', lineHeight: '1.6', marginBottom: '20px' }}>
                <ReactMarkdown>{result}</ReactMarkdown>
              </div>
              
              <button 
                onClick={downloadReport}
                style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '2px solid #2563eb', background: 'white', color: '#2563eb', fontWeight: 'bold', cursor: 'pointer' }}
              >
                📥 Download Health Report (PDF)
              </button>
            </div>
          )}
          {result && (
    <div style={{ marginTop: '20px' }}>
        <button 
            onClick={handleOrder}
            style={{ 
                width: '100%', 
                padding: '15px', 
                borderRadius: '12px', 
                background: '#10b981', // Green color for Order
                color: 'white', 
                fontWeight: 'bold', 
                cursor: 'pointer',
                marginBottom: '10px'
            }}
        >
            🛒 Order & Get Invoice
        </button>
    </div>
)}
        </div>
      </div>
    </div>
  );
};

export default SymptomChecker;