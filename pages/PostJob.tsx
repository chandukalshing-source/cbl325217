
import React, { useState } from 'react';
import { User } from '../types';
import { Button, Card, Input, Select } from '../components/UI';
import { WORK_CATEGORIES, INDIAN_STATES, DISTRICTS_BY_STATE } from '../constants';
import { db } from '../services/mockFirestore';

interface PostJobProps {
  user: User;
  onBack: () => void;
  onSuccess: () => void;
}

export const PostJob: React.FC<PostJobProps> = ({ user, onBack, onSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    workCategory: WORK_CATEGORIES[0].en,
    description: '',
    labourCount: 1,
    payment: 500,
    state: user.state,
    district: user.district,
    pincode: user.pincode,
    workDate: new Date().toISOString().split('T')[0]
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      await db.createWorkPost({
        id: Math.random().toString(36).substr(2, 9),
        providerId: user.id,
        ...formData,
        createdAt: Date.now()
      });
      onSuccess();
    } catch (err) {
      alert("Failed to post job");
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
          <h2 className="text-2xl font-black text-slate-800">Post a Job</h2>
          <p className="text-sm text-slate-500 hindi font-medium">नया काम डालें</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card className="p-6 space-y-5">
          <Select 
            label="Work Category (काम का प्रकार)" 
            value={formData.workCategory}
            onChange={(e) => setFormData({...formData, workCategory: e.target.value})}
          >
            {WORK_CATEGORIES.map(cat => (
              <option key={cat.id} value={cat.en}>{cat.en} ({cat.hi})</option>
            ))}
          </Select>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold text-slate-600 px-1">Description (विवरण)</label>
            <textarea 
              className="w-full px-5 py-4 bg-slate-50 border-2 border-slate-200 rounded-2xl focus:outline-none focus:border-emerald-500 transition-colors text-lg font-medium"
              placeholder="Tell workers more about the job..."
              rows={3}
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Input 
              label="Workers Needed" 
              type="number" 
              min="1"
              value={formData.labourCount}
              onChange={(e) => setFormData({...formData, labourCount: parseInt(e.target.value) || 0})}
            />
            <Input 
              label="Payment (₹/Day)" 
              type="number" 
              min="0"
              value={formData.payment}
              onChange={(e) => setFormData({...formData, payment: parseInt(e.target.value) || 0})}
            />
          </div>

          <Input 
            label="Work Date (तारीख)" 
            type="date"
            value={formData.workDate}
            onChange={(e) => setFormData({...formData, workDate: e.target.value})}
          />
        </Card>

        <h3 className="text-lg font-bold text-slate-700 px-1">Job Location</h3>
        <Card className="p-6 space-y-5">
          <Select 
            label="State" 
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
          {loading ? 'Posting...' : 'Post Job Now'}
        </Button>
      </form>
    </div>
  );
};
