import React, { useState, useEffect } from 'react';
import { 
  X, 
  Wrench, 
  Truck, 
  MapPin, 
  Phone, 
  CheckCircle2, 
  ShieldCheck, 
  Calendar, 
  Clock, 
  Tv, 
  MessageSquare,
  Lock,
  UserCheck
} from 'lucide-react';
import { SUPPORTED_BRANDS, TV_SYMPTOMS, SHOP_INFO } from '../data/mockData';
import { RepairTicket, TVType, ScreenSize } from '../types';
import { useAuth } from '../context/AuthContext';
import { AuthModal } from './AuthModal';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedService?: string;
  onBookingComplete: (ticket: RepairTicket) => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  preselectedService,
  onBookingComplete,
}) => {
  const { currentUser, userProfile, saveWhatsAppBooking } = useAuth();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [brand, setBrand] = useState('Samsung');
  const [tvType, setTvType] = useState<TVType>('Smart LED');
  const [size, setSize] = useState<ScreenSize>('40"-43"');
  const [symptomId, setSymptomId] = useState(TV_SYMPTOMS[0].id);
  const [serviceMode, setServiceMode] = useState<'doorstep' | 'workshop'>('doorstep');
  const [preferredDate, setPreferredDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('Morning (9:30 AM - 1:00 PM)');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);

  // Auto-fill from user's Firebase profile if logged in
  useEffect(() => {
    if (userProfile) {
      if (userProfile.name && !name) setName(userProfile.name);
      if (userProfile.phone && !phone) setPhone(userProfile.phone);
      if (userProfile.address && !address) setAddress(userProfile.address);
    } else if (currentUser) {
      if (currentUser.displayName && !name) setName(currentUser.displayName);
      if (currentUser.phoneNumber && !phone) setPhone(currentUser.phoneNumber);
    }
  }, [userProfile, currentUser]);

  if (!isOpen) return null;

  // Process booking after auth check
  const processBooking = async () => {
    if (!name.trim()) {
      setError('कृपया आपले नाव टाका (Please enter your name)');
      return;
    }
    if (!phone.trim()) {
      setError('कृपया आपला मोबाईल नंबर टाका (Please enter your phone number)');
      return;
    }
    if (serviceMode === 'doorstep' && !address.trim()) {
      setError('घरपोच सेवेसाठी कृपया आपला पत्ता टाका (Please provide pickup address)');
      return;
    }

    const symptomObj = TV_SYMPTOMS.find((s) => s.id === symptomId) || TV_SYMPTOMS[0];
    const newId = `SAI-${Math.floor(1000 + Math.random() * 9000)}`;
    const costEstimate = `₹${symptomObj.priceRange.min} - ₹${symptomObj.priceRange.max}`;

    setIsSaving(true);
    setError(null);

    try {
      // 1. Store in Firebase Firestore 'whatsapp_bookings' collection
      await saveWhatsAppBooking({
        customerName: name.trim(),
        customerPhone: phone.trim(),
        address: address.trim() || 'Workshop Walk-in',
        tvBrand: brand,
        tvSize: size,
        tvType,
        symptomTitle: preselectedService || symptomObj.name,
        estimatedCost: costEstimate,
        serviceMode,
        whatsappNumber: SHOP_INFO.primaryPhone,
        status: 'pending_whatsapp',
        notes: notes.trim(),
      });

      // 2. Create Local Repair Ticket for UI tracking
      const newTicket: RepairTicket = {
        id: newId,
        customerName: name.trim(),
        phone: phone.trim(),
        address: address.trim() || 'Workshop Walk-in',
        city: 'Sukhasagar Nagar, Pune',
        brand,
        tvType,
        size,
        symptomId,
        symptomTitle: preselectedService || symptomObj.name,
        serviceMode,
        status: 'received',
        dateBooked: new Date().toISOString().split('T')[0],
        estimatedCompletion: 'Within 24-48 Hours after diagnosis',
        technicianNotes: `Firebase Booking Confirmed. Nitin Kutwal will contact on ${phone.trim()} for ${serviceMode === 'doorstep' ? 'doorstep pickup' : 'workshop inspection'}.`,
        estimatedCost: costEstimate,
        technicianName: 'Nitin Kutwal (Master Technician)',
      };

      try {
        const existing = localStorage.getItem('sai_repair_tickets');
        const ticketsArray = existing ? JSON.parse(existing) : [];
        ticketsArray.unshift(newTicket);
        localStorage.setItem('sai_repair_tickets', JSON.stringify(ticketsArray));
      } catch (e) {
        console.error(e);
      }

      setIsSaving(false);

      // 3. Open WhatsApp pre-filled quote confirmation to Nitin Kutwal
      const whatsappMsg = `॥ श्री साई समर्थ ॥
नमस्कार नितिन जी (श्री साई इलेक्ट्रॉनिक्स, सुखसागर नगर).
मी टीव्ही दुरुस्ती अंदाजपत्रकासाठी माहिती नोंदवली आहे:

• बुकिंग आयडी: ${newId}
• ग्राहक नाव: ${name.trim()}
• मोबाईल: ${phone.trim()}
• पत्ता: ${address.trim() || 'दुकान भेट'}
• टीव्ही: ${brand} (${tvType}, ${size})
• समस्या: ${preselectedService || symptomObj.name}
• अंदाजित खर्च: ${costEstimate}
• सर्व्हिस: ${serviceMode === 'doorstep' ? 'घरपोच होम सर्व्हिस (Doorstep Pickup)' : 'कार्यशाळा भेट'}
• वेळ: ${preferredDate ? `${preferredDate} (${timeSlot})` : 'लवकरात लवकर'}
${notes ? `• टीप: ${notes}` : ''}

कृपया वेळ व अंतिम अंदाजपत्रक कन्फर्म करावे.`;

      const whatsappUrl = `https://wa.me/${SHOP_INFO.primaryPhone}?text=${encodeURIComponent(whatsappMsg)}`;
      window.open(whatsappUrl, '_blank');

      onBookingComplete(newTicket);
    } catch (err: any) {
      setIsSaving(false);
      console.error('Error saving to Firebase:', err);
      setError('बुकिंग सेव्ह करताना त्रुटी आली. कृपया पुन्हा प्रयत्न करा (Error saving booking)');
    }
  };

  const handleConfirmQuoteClick = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setError('कृपया नाव आणि मोबाईल नंबर टाका (Please enter name & phone number)');
      return;
    }

    // USER REQUIREMENT: Add sign in / sign up for users before confirming quote via WhatsApp
    if (!currentUser) {
      setShowAuthModal(true);
    } else {
      processBooking();
    }
  };

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto">
        <div className="relative max-w-xl w-full bg-[#0c1220] border border-slate-700 rounded-xl overflow-hidden shadow-2xl my-8">
          
          {/* Modal Header */}
          <div className="p-6 pb-4 border-b border-slate-800 flex items-center justify-between">
            <div>
              <div className="flex items-center gap-1.5 text-xs text-cyan-400 font-semibold uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4" />
                <span>{SHOP_INFO.blessing} · {SHOP_INFO.homeServiceBadge}</span>
              </div>
              <h2 className="font-display text-xl font-bold text-white mt-1">
                टीव्ही दुरुस्ती व व्हॉट्सॲप अंदाजपत्रक (WhatsApp Quote & Booking)
              </h2>
              {preselectedService && (
                <p className="text-xs text-slate-400 mt-0.5">
                  सर्व्हिस: <span className="text-cyan-300 font-medium">{preselectedService}</span>
                </p>
              )}
            </div>
            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
              aria-label="Close booking modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* User Sign-In Status Banner */}
          <div className="px-6 py-2 bg-[#080d17] border-b border-slate-800 flex items-center justify-between text-xs">
            {currentUser ? (
              <div className="flex items-center gap-2 text-emerald-400 font-medium">
                <UserCheck className="w-4 h-4" />
                <span>लॉगिन झालेले खाते: {userProfile?.name || currentUser.displayName || currentUser.email}</span>
              </div>
            ) : (
              <div className="flex items-center gap-2 text-amber-300">
                <Lock className="w-3.5 h-3.5" />
                <span>व्हॉट्सॲपवर अंदाजपत्रक कन्फर्म करण्यापूर्वी साइन इन / नोंदणी आवश्यक आहे.</span>
              </div>
            )}

            {!currentUser && (
              <button
                type="button"
                onClick={() => setShowAuthModal(true)}
                className="text-cyan-400 hover:underline font-bold"
              >
                साइन इन करा
              </button>
            )}
          </div>

          {/* Form Body */}
          <form onSubmit={handleConfirmQuoteClick} className="p-6 space-y-4 max-h-[72vh] overflow-y-auto">
            
            {/* Mode Selector */}
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setServiceMode('doorstep')}
                className={`p-3 rounded-lg border text-left transition-all cursor-pointer ${
                  serviceMode === 'doorstep'
                    ? 'border-cyan-400 bg-cyan-950/30 text-white'
                    : 'border-slate-800 bg-[#080d17] text-slate-400 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center gap-1.5 font-semibold text-xs text-white">
                  <Truck className="w-4 h-4 text-emerald-400" />
                  <span>घरपोच सुरक्षित पिकअप</span>
                </div>
                <p className="text-[11px] text-slate-400 mt-1">सुखसागर नगर व पुणे परिसरात पॅडेड वाहनाने पिकअप</p>
              </button>

              <button
                type="button"
                onClick={() => setServiceMode('workshop')}
                className={`p-3 rounded-lg border text-left transition-all cursor-pointer ${
                  serviceMode === 'workshop'
                    ? 'border-cyan-400 bg-cyan-950/30 text-white'
                    : 'border-slate-800 bg-[#080d17] text-slate-400 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center gap-1.5 font-semibold text-xs text-white">
                  <MapPin className="w-4 h-4 text-cyan-400" />
                  <span>कार्यशाळा थेट भेट</span>
                </div>
                <p className="text-[11px] text-slate-400 mt-1">अंबामाता मंदिर मागच्या बाजूला, सुखसागर नगर</p>
              </button>
            </div>

            {/* Customer Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">आपले नाव (Full Name) *</label>
                <input
                  type="text"
                  required
                  placeholder="उदा. राहुल जाधव"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#080d17] border border-slate-700 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">मोबाईल नंबर (WhatsApp No) *</label>
                <input
                  type="tel"
                  required
                  placeholder="१० अंकी मोबाईल नंबर"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-[#080d17] border border-slate-700 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
                />
              </div>
            </div>

            {/* Address */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">
                {serviceMode === 'doorstep' ? 'पिकअप पत्ता (Doorstep Pickup Address) *' : 'आपला परिसर (Area)'}
              </label>
              <input
                type="text"
                required={serviceMode === 'doorstep'}
                placeholder="उदा. सुखसागर नगर, अंबामाता मंदिर जवळ, पुणे"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full bg-[#080d17] border border-slate-700 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
              />
            </div>

            {/* TV Specs */}
            <div className="grid grid-cols-3 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">टीव्ही ब्रँड</label>
                <select
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                  className="w-full bg-[#080d17] border border-slate-700 rounded px-2.5 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
                >
                  {SUPPORTED_BRANDS.map((b) => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                  <option value="CRT TV">CRT TV (Picture Tube)</option>
                  <option value="Other">इतर ब्रँड (Other)</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">प्रकार (Type)</label>
                <select
                  value={tvType}
                  onChange={(e) => setTvType(e.target.value as TVType)}
                  className="w-full bg-[#080d17] border border-slate-700 rounded px-2.5 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
                >
                  <option value="Smart LED">Smart LED</option>
                  <option value="4K UHD">4K UHD</option>
                  <option value="OLED">OLED</option>
                  <option value="QLED">QLED</option>
                  <option value="LED">LED</option>
                  <option value="LCD">LCD</option>
                  <option value="CRT">CRT (Picture Tube)</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">आकार (Size)</label>
                <select
                  value={size}
                  onChange={(e) => setSize(e.target.value as ScreenSize)}
                  className="w-full bg-[#080d17] border border-slate-700 rounded px-2.5 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
                >
                  <option value="32&quot;">32"</option>
                  <option value="40&quot;-43&quot;">40"-43"</option>
                  <option value="50&quot;">50"</option>
                  <option value="55&quot;">55"</option>
                  <option value="65&quot;">65"</option>
                  <option value="75&quot;+">75"+</option>
                </select>
              </div>
            </div>

            {/* Problem Symptom */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">टीव्हीमध्ये काय अडचण आहे? (Symptom)</label>
              <select
                value={symptomId}
                onChange={(e) => setSymptomId(e.target.value)}
                className="w-full bg-[#080d17] border border-slate-700 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
              >
                {TV_SYMPTOMS.map((s) => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </select>
            </div>

            {/* Date & Time slot */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">पसंतीचा दिवस (Preferred Date)</label>
                <input
                  type="date"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full bg-[#080d17] border border-slate-700 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">पसंतीची वेळ (Slot)</label>
                <select
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                  className="w-full bg-[#080d17] border border-slate-700 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
                >
                  <option>सकाळी (9:30 AM - 1:00 PM)</option>
                  <option>दुपारी (1:00 PM - 5:00 PM)</option>
                  <option>संध्याकाळी (5:00 PM - 8:30 PM)</option>
                </select>
              </div>
            </div>

            {/* Additional Notes */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">अतिरिक्त माहिती किंवा सूचना (Optional Notes)</label>
              <textarea
                rows={2}
                placeholder="उदा. टीव्ही भिंतीवर अडकवला आहे, रिमोट काम करतोय, इत्यादी"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full bg-[#080d17] border border-slate-700 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
              />
            </div>

            {error && <p className="text-xs text-rose-400">{error}</p>}

            {/* Primary Submit Button: Confirm Quote via WhatsApp */}
            <div className="pt-2 space-y-2">
              <button
                type="submit"
                disabled={isSaving}
                className="w-full py-3.5 px-4 text-xs font-bold text-slate-950 bg-gradient-to-r from-emerald-400 via-emerald-300 to-cyan-400 hover:from-emerald-300 hover:to-cyan-300 rounded-lg shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                <span>
                  {isSaving 
                    ? 'Firebase वर सेव्ह होत आहे...' 
                    : currentUser 
                    ? 'व्हॉट्सॲपवर अंदाजपत्रक कन्फर्म करा (Confirm Quote via WhatsApp)'
                    : 'साइन इन करा व व्हॉट्सॲपवर दर कन्फर्म करा (Sign In & Confirm Quote)'}
                </span>
              </button>

              <p className="text-[11px] text-center text-slate-400">
                बुकिंग सुरक्षितपणे आपल्या Firebase खात्यात सेव्ह होईल आणि नितिन कुतवळ यांना व्हॉट्सॲप मेसेज पाठवला जाईल.
              </p>
            </div>
          </form>

        </div>
      </div>

      {/* Auth Modal Triggered if user isn't logged in */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        titleMessage="व्हॉट्सॲपवर टीव्ही अंदाजपत्रक कन्फर्म करण्यासाठी व बुकिंग सेव्ह करण्यासाठी कृपया लॉगिन अथवा नोंदणी करा."
        onSuccess={() => {
          setShowAuthModal(false);
          // Automatically proceed with booking after successful sign-in
          setTimeout(() => {
            processBooking();
          }, 300);
        }}
      />
    </>
  );
};
