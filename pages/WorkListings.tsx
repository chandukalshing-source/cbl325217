
import React, { useState, useEffect } from 'react';
import { User, WorkPost } from '../types';
import { Card, Select } from '../components/UI';
import { db } from '../services/mockFirestore';
import { WORK_CATEGORIES } from '../constants';

interface WorkListingsProps {
  user: User;
  onBack: () => void;
}

type WorkWithContact = WorkPost & { providerName: string; providerMobile: string };

export const WorkListings: React.FC<WorkListingsProps> = ({ user, onBack }) => {
  const [allJobs, setAllJobs] = useState<WorkWithContact[]>([]);
  const [filteredJobs, setFilteredJobs] = useState<WorkWithContact[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  useEffect(() => {
    const fetchJobs = async () => {
      setLoading(true);
      // Fetching jobs for user's district
      const data = await db.getWorkPosts({ state: user.state, district: user.district });
      setAllJobs(data as WorkWithContact[]);
      setFilteredJobs(data as WorkWithContact[]);
      setLoading(false);
    };
    fetchJobs();
  }, [user.state, user.district]);

  useEffect(() => {
    if (selectedCategory === 'All') {
      setFilteredJobs(allJobs);
    } else {
      setFilteredJobs(allJobs.filter(j => j.workCategory === selectedCategory));
    }
  }, [selectedCategory, allJobs]);

  const handleCall = (mobile: string) => {
    window.location.href = `tel:+91${mobile}`;
  };

  const handleWhatsApp = (mobile: string, jobTitle: string) => {
    const message = encodeURIComponent(`Namaste, I am interested in the ${jobTitle} work posted on Labour Connect.`);
    window.open(`https://wa.me/91${mobile}?text=${message}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 animate-fadeIn pb-24">
      <div className="flex items-center gap-4 mb-8">
        <button onClick={onBack} className="w-12 h-12 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center text-slate-600">
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <div>
          <h2 className="text-2xl font-black text-slate-800">Find Work</h2>
          <p className="text-sm text-slate-500 hindi font-medium">काम ढूंढें</p>
        </div>
      </div>

      <div className="space-y-4 mb-6">
        <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-100 flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-600 text-white rounded-xl flex items-center justify-center">
            <i className="fa-solid fa-location-dot"></i>
          </div>
          <div>
            <p className="text-xs font-bold text-emerald-600 uppercase">Searching in:</p>
            <p className="font-bold text-slate-700">{user.district}, {user.state}</p>
          </div>
        </div>

        {/* Category Filter Dropdown */}
        <div className="relative">
          <Select 
            label="Filter by Work (काम का प्रकार चुनें)"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="shadow-sm bg-white"
          >
            <option value="All">All Categories (सभी काम)</option>
            {WORK_CATEGORIES.map(cat => (
              <option key={cat.id} value={cat.en}>
                {cat.en} ({cat.hi})
              </option>
            ))}
          </Select>
          <div className="absolute right-5 bottom-4 pointer-events-none text-slate-400">
            <i className="fa-solid fa-filter text-sm"></i>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 opacity-50">
          <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mb-4"></div>
          <p className="font-bold">Finding jobs...</p>
        </div>
      ) : filteredJobs.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-slate-200">
          <i className="fa-solid fa-briefcase text-5xl text-slate-200 mb-4"></i>
          <h3 className="text-xl font-bold text-slate-400">No jobs found</h3>
          <p className="text-slate-400 text-sm mt-2 px-6">Try selecting a different category or change location.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredJobs.map(job => (
            <Card key={job.id} className="p-5 flex flex-col gap-4 animate-slideUp">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600 text-2xl">
                    <i className="fa-solid fa-hard-hat"></i>
                  </div>
                  <div>
                    <h4 className="font-bold text-xl">{job.workCategory}</h4>
                    <p className="text-sm text-slate-500 font-bold uppercase tracking-tight">{job.providerName}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded text-[10px] font-black uppercase">
                        {job.labourCount} Workers
                      </span>
                      <span className="bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded text-[10px] font-black uppercase">
                        {new Date(job.workDate).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-emerald-600 font-black text-2xl">₹{job.payment}</p>
                  <p className="text-[10px] uppercase font-bold text-slate-400">Per Day</p>
                </div>
              </div>
              
              {job.description && (
                <p className="text-sm text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100 italic">
                  "{job.description}"
                </p>
              )}

              <div className="flex gap-3 mt-1">
                <button 
                  onClick={() => handleCall(job.providerMobile)}
                  className="flex-1 bg-indigo-50 text-indigo-700 py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-indigo-100 active:scale-95 transition-all"
                >
                  <i className="fa-solid fa-phone"></i>
                  <span>Call Now</span>
                </button>
                <button 
                  onClick={() => handleWhatsApp(job.providerMobile, job.workCategory)}
                  className="flex-1 bg-emerald-50 text-emerald-700 py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-emerald-100 active:scale-95 transition-all"
                >
                  <i className="fa-brands fa-whatsapp text-xl"></i>
                  <span>WhatsApp</span>
                </button>
              </div>
            </Card>
          ))}
        </div>
      )}

      <style>{`
        @keyframes slideUp {
          from { transform: translateY(10px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .animate-slideUp { animation: slideUp 0.3s ease-out forwards; }
      `}</style>
    </div>
  );
};
