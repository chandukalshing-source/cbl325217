
import React, { useState, useEffect } from 'react';
import { User, Vehicle, UserRole } from '../types';
import { Card, Button, Select } from '../components/UI';
import { db } from '../services/mockFirestore';
import { VEHICLE_TYPES } from '../constants';

interface VehicleListingsProps {
  user: User;
  onBack: () => void;
  onAdd?: () => void;
}

type VehicleWithContact = Vehicle & { ownerName: string; ownerMobile: string };

export const VehicleListings: React.FC<VehicleListingsProps> = ({ user, onBack, onAdd }) => {
  const [allVehicles, setAllVehicles] = useState<VehicleWithContact[]>([]);
  const [filteredVehicles, setFilteredVehicles] = useState<VehicleWithContact[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedType, setSelectedType] = useState<string>('All');

  useEffect(() => {
    const fetchVehicles = async () => {
      setLoading(true);
      const data = await db.getVehicles({ state: user.state, district: user.district });
      setAllVehicles(data as VehicleWithContact[]);
      setFilteredVehicles(data as VehicleWithContact[]);
      setLoading(false);
    };
    fetchVehicles();
  }, [user.state, user.district]);

  useEffect(() => {
    if (selectedType === 'All') {
      setFilteredVehicles(allVehicles);
    } else {
      setFilteredVehicles(allVehicles.filter(v => v.type === selectedType));
    }
  }, [selectedType, allVehicles]);

  const handleCall = (mobile: string) => {
    window.location.href = `tel:+91${mobile}`;
  };

  const handleWhatsApp = (mobile: string, vehicleType: string) => {
    const message = encodeURIComponent(`Namaste, I am looking for a ${vehicleType} for work. Is it available?`);
    window.open(`https://wa.me/91${mobile}?text=${message}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 animate-fadeIn pb-24">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="w-12 h-12 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center text-slate-600">
            <i className="fa-solid fa-arrow-left"></i>
          </button>
          <div>
            <h2 className="text-2xl font-black text-slate-800">Vehicle Services</h2>
            <p className="text-sm text-slate-500 hindi font-medium">गाड़ी और ट्रैक्टर सेवाएं</p>
          </div>
        </div>
        {user.role === UserRole.VEHICLE_OWNER && (
          <button 
            onClick={onAdd}
            className="w-12 h-12 bg-emerald-600 text-white rounded-2xl shadow-lg shadow-emerald-200 flex items-center justify-center active:scale-90 transition-transform"
          >
            <i className="fa-solid fa-plus text-xl"></i>
          </button>
        )}
      </div>

      <div className="space-y-4 mb-6">
        <div className="bg-indigo-50 p-4 rounded-2xl border border-indigo-100 flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 text-white rounded-xl flex items-center justify-center">
            <i className="fa-solid fa-location-dot"></i>
          </div>
          <div>
            <p className="text-xs font-bold text-indigo-600 uppercase">Showing for:</p>
            <p className="font-bold text-slate-700">{user.district}, {user.state}</p>
          </div>
        </div>

        {/* Filter Dropdown */}
        <div className="relative">
          <Select 
            label="Filter by Type (गाड़ी का प्रकार चुनें)"
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="shadow-sm bg-white"
          >
            <option value="All">All Vehicles (सभी गाड़ियाँ)</option>
            {VEHICLE_TYPES.map(type => (
              <option key={type.id} value={type.en}>
                {type.en} ({type.hi})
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
          <p className="font-bold">Searching vehicles...</p>
        </div>
      ) : filteredVehicles.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-slate-200">
          <i className="fa-solid fa-truck-pickup text-5xl text-slate-200 mb-4"></i>
          <h3 className="text-xl font-bold text-slate-400">No {selectedType !== 'All' ? selectedType : 'vehicles'} found</h3>
          <p className="text-slate-400 text-sm mt-2 px-6">Try selecting a different category or check back later.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredVehicles.map(vehicle => (
            <Card key={vehicle.id} className="p-5 flex flex-col gap-5 animate-slideUp">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-slate-100 rounded-2xl overflow-hidden flex items-center justify-center border border-slate-100 shrink-0 shadow-sm">
                    {vehicle.photoUrl ? (
                      <img 
                        src={vehicle.photoUrl} 
                        alt={vehicle.type} 
                        className="w-full h-full object-cover transition-transform hover:scale-110 duration-500" 
                        onError={(e) => {
                          (e.currentTarget as HTMLImageElement).style.display = 'none';
                          (e.currentTarget.parentElement as HTMLElement).innerHTML = `
                            <div class="w-full h-full bg-emerald-100 flex items-center justify-center text-emerald-600 text-2xl">
                              <i class="fa-solid ${getVehicleIcon(vehicle.type)}"></i>
                            </div>
                          `;
                        }}
                      />
                    ) : (
                      <div className="w-full h-full bg-emerald-100 flex items-center justify-center text-emerald-600 text-2xl">
                        <i className={`fa-solid ${getVehicleIcon(vehicle.type)}`}></i>
                      </div>
                    )}
                  </div>
                  <div>
                    <h4 className="font-bold text-xl">{vehicle.type}</h4>
                    <p className="text-sm text-slate-500 font-bold uppercase tracking-tight">{vehicle.ownerName}</p>
                    <div className="flex items-center gap-2 mt-1">
                       <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${vehicle.driverAvailable ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                        {vehicle.driverAvailable ? 'Driver Incl.' : 'No Driver'}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-emerald-600 font-black text-2xl">₹{vehicle.rate}</p>
                  <p className="text-[10px] uppercase font-bold text-slate-400">Per Day</p>
                </div>
              </div>

              <div className="flex gap-3">
                <button 
                  onClick={() => handleCall(vehicle.ownerMobile)}
                  className="flex-1 bg-indigo-50 text-indigo-700 py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-indigo-100 active:scale-95 transition-all"
                >
                  <i className="fa-solid fa-phone"></i>
                  <span>Call Owner</span>
                </button>
                <button 
                  onClick={() => handleWhatsApp(vehicle.ownerMobile, vehicle.type)}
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

const getVehicleIcon = (type: string) => {
  const t = type.toLowerCase();
  if (t.includes('tractor')) return 'fa-tractor';
  if (t.includes('pickup')) return 'fa-truck-pickup';
  if (t.includes('jcb')) return 'fa-truck-monster';
  if (t.includes('auto')) return 'fa-motorcycle';
  return 'fa-truck';
};
