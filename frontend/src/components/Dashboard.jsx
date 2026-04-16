import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  User, 
  LogOut, 
  Stethoscope, 
  ClipboardList, 
  MessageSquare, 
  Activity,
  ShoppingBag,
  Users
} from 'lucide-react';
import OrderList from './OrderList'; // Jo humne pehle banaya tha

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [role, setRole] = useState('');

  useEffect(() => {
    // LocalStorage se data nikalna
    const storedUser = JSON.parse(localStorage.getItem('user'));
    const storedRole = localStorage.getItem('userRole');

    if (!storedUser) {
      navigate('/login');
    } else {
      setUser(storedUser);
      setRole(storedRole || storedUser.role);
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  if (!user) return <div className="p-10 text-center">Loading Dashboard...</div>;

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      {/* --- Sidebar / Header --- */}
      <nav className="bg-white shadow-sm border-b px-8 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2 text-blue-600 font-bold text-xl">
          <Activity size={28} />
          <span>MediConnect {role === 'doctor' ? 'Pro' : 'AI'}</span>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-slate-800">{user.name}</p>
            <p className="text-xs text-slate-500 capitalize">{role}</p>
          </div>
          <button 
            onClick={handleLogout}
            className="p-2 hover:bg-red-50 text-red-500 rounded-full transition-colors"
            title="Logout"
          >
            <LogOut size={22} />
          </button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto p-8">
        <header className="mb-10">
          <h1 className="text-3xl font-extrabold text-slate-800">
            Welcome back, {role === 'doctor' ? 'Dr.' : ''} {user.name.split(' ')[0]}!
          </h1>
          <p className="text-slate-500 mt-1">Here is what's happening with your health profile today.</p>
        </header>

        {/* --- ROLE BASED VIEW --- */}
        {role === 'doctor' ? (
          /* DOCTOR VIEW */
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <DashboardCard 
              icon={<Users className="text-blue-600" />} 
              title="Today's Appointments" 
              desc="View and manage your patient queue."
              onClick={() => navigate('/appointments')}
            />
            <DashboardCard 
              icon={<ClipboardList className="text-purple-600" />} 
              title="Patient Records" 
              desc="Access medical histories and reports."
              onClick={() => alert("Feature coming soon!")}
            />
            <DashboardCard 
              icon={<MessageSquare className="text-emerald-600" />} 
              title="Consultations" 
              desc="Start a video or chat session."
              onClick={() => navigate('/ai-assistant')}
            />
          </div>
        ) : (
          /* PATIENT VIEW */
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <DashboardCard 
                icon={<Stethoscope className="text-blue-600" />} 
                title="AI Symptom Checker" 
                desc="Analyze your symptoms and get guidance."
                onClick={() => navigate('/symptoms')}
              />
              <DashboardCard 
                icon={<ClipboardList className="text-purple-600" />} 
                title="Book Appointment" 
                desc="Find and book the best doctors near you."
                onClick={() => navigate('/appointments')}
              />
              <DashboardCard 
                icon={<ShoppingBag className="text-orange-600" />} 
                title="Pharmacy Orders" 
                desc="Order medicines from your last report."
                onClick={() => navigate('/symptoms')} 
              />
            </div>

            {/* Patient ki Order History yahan dikhegi */}
            <div className="mt-10">
               <OrderList />
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

// Reusable Card Component
const DashboardCard = ({ icon, title, desc, onClick }) => (
  <div 
    onClick={onClick}
    className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all cursor-pointer group"
  >
    <div className="bg-slate-50 w-12 h-12 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-blue-50 transition-colors">
      {icon}
    </div>
    <h3 className="text-lg font-bold text-slate-800">{title}</h3>
    <p className="text-sm text-slate-500 mt-2">{desc}</p>
  </div>
);

export default Dashboard;