import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Activity, Calendar, Users, Stethoscope, LogOut } from 'lucide-react';

const Dashboard = () => {
  const navigate = useNavigate();
  
  // LocalStorage se user info aur role nikalna
  const user = JSON.parse(localStorage.getItem('user'));
  const userRole = localStorage.getItem('userRole') || 'patient'; // Default to patient if not found

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('userRole');
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-12 flex justify-center items-start font-sans">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-64 bg-blue-600/5 -z-10 blur-3xl"></div>
      
      <div className="bg-white w-full max-w-5xl p-8 md:p-12 rounded-[3rem] shadow-xl shadow-blue-900/5 border border-slate-100">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start mb-12 gap-6">
          <div className="text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-800 tracking-tight">
              Hello, {user ? user.name : 'User'}! 👋
            </h1>
            <p className="text-slate-500 mt-3 text-lg font-medium">
              Welcome to your <span className="text-blue-600 capitalize">{userRole}</span> Dashboard
            </p>
          </div>
          
          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 bg-red-50 text-red-500 px-6 py-3 rounded-2xl font-bold hover:bg-red-100 transition-all active:scale-95 shadow-sm"
          >
            <LogOut size={20} />
            Logout
          </button>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Conditional Card: Patient gets Symptom Checker, Doctor gets Patient List */}
          {userRole === 'patient' ? (
            <div 
              onClick={() => navigate('/symptoms')}
              className="p-8 bg-gradient-to-br from-blue-50 to-white border border-blue-100 rounded-[2.5rem] cursor-pointer hover:shadow-xl hover:shadow-blue-600/10 hover:-translate-y-1 transition-all group"
            >
              <div className="bg-blue-600 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-blue-600/30 group-hover:scale-110 transition-transform">
                <Activity className="text-white" size={28} />
              </div>
              <h3 className="font-bold text-slate-800 text-2xl mb-2">AI Symptom Checker</h3>
              <p className="text-slate-500 leading-relaxed font-medium">Check your health status instantly using our advanced AI engine.</p>
            </div>
          ) : (
            <div 
              onClick={() => navigate('/patient-requests')}
              className="p-8 bg-gradient-to-br from-emerald-50 to-white border border-emerald-100 rounded-[2.5rem] cursor-pointer hover:shadow-xl hover:shadow-emerald-600/10 hover:-translate-y-1 transition-all group"
            >
              <div className="bg-emerald-600 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-emerald-600/30 group-hover:scale-110 transition-transform">
                <Users className="text-white" size={28} />
              </div>
              <h3 className="font-bold text-slate-800 text-2xl mb-2">Patient Requests</h3>
              <p className="text-slate-500 leading-relaxed font-medium">View and manage health reports submitted by your patients.</p>
            </div>
          )}

          {/* Appointments Card (Common for both) */}
          <div 
            onClick={() => navigate('/appointments')}
            className="p-8 bg-gradient-to-br from-indigo-50 to-white border border-indigo-100 rounded-[2.5rem] cursor-pointer hover:shadow-xl hover:shadow-indigo-600/10 hover:-translate-y-1 transition-all group"
          >
            <div className="bg-indigo-600 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-indigo-600/30 group-hover:scale-110 transition-transform">
              <Calendar className="text-white" size={28} />
            </div>
            <h3 className="font-bold text-slate-800 text-2xl mb-2">My Appointments</h3>
            <p className="text-slate-500 leading-relaxed font-medium">
              {userRole === 'doctor' ? 'Manage your daily schedule and consultations.' : 'Book and track your doctor consultations.'}
            </p>
          </div>

          {/* Extra Decorative Card for Doctor */}
          {userRole === 'doctor' && (
            <div className="p-8 bg-gradient-to-br from-slate-50 to-white border border-slate-100 rounded-[2.5rem] md:col-span-2 flex items-center gap-6">
               <div className="bg-slate-800 p-4 rounded-2xl">
                  <Stethoscope className="text-white" size={32} />
               </div>
               <div>
                  <h4 className="font-bold text-slate-800 text-xl">Medical Profile Verified</h4>
                  <p className="text-slate-500 font-medium">You have access to professional clinical tools.</p>
               </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default Dashboard;