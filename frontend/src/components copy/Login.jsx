import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, Mail, Activity, ArrowRight, UserCircle } from 'lucide-react';

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('patient'); // Default role 'patient'

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      // Backend ko email, password aur role bhej rahe hain
      const res = await axios.post('http://localhost:5001/api/auth/login', { 
        email : email, 
        password : password,
        role 
      });
      
      // 1. Token aur User Info save karein
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user)); 
      
      // 2. Role ko alag se save karein taaki dashboard pe identify kar sakein
      localStorage.setItem('userRole', role); 

      console.log(`${role} Login Successful`);

      // 3. Move to Dashboard
      navigate('/dashboard'); 
      
    } catch (err) {
      alert(err.response?.data?.msg || "Login Failed. Please check your credentials.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 font-sans">
      <div className="absolute top-0 left-0 w-full h-32 bg-blue-600/10 -z-10 blur-3xl"></div>
      
      <div className="max-w-md w-full bg-white rounded-[2.5rem] shadow-2xl shadow-blue-600/5 border border-slate-100 p-10">
        {/* Logo & Header */}
        <div className="flex flex-col items-center mb-8">
          <div className="bg-blue-600 p-4 rounded-2xl shadow-lg shadow-blue-600/30 mb-4">
            <Activity className="text-white" size={32} />
          </div>
          <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight">MediConnect</h2>
          <p className="text-slate-500 mt-2 font-medium">Your AI Health Assistant</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          {/* Role Selection Dropdown */}
          <div className="relative group">
            <UserCircle className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={20} />
            <select 
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-transparent rounded-2xl focus:bg-white focus:border-blue-600 focus:ring-4 focus:ring-blue-600/5 outline-none transition-all appearance-none text-slate-700 font-medium cursor-pointer"
            >
              <option value="patient">Login as Patient</option>
              <option value="doctor">Login as Doctor</option>
            </select>
          </div>

          {/* Email Input */}
          <div className="relative group">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={20} />
            <input 
              type="email" 
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-transparent rounded-2xl focus:bg-white focus:border-blue-600 focus:ring-4 focus:ring-blue-600/5 outline-none transition-all"
              required
            />
          </div>

          {/* Password Input */}
          <div className="relative group">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={20} />
            <input 
              type="password" 
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-transparent rounded-2xl focus:bg-white focus:border-blue-600 focus:ring-4 focus:ring-blue-600/5 outline-none transition-all"
              required
            />
          </div>

          {/* Submit Button */}
          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl shadow-xl shadow-blue-600/20 flex items-center justify-center gap-2 transition-all transform hover:-translate-y-1 active:scale-95">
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