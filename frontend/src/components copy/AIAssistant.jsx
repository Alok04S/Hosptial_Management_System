import React, { useState } from 'react';
import axios from 'axios';

const AIAssistant = () => {
    const [symptoms, setSymptoms] = useState('');
    const [result, setResult] = useState('');
    const [loading, setLoading] = useState(false);

    const handleAnalyze = async (e) => {
        if(e) e.preventDefault();
        
        console.log("Analysis start ho rha hai.....");
        if (!symptoms) return alert("Pehle symptoms toh likho bhai!");
        
        setLoading(true);
        setResult(''); // Purana result clear karne ke liye

        try {
            // DHAYAN DENA: URL ab 'analyze' wala use kar rahe hain jo humne backend mein banaya hai
            const res = await axios.post('http://localhost:5001/api/ai/analyze', { 
                symptoms: symptoms
            });
            
            setResult(res.data.analysis);
            console.log("AI Response received!");
        } catch (err) {
            console.error("Frontend Error:", err);
            setResult("AI thoda thak gaya hai, baad mein try karein. Check karo ki backend server chal raha hai ya nahi.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container" style={{ marginTop: '50px', maxWidth: '600px' }}>
            <div className="card p-4 shadow border-0 rounded-4">
                <h2 className="text-center mb-4">🤖 AI Health Assistant</h2>
                <p className="text-muted text-center">Apni pareshani niche likhein, AI aapko sahi advice suggest karega.</p>
                
                <textarea 
                    className="form-control mb-3"
                    rows="4"
                    style={{ borderRadius: '15px', padding: '15px' }}
                    placeholder="Example: Mujhe 2 din se tez bukhaar hai aur gale mein dard hai..."
                    value={symptoms}
                    onChange={(e) => setSymptoms(e.target.value)}
                ></textarea>

                <button 
                    className="btn btn-primary w-100 py-3 shadow-sm" 
                    style={{ borderRadius: '15px', fontWeight: 'bold' }}
                    onClick={handleAnalyze}
                    disabled={loading}
                >
                    {loading ? (
                        <span className="spinner-border spinner-border-sm me-2"></span>
                    ) : null}
                    {loading ? "AI Soch raha hai..." : "Analyze Symptoms"}
                </button>

                {result && (
                    <div className="mt-4 p-4 bg-white border rounded-4 shadow-sm animate__animated animate__fadeIn">
                        <h5 className="text-primary border-bottom pb-2">AI Ka Sujhaav:</h5>
                        <p className="mt-2" style={{ whiteSpace: 'pre-wrap', lineHeight: '1.6' }}>{result}</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AIAssistant;