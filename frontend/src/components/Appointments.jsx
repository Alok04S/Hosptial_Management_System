import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Calendar, Clock, User, Plus, X, ArrowLeft, CheckCircle2 } from 'lucide-react';

const Appointments = () => {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [doctors, setDoctors] = useState([]); // Database se aane waale doctors
  const [appointments, setAppointments] = useState([]);
  const user = JSON.parse(localStorage.getItem('user'));

  // 1. Database se Doctors fetch karna
  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const res = await axios.get('http://localhost:5001/api/auth/doctors'); // Yeh API banani padegi
        setDoctors(res.data);
      } catch (err) {
        console.error("Error fetching doctors", err);
      }
    };
    fetchDoctors();
    // Yahan appointments fetch karne ka logic bhi aayega
  }, []);

  const [formData, setFormData] = useState({
    doctorId: '',
    date: '',
    time: '',
    reason: ''
  });

  const handleBook = async (e) => {
    e.preventDefault();
    try {
      // Backend pe request bhejna
      await axios.post('http://localhost:5001/api/appointments/book', {
        patientId: user._id,
        doctorId: formData.doctorId,
        date: formData.date,
        time: formData.time,
        reason: formData.reason
      });
      
      alert("Request sent to Doctor! Check status in My Appointments.");
      setShowModal(false);
    } catch (err) {
      alert("Booking failed");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-12">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-10">
          <button onClick={() => navigate('/dashboard')} className="flex items-center gap-2 font-bold text-slate-600 hover:text-blue-600">
            <ArrowLeft size={20} /> Back
          </button>
          
          {/* Patient ko hi 'Book New' dikhega */}
          {localStorage.getItem('userRole') === 'patient' && (
            <button onClick={() => setShowModal(true)} className="bg-blue-600 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 shadow-lg">
              <Plus size={20} /> Book New
            </button>
          )}
        </div>

        <h2 className="text-4xl font-extrabold text-slate-800 mb-8">My Appointments</h2>
        
        {/* Appointments List (Yahan map chalega) */}
        <div className="grid gap-4">
           {/* Yahan aapka purana map logic rahega but data backend se aayega */}
           <p className="text-slate-500">Scheduled appointments will appear here after doctor approval.</p>
        </div>
      </div>

      {/* Booking Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex justify-center items-center p-4 z-50">
          <div className="bg-white p-8 rounded-[2.5rem] w-full max-w-md shadow-2xl relative">
            <button onClick={() => setShowModal(false)} className="absolute top-6 right-6 text-slate-400 bg-slate-100 p-2 rounded-xl"><X size={20} /></button>

            <h3 className="text-2xl font-bold text-slate-800 mb-6">Book Appointment</h3>

            <form onSubmit={handleBook} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Select Registered Doctor</label>
                <select 
                  required
                  className="w-full p-4 bg-slate-50 border border-transparent rounded-2xl outline-none focus:border-blue-600"
                  onChange={(e) => setFormData({...formData, doctorId: e.target.value})}
                >
                  <option value="">Choose a Doctor...</option>
                  {doctors.map(doc => (
                    <option key={doc._id} value={doc._id}>Dr. {doc.name} ({doc.specialization || 'General'})</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <input type="date" required className="p-4 bg-slate-50 rounded-2xl" onChange={(e) => setFormData({...formData, date: e.target.value})} />
                <input type="time" required className="p-4 bg-slate-50 rounded-2xl" onChange={(e) => setFormData({...formData, time: e.target.value})} />
              </div>

              <textarea 
                placeholder="Reason for visit" 
                className="w-full p-4 bg-slate-50 rounded-2xl outline-none"
                onChange={(e) => setFormData({...formData, reason: e.target.value})}
              />

              <button type="submit" className="w-full bg-blue-600 text-white font-bold py-4 rounded-2xl shadow-xl">
                Send Request to Doctor
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Appointments;