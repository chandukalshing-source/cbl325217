
import React, { useState, useEffect } from 'react';
import { User, UserRole, WorkPost } from '../types';
import { Card, Button } from '../components/UI';
import { PostJob } from './PostJob';
import { VehicleListings } from './VehicleListings';
import { WorkListings } from './WorkListings';
import { AddVehicle } from './AddVehicle';
import { db } from '../services/mockFirestore';

export const Dashboard: React.FC<{ user: User; onLogout: () => void }> = ({ user, onLogout }) => {
  const [view, setView] = useState<'home' | 'post-job' | 'vehicle-listings' | 'add-vehicle' | 'work-listings'>('home');
  const [showSuccess, setShowSuccess] = useState(false);
  const [isAvailable, setIsAvailable] = useState(true);
  const [updatingAvailability, setUpdatingAvailability] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      if (user.role === UserRole.LABOUR) {
        const profiles = await db.getLabourProfiles({ userId: user.id });
        if (profiles.length > 0) {
          setIsAvailable(profiles[0].availability);
        }
      }
    };
    fetchProfile();
  }, [user.id, user.role]);

  const toggleAvailability = async () => {
    setUpdatingAvailability(true);
    const newStatus = !isAvailable;
    try {
      await db.updateLabourAvailability(user.id, newStatus);
      setIsAvailable(newStatus);
    } catch (err) {
      alert("Failed to update status");
    } finally {
      setUpdatingAvailability(false);
    }
  };

  const handlePostSuccess = () => {
    setView('home');
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const handleCall = (mobile: string) => {
    window.location.href = `tel:+91${mobile}`;
  };

  const handleWhatsApp = (mobile: string, jobTitle: string) => {
    const message = encodeURIComponent(`Namaste, I am interested in the ${jobTitle} work posted on Labour Connect.`);
    window.open(`https://wa.me/91${mobile}?text=${message}`, '_blank');
  };

  if (view === 'post-job') {
    return <PostJob user={user} onBack={() => setView('home')} onSuccess={handlePostSuccess} />;
  }

  if (view === 'vehicle-listings') {
    return <VehicleListings user={user} onBack={() => setView('home')} onAdd={() => setView('add-vehicle')} />;
  }

  if (view === 'add-vehicle') {
    return <AddVehicle user={user} onBack={() => setView('vehicle-listings')} onSuccess={handlePostSuccess} />;
  }

  if (view === 'work-listings') {
    return <WorkListings user={user} onBack={() => setView('home')} />;
  }

  // Dummy nearby jobs data
  const dummyNearby = [
    { 
      id: 'd1', 
      workCategory: 'Agriculture', 
      payment: 450, 
      pincode: user.pincode, 
      description: 'Need 5 people for wheat harvesting.',
      providerName: 'Suresh Patel',
      providerMobile: '9876543210',
      createdAt: Date.now()
    },
    { 
      id: 'd2', 
      workCategory: 'Construction', 
      payment: 600, 
      pincode: user.pincode, 
      description: 'Wall plastering work for new house.',
      providerName: 'Amit Singh',
      providerMobile: '9123456789',
      createdAt: Date.now()
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 pb-24 relative">
      {/* Success Toast */}
      {showSuccess && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 animate-bounce">
          <div className="bg-emerald-600 text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-2">
            <i className="fa-solid fa-circle-check"></i>
            <span className="font-bold">Success!</span>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="bg-emerald-600 text-white p-6 rounded-b-[2.5rem] shadow-lg mb-6">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
              <i className="fa-solid fa-user text-xl"></i>
            </div>
            <div>
              <h1 className="text-xl font-bold leading-tight">Namaste, {user.name}</h1>
              <p className="text-sm opacity-80 uppercase tracking-wider font-bold">{user.role.replace('_', ' ')}</p>
            </div>
          </div>
          <button onClick={onLogout} className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center hover:bg-white/20 transition-colors">
            <i className="fa-solid fa-right-from-bracket"></i>
          </button>
        </div>

        <div className="bg-white/10 p-4 rounded-2xl flex items-center gap-3 border border-white/10">
          <i className="fa-solid fa-location-dot"></i>
          <span className="font-medium">{user.district}, {user.state} ({user.pincode})</span>
        </div>
      </div>

      <div className="px-6 space-y-6">
        {!user.approved && (
          <div className="bg-orange-100 border-2 border-orange-200 p-4 rounded-2xl text-orange-800 flex items-center gap-4">
            <i className="fa-solid fa-clock-rotate-left text-2xl"></i>
            <div>
              <p className="font-bold">Pending Approval</p>
              <p className="text-sm opacity-90">Your profile is being reviewed by the admin.</p>
            </div>
          </div>
        )}

        {/* Availability Toggle for Labour */}
        {user.role === UserRole.LABOUR && (
          <Card className={`p-4 transition-colors duration-300 ${isAvailable ? 'bg-emerald-50 border-emerald-100' : 'bg-slate-100 border-slate-200'}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${isAvailable ? 'bg-emerald-500 text-white' : 'bg-slate-400 text-white'}`}>
                  <i className={`fa-solid ${isAvailable ? 'fa-check' : 'fa-xmark'}`}></i>
                </div>
                <div>
                  <h4 className="font-bold text-slate-800">Available for Work</h4>
                  <p className="text-xs text-slate-500 font-medium hindi">{isAvailable ? 'काम के लिए उपलब्ध' : 'अभी काम के लिए उपलब्ध नहीं'}</p>
                </div>
              </div>
              <button onClick={toggleAvailability} disabled={updatingAvailability} className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${isAvailable ? 'bg-emerald-600' : 'bg-slate-300'}`}>
                <span className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${isAvailable ? 'translate-x-7' : 'translate-x-1'}`} />
              </button>
            </div>
          </Card>
        )}

        {/* Quick Actions Card */}
        <div className="grid grid-cols-2 gap-4">
          {user.role === UserRole.LABOUR && (
            <>
              <Card onClick={() => setView('work-listings')} className="p-5 flex flex-col items-center gap-3 border-b-4 border-b-emerald-500 cursor-pointer active:scale-95 transition-transform">
                <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600">
                  <i className="fa-solid fa-briefcase text-2xl"></i>
                </div>
                <p className="font-bold text-center hindi">काम ढूंढें</p>
              </Card>
              <Card onClick={() => setView('vehicle-listings')} className="p-5 flex flex-col items-center gap-3 border-b-4 border-b-indigo-500 cursor-pointer active:scale-95 transition-transform">
                <div className="w-14 h-14 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600">
                  <i className="fa-solid fa-truck-pickup text-2xl"></i>
                </div>
                <p className="font-bold text-center hindi">गाड़ी ढूंढें</p>
              </Card>
            </>
          )}

          {user.role === UserRole.PROVIDER && (
            <>
              <Card onClick={() => setView('post-job')} className="p-5 flex flex-col items-center gap-3 border-b-4 border-b-emerald-500 cursor-pointer active:scale-95 transition-transform">
                <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600">
                  <i className="fa-solid fa-plus text-2xl"></i>
                </div>
                <p className="font-bold text-center hindi">काम डालें</p>
              </Card>
              <Card className="p-5 flex flex-col items-center gap-3 border-b-4 border-b-indigo-500 cursor-pointer active:scale-95 transition-transform">
                <div className="w-14 h-14 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600">
                  <i className="fa-solid fa-users text-2xl"></i>
                </div>
                <p className="font-bold text-center hindi">मज़दूर देखें</p>
              </Card>
            </>
          )}

          {user.role === UserRole.VEHICLE_OWNER && (
            <>
              <Card onClick={() => setView('add-vehicle')} className="p-5 flex flex-col items-center gap-3 border-b-4 border-b-emerald-500 cursor-pointer active:scale-95 transition-transform">
                <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600">
                  <i className="fa-solid fa-plus text-2xl"></i>
                </div>
                <p className="font-bold text-center hindi">गाड़ी जोड़ें</p>
              </Card>
              <Card onClick={() => setView('vehicle-listings')} className="p-5 flex flex-col items-center gap-3 border-b-4 border-b-indigo-500 cursor-pointer active:scale-95 transition-transform">
                <div className="w-14 h-14 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600">
                  <i className="fa-solid fa-list text-2xl"></i>
                </div>
                <p className="font-bold text-center hindi">मेरी गाड़ियाँ</p>
              </Card>
            </>
          )}
        </div>

        {/* Nearby Activity Section */}
        <div className="mt-8">
          <div className="flex justify-between items-end mb-4 px-1">
            <h3 className="text-xl font-bold text-slate-800">Nearby Activity</h3>
            <button onClick={() => setView(user.role === UserRole.LABOUR ? 'work-listings' : 'home')} className="text-emerald-600 font-bold text-sm">View All</button>
          </div>
          
          <div className="space-y-4">
            {dummyNearby.map(job => (
              <Card key={job.id} className="p-4 flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center text-slate-400">
                      <i className="fa-solid fa-hard-hat text-xl"></i>
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">{job.workCategory}</h4>
                      <p className="text-xs text-slate-500 font-bold uppercase tracking-wide">PIN: {job.pincode} • {job.providerName}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-emerald-600 font-black text-xl">₹{job.payment}</p>
                    <p className="text-[10px] uppercase font-bold text-slate-400">Per Day</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => handleCall(job.providerMobile)} className="flex-1 bg-indigo-50 text-indigo-700 py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-indigo-100 active:scale-95 transition-all">
                    <i className="fa-solid fa-phone"></i>
                    <span>Call Now</span>
                  </button>
                  <button onClick={() => handleWhatsApp(job.providerMobile, job.workCategory)} className="flex-1 bg-emerald-50 text-emerald-700 py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-emerald-100 active:scale-95 transition-all">
                    <i className="fa-brands fa-whatsapp text-lg"></i>
                    <span>WhatsApp</span>
                  </button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Nav Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 h-20 px-6 flex items-center justify-around shadow-[0_-4px_10px_rgba(0,0,0,0.05)] z-40">
        <div onClick={() => setView('home')} className={`flex flex-col items-center cursor-pointer ${view === 'home' ? 'text-emerald-600' : 'text-slate-400'}`}>
          <i className="fa-solid fa-house text-xl"></i>
          <span className="text-[10px] font-bold uppercase mt-1">Home</span>
        </div>
        <div onClick={() => setView('work-listings')} className={`flex flex-col items-center cursor-pointer ${view === 'work-listings' ? 'text-emerald-600' : 'text-slate-400'}`}>
          <i className="fa-solid fa-briefcase text-xl"></i>
          <span className="text-[10px] font-bold uppercase mt-1">Work</span>
        </div>
        <div onClick={() => setView('vehicle-listings')} className={`flex flex-col items-center cursor-pointer ${view === 'vehicle-listings' ? 'text-emerald-600' : 'text-slate-400'}`}>
          <i className="fa-solid fa-truck-monster text-xl"></i>
          <span className="text-[10px] font-bold uppercase mt-1">Vehicles</span>
        </div>
        <div className="flex flex-col items-center text-slate-400">
          <i className="fa-solid fa-circle-user text-xl"></i>
          <span className="text-[10px] font-bold uppercase mt-1">Profile</span>
        </div>
      </div>
    </div>
  );
};
