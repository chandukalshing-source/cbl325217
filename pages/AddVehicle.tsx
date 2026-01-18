
import React, { useState, useRef } from 'react';
import { User, Vehicle, UserRole } from '../types';
import { Button, Card, Input, Select } from '../components/UI';
import { VEHICLE_TYPES, INDIAN_STATES, DISTRICTS_BY_STATE } from '../constants';
import { db } from '../services/mockFirestore';

interface AddVehicleProps {
  user: User;
  onBack: () => void;
  onSuccess: () => void;
}

export const AddVehicle: React.FC<AddVehicleProps> = ({ user, onBack, onSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({
    type: VEHICLE_TYPES[0].en,
    rate: 1000,
    driverAvailable: true,
    state: user.state,
    district: user.district,
    pincode: user.pincode,
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      await db.createVehicle({
        id: Math.random().toString(36).substr(2, 9),
        ownerId: user.id,
        ownerName: user.name,
        ownerMobile: user.mobile,
        photoUrl: previewUrl || '',
        approved: true, // Auto-approve for demo
        createdAt: Date.now(),
        ...formData
      });
      onSuccess();
    } catch (err) {
      alert("Failed to add vehicle");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 animate-fadeIn pb-24">
      <div className="flex items-center gap-4 mb-8">
        <button onClick={onBack} className="w-12 h-12 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center text-slate-600">
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <div>
          <h2 className="text-2xl font-black text-slate-800">Register Vehicle</h2>
          <p className="text-sm text-slate-500 hindi font-medium">अपनी गाड़ी रजिस्टर करें</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card className="p-6 space-y-5">
          {/* Photo Upload Section */}
          <div className="space-y-3">
            <label className="text-sm font-bold text-slate-600 px-1">Vehicle Photo (गाड़ी की फोटो)</label>
            <div 
              onClick={() => fileInputRef.current?.click()}
              className={`
                w-full aspect-video rounded-3xl border-2 border-dashed flex flex-col items-center justify-center cursor-pointer overflow-hidden transition-all
                ${previewUrl ? 'border-emerald-500 bg-emerald-50' : 'border-slate-200 bg-slate-50 hover:bg-slate-100'}
              `}
            >
              {previewUrl ? (
                <div className="relative w-full h-full">
                  <img src={previewUrl} alt="Preview" className="w-full h-full object-cover" />
                  <button 
                    type="button"
                    onClick={(e) => { e.stopPropagation(); setPreviewUrl(null); }}
                    className="absolute top-3 right-3 w-10 h-10 bg-black/50 text-white rounded-full flex items-center justify-center backdrop-blur-sm"
                  >
                    <i className="fa-solid fa-trash-can"></i>
                  </button>
                </div>
              ) : (
                <>
                  <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center text-slate-400 text-2xl mb-3">
                    <i className="fa-solid fa-camera"></i>
                  </div>
                  <p className="font-bold text-slate-500">Click to Upload Photo</p>
                  <p className="text-xs text-slate-400 font-medium hindi mt-1">अपनी गाड़ी की फोटो चुनें</p>
                </>
              )}
            </div>
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept="image/*" 
              onChange={handleFileChange} 
            />
          </div>

          <Select 
            label="Vehicle Type (गाड़ी का प्रकार)" 
            value={formData.type}
            onChange={(e) => setFormData({...formData, type: e.target.value})}
          >
            {VEHICLE_TYPES.map(type => (
              <option key={type.id} value={type.en}>{type.en} ({type.hi})</option>
            ))}
          </Select>

          <div className="grid grid-cols-2 gap-4">
            <Input 
              label="Rate (₹/Day)" 
              type="number" 
              min="0"
              value={formData.rate}
              onChange={(e) => setFormData({...formData, rate: parseInt(e.target.value) || 0})}
            />
            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold text-slate-600 px-1">Driver Incl.?</label>
              <button
                type="button"
                onClick={() => setFormData({...formData, driverAvailable: !formData.driverAvailable})}
                className={`flex-1 py-4 rounded-2xl border-2 font-bold transition-all ${
                  formData.driverAvailable ? 'bg-emerald-50 border-emerald-500 text-emerald-700' : 'bg-slate-50 border-slate-200 text-slate-500'
                }`}
              >
                {formData.driverAvailable ? 'Yes' : 'No'}
              </button>
            </div>
          </div>
        </Card>

        <Card className="p-6 space-y-5">
           <Select 
            label="Location (State)" 
            value={formData.state}
            onChange={(e) => setFormData({...formData, state: e.target.value, district: ''})}
          >
            {INDIAN_STATES.map(s => <option key={s} value={s}>{s}</option>)}
          </Select>

          <Select 
            label="District" 
            value={formData.district}
            disabled={!formData.state}
            onChange={(e) => setFormData({...formData, district: e.target.value})}
          >
            <option value="">Select District</option>
            {formData.state && DISTRICTS_BY_STATE[formData.state]?.map(d => (
              <option key={d} value={d}>{d}</option>
            ))}
          </Select>

          <Input 
            label="PIN Code" 
            placeholder="XXXXXX" 
            maxLength={6} 
            value={formData.pincode}
            onChange={(e) => setFormData({...formData, pincode: e.target.value.replace(/\D/g, '')})}
          />
        </Card>

        <Button fullWidth size="xl" type="submit" disabled={loading}>
          {loading ? 'Saving...' : 'Register Vehicle'}
        </Button>
      </form>
    </div>
  );
};
