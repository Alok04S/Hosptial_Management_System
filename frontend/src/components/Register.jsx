import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, Mail, User, Activity, ArrowRight, UserCircle } from 'lucide-react';

const Register = () => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('patient'); // Default role 'patient'
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
        // Sahi tarika: URL ke baad seedha data object pass karo
        const res = await axios.post('http://localhost:5001/api/auth/register', {
            name: name,
            email: email,
            password: password,
            role: role
        });

        console.log("Registration Response:", res.data);
        alert("✅ Registration Successful! Ab login karein.");
        navigate('/login'); // Success ke baad login page par bhej dega

    } catch (err) {
        // Backend se aane wala message dikhayega (e.g., User already exists)
        const errorMsg = err.response?.data?.msg || "Registration fail ho gaya!";
        console.error("Register Error:", errorMsg);
        alert(errorMsg);
    } finally {
        setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 font-sans">
      <div className="absolute top-0 right-0 w-full h-32 bg-blue-600/10 -z-10 blur-3xl"></div>
      
      <div className="max-w-md w-full bg-white rounded-[2.5rem] shadow-2xl shadow-blue-600/5 border border-slate-100 p-10">
        <div className="flex flex-col items-center mb-8">
          <div className="bg-blue-600 p-4 rounded-2xl shadow-lg shadow-blue-600/30 mb-4">
            <Activity className="text-white" size={32} />
          </div>
          <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight">Join MediConnect</h2>
          <p className="text-slate-500 mt-2 font-medium">Create your health account</p>
        </div>

        <form onSubmit={handleRegister} className="space-y-4">
          
          {/* Role Selection */}
          <div className="relative group">
            <UserCircle className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={20} />
            <select 
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-transparent rounded-2xl focus:bg-white focus:border-blue-600 focus:ring-4 focus:ring-blue-600/5 outline-none transition-all appearance-none text-slate-700 font-medium cursor-pointer"
            >
              <option value="patient">I am a Patient</option>
              <option value="doctor">I am a Doctor</option>
            </select>
          </div>

          {/* Name Input */}
          <div className="relative group">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={20} />
            <input 
              type="text" 
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-transparent rounded-2xl focus:bg-white focus:border-blue-600 focus:ring-4 focus:ring-blue-600/5 outline-none transition-all"
              required
            />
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
              placeholder="Create Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-transparent rounded-2xl focus:bg-white focus:border-blue-600 focus:ring-4 focus:ring-blue-600/5 outline-none transition-all"
              required
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl shadow-xl shadow-blue-600/20 flex items-center justify-center gap-2 transition-all transform hover:-translate-y-1 active:scale-95 mt-4 disabled:bg-blue-400"
          >
            {loading ? "Creating Account..." : "Create Account"}
            {!loading && <ArrowRight size={20} />}
          </button>
        </form>

        <div className="mt-8 pt-8 border-t border-slate-100 text-center">
          <p className="text-slate-500 font-medium">
            Already have an account? 
            <Link to="/login" className="text-blue-600 font-bold ml-1 hover:underline">Login Here</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;