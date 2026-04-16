import React, { useState, useEffect } from 'react';
import axios from 'axios';

const DoctorBooking = ({ doctorId, doctorName }) => {
    const [bookingData, setBookingData] = useState({
        date: '',
        time: '',
        reason: ''
    });
    const [loading, setLoading] = useState(false);

    const handleBook = async () => {
        const userId = localStorage.getItem('userId'); // Login wala ID
        
        if (!userId) {
            alert("Bhai, pehle login toh kar lo!");
            return;
        }

        if (!bookingData.date || !bookingData.time) {
            alert("Date aur Time select karna zaroori hai.");
            return;
        }

        setLoading(true);
        try {
            const payload = {
                patientId: userId,           // Missing ID ab yahan se jayegi
                doctorId: doctorId,         // Prop se aayegi
                date: bookingData.date,
                time: bookingData.time,
                reason: bookingData.reason
            };

            const res = await axios.post('http://localhost:5001/api/appointments/book', payload);
            
            if (res.data.success || res.data.msg === "Appointment Requested!") {
                alert("✅ Booking Successful!");
            }
        } catch (err) {
            console.error("Booking Error:", err);
            alert("❌ Booking Failed: " + (err.response?.data?.msg || "Server Error"));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ padding: '20px', background: '#fff', borderRadius: '15px', border: '1px solid #e2e8f0' }}>
            <h3>Book Appointment with Dr. {doctorName}</h3>
            
            <input 
                type="date" 
                style={{ width: '100%', padding: '10px', marginBottom: '10px' }}
                onChange={(e) => setBookingData({...bookingData, date: e.target.value})}
            />
            
            <input 
                type="time" 
                style={{ width: '100%', padding: '10px', marginBottom: '10px' }}
                onChange={(e) => setBookingData({...bookingData, time: e.target.value})}
            />

            <textarea 
                placeholder="Reason for visit"
                style={{ width: '100%', padding: '10px', marginBottom: '10px' }}
                onChange={(e) => setBookingData({...bookingData, reason: e.target.value})}
            />

            <button 
                onClick={handleBook}
                disabled={loading}
                style={{ 
                    width: '100%', 
                    padding: '12px', 
                    background: '#2563eb', 
                    color: '#fff', 
                    border: 'none', 
                    borderRadius: '8px',
                    cursor: 'pointer' 
                }}
            >
                {loading ? "Processing..." : "Confirm Booking"}
            </button>
        </div>
    );
};

export default DoctorBooking;