import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, Mail, Activity, ArrowRight, UserCircle } from 'lucide-react';

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('patient');

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      // handleLogin ke andar
// Login.jsx handleLogin ke andar
const res = await axios.post('http://localhost:5001/api/auth/login', { email, password, role });

console.log("Full Backend Response:", res.data); 

if (res.data) {
    localStorage.setItem('token', res.data.token);
    
    // User object ko save karo
    const userObj = res.data.user || res.data; 
    localStorage.setItem('user', JSON.stringify(userObj));

    // ID nikalne ka fail-safe tarika
    const finalId = userObj._id || userObj.id || res.data._id;

    if (finalId) {
        // Login.jsx handleLogin ke andar
localStorage.setItem('userRole', role); // Jo user ne dropdown se select kiya
console.log("Navigating as:", role);
navigate('/dashboard'); 
    } else {
        alert("Backend did not send an ID!");
    }
}// <--- Ye bracket missing tha tumhare code mein
    } catch (err) {
      console.error("Login Error Details:", err.response?.data);
      alert(err.response?.data?.msg || "Login Failed. Please check your credentials.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 font-sans">
      <div className="absolute top-0 left-0 w-full h-32 bg-blue-600/10 -z-10 blur-3xl"></div>
      
      <div className="max-w-md w-full bg-white rounded-[2.5rem] shadow-2xl shadow-blue-600/5 border border-slate-100 p-10">
        <div className="flex flex-col items-center mb-8">
          <div className="bg-blue-600 p-4 rounded-2xl shadow-lg shadow-blue-600/30 mb-4">
            <Activity className="text-white" size={32} />
          </div>
          <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight">MediConnect</h2>
          <p className="text-slate-500 mt-2 font-medium">Your AI Health Assistant</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div className="relative group">
            <UserCircle className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <select 
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-transparent rounded-2xl focus:bg-white focus:border-blue-600 outline-none transition-all appearance-none cursor-pointer"
            >
              <option value="patient">Login as Patient</option>
              <option value="doctor">Login as Doctor</option>
            </select>
          </div>

          <div className="relative group">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
              type="email" 
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-transparent rounded-2xl focus:bg-white focus:border-blue-600 outline-none"
              required
            />
          </div>

          <div className="relative group">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
              type="password" 
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-transparent rounded-2xl focus:bg-white focus:border-blue-600 outline-none"
              required
            />
          </div>

          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl shadow-xl flex items-center justify-center gap-2 transition-all transform hover:-translate-y-1 active:scale-95">
            Sign In
            <ArrowRight size={20} />
          </button>
        </form>

        <div className="mt-8 pt-8 border-t border-slate-100 text-center">
          <p className="text-slate-500 font-medium">
            Don't have an account? 
            <Link to="/register" className="text-blue-600 font-bold ml-1 hover:underline">Register Now</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;