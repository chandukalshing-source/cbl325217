
import React, { useState } from 'react';
import { Button, Card, Input, Select } from '../components/UI';
import { UserRole } from '../types';
import { INDIAN_STATES, DISTRICTS_BY_STATE } from '../constants';

interface AuthProps {
  onLogin: (user: any) => void;
}

export const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [step, setStep] = useState<'phone' | 'otp' | 'register'>('phone');
  const [regSubStep, setRegSubStep] = useState(1);
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);

  // Registration states
  const [regData, setRegData] = useState({
    name: '',
    role: UserRole.LABOUR,
    state: '',
    district: '',
    pincode: ''
  });

  const handleSendOTP = () => {
    if (phone.length !== 10) return alert('Enter valid 10 digit number');
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep('otp');
    }, 1000);
  };

  const handleVerifyOTP = () => {
    if (otp !== '1234') return alert('Invalid OTP (Use 1234)');
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      // Simulate checking if user exists
      if (phone === '9876543210') {
        onLogin({ id: 'u1', name: 'Rajesh Kumar', role: 'LABOUR', approved: true });
      } else {
        setStep('register');
        setRegSubStep(1);
      }
    }, 1000);
  };

  const nextRegStep = () => {
    if (regSubStep === 1) {
      if (!regData.name.trim()) return alert('Please enter your name');
      setRegSubStep(2);
    } else if (regSubStep === 2) {
      if (!regData.state || !regData.district) return alert('Please select State and District');
      setRegSubStep(3);
    }
  };

  const prevRegStep = () => {
    if (regSubStep > 1) {
      setRegSubStep(regSubStep - 1);
    } else {
      setStep('phone');
    }
  };

  const handleRegister = () => {
    if (regData.pincode.length !== 6) return alert('Enter a valid 6-digit PIN code');
    onLogin({ 
      id: 'unew', 
      ...regData, 
      mobile: phone,
      approved: false, 
      createdAt: Date.now() 
    });
  };

  if (step === 'phone') {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col p-6 animate-fadeIn">
        <div className="mt-12 mb-8">
          <h2 className="text-4xl font-black text-slate-800 mb-2">Login</h2>
          <p className="text-xl text-slate-500 hindi">अपना मोबाइल नंबर दर्ज करें</p>
        </div>
        
        <Card className="p-6 mb-8">
          <Input 
            label="Mobile Number (मोबाइल नंबर)" 
            placeholder="00000 00000" 
            type="tel" 
            maxLength={10} 
            value={phone}
            onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
          />
          <p className="mt-4 text-sm text-slate-400 font-medium">We will send a 4-digit code to verify your account.</p>
        </Card>

        <Button fullWidth size="xl" onClick={handleSendOTP} disabled={loading}>
          {loading ? 'Sending...' : 'Send OTP'} <i className="fa-solid fa-arrow-right ml-1"></i>
        </Button>
      </div>
    );
  }

  if (step === 'otp') {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col p-6 animate-fadeIn">
        <button onClick={() => setStep('phone')} className="self-start mb-8 text-emerald-600 font-bold p-2 -ml-2">
          <i className="fa-solid fa-chevron-left mr-2"></i> Edit Number
        </button>
        
        <div className="mb-8">
          <h2 className="text-4xl font-black text-slate-800 mb-2">Verify</h2>
          <p className="text-xl text-slate-500">Code sent to +91 {phone}</p>
        </div>
        
        <Card className="p-8 mb-8">
          <Input 
            label="Enter 4-digit OTP" 
            placeholder="• • • •" 
            type="tel" 
            maxLength={4} 
            value={otp}
            onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
            className="text-center tracking-[1rem] text-4xl font-black"
          />
        </Card>

        <Button fullWidth size="xl" onClick={handleVerifyOTP} disabled={loading}>
          {loading ? 'Verifying...' : 'Login Now'}
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col p-6 animate-fadeIn">
      {/* Stepper Header */}
      <div className="flex items-center gap-4 mb-8">
        <button onClick={prevRegStep} className="w-12 h-12 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center text-slate-600">
          <i className="fa-solid fa-chevron-left"></i>
        </button>
        <div className="flex-1">
          <div className="flex justify-between text-[10px] uppercase font-bold text-slate-400 mb-2 px-1">
            <span>Identity</span>
            <span>Location</span>
            <span>Pin</span>
          </div>
          <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-emerald-500 transition-all duration-500" 
              style={{ width: `${(regSubStep / 3) * 100}%` }}
            />
          </div>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="text-3xl font-black text-slate-800 mb-1">
          {regSubStep === 1 && "Who are you?"}
          {regSubStep === 2 && "Where do you live?"}
          {regSubStep === 3 && "Almost there!"}
        </h2>
        <p className="text-lg text-slate-500 hindi">
          {regSubStep === 1 && "अपनी जानकारी भरें"}
          {regSubStep === 2 && "अपना स्थान चुनें"}
          {regSubStep === 3 && "पिन कोड दर्ज करें"}
        </p>
      </div>

      <div className="flex-1">
        {regSubStep === 1 && (
          <div className="space-y-6 animate-slideIn">
            <Input 
              label="Full Name (पूरा नाम)" 
              placeholder="e.g. Rahul Singh" 
              value={regData.name}
              onChange={(e) => setRegData({...regData, name: e.target.value})}
            />
            
            <div className="space-y-3">
              <label className="text-sm font-bold text-slate-600 px-1">I am a (मैं हूँ):</label>
              <div className="grid grid-cols-1 gap-3">
                {[
                  { role: UserRole.LABOUR, label: 'Labour (मज़दूर)', icon: 'fa-hard-hat' },
                  { role: UserRole.PROVIDER, label: 'Work Provider (काम देने वाला)', icon: 'fa-hand-holding-hand' },
                  { role: UserRole.VEHICLE_OWNER, label: 'Vehicle Owner (गाड़ी मालिक)', icon: 'fa-truck-pickup' }
                ].map((item) => (
                  <button
                    key={item.role}
                    onClick={() => setRegData({...regData, role: item.role})}
                    className={`
                      flex items-center gap-4 p-5 rounded-2xl border-2 transition-all
                      ${regData.role === item.role 
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-700 shadow-inner' 
                        : 'bg-white border-slate-100 text-slate-600 shadow-sm'}
                    `}
                  >
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl ${regData.role === item.role ? 'bg-emerald-500 text-white' : 'bg-slate-100'}`}>
                      <i className={`fa-solid ${item.icon}`}></i>
                    </div>
                    <span className="text-lg font-bold">{item.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {regSubStep === 2 && (
          <div className="space-y-6 animate-slideIn">
            <Select 
              label="State (राज्य)" 
              value={regData.state}
              onChange={(e) => setRegData({...regData, state: e.target.value, district: ''})}
            >
              <option value="">Select State</option>
              {INDIAN_STATES.map(s => <option key={s} value={s}>{s}</option>)}
            </Select>

            <Select 
              label="District (ज़िला)" 
              value={regData.district}
              disabled={!regData.state}
              onChange={(e) => setRegData({...regData, district: e.target.value})}
            >
              <option value="">Select District</option>
              {regData.state && DISTRICTS_BY_STATE[regData.state]?.map(d => (
                <option key={d} value={d}>{d}</option>
              ))}
            </Select>
          </div>
        )}

        {regSubStep === 3 && (
          <div className="space-y-6 animate-slideIn">
            <Card className="p-6">
               <Input 
                label="PIN Code (पिन कोड)" 
                placeholder="XXXXXX" 
                maxLength={6} 
                type="tel"
                value={regData.pincode}
                onChange={(e) => setRegData({...regData, pincode: e.target.value.replace(/\D/g, '')})}
                className="text-center text-3xl font-bold tracking-[0.5rem]"
              />
              <p className="mt-4 text-center text-sm text-slate-400 px-4">
                We use your PIN code to show you work and workers nearby.
              </p>
            </Card>
          </div>
        )}
      </div>

      <div className="mt-8 pb-4">
        {regSubStep < 3 ? (
          <Button fullWidth size="xl" onClick={nextRegStep}>
            Next Step <i className="fa-solid fa-arrow-right ml-2"></i>
          </Button>
        ) : (
          <Button variant="success" fullWidth size="xl" onClick={handleRegister}>
            Create My Profile <i className="fa-solid fa-check-circle ml-2"></i>
          </Button>
        )}
      </div>

      <style>{`
        @keyframes slideIn {
          from { transform: translateX(20px); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        .animate-slideIn { animation: slideIn 0.3s ease-out forwards; }
      `}</style>
    </div>
  );
};
