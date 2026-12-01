import React, { useState, useEffect } from 'react';
import { 
  Calculator, 
  Search, 
  Clock, 
  ShieldCheck, 
  CheckCircle2, 
  AlertCircle, 
  Wrench, 
  Truck, 
  Building2, 
  Phone, 
  MessageSquare,
  ArrowRight,
  Layers,
  Sparkles,
  Printer,
  Copy,
  Check
} from 'lucide-react';
import { 
  TV_SYMPTOMS, 
  SUPPORTED_BRANDS, 
  INITIAL_TICKETS, 
  SHOP_INFO 
} from '../data/mockData';
import { RepairTicket, TVType, ScreenSize, TVSymptom } from '../types';

interface RepairSectionProps {
  initialSymptomId?: string;
  onOpenBookingModal: () => void;
}

export const RepairSection: React.FC<RepairSectionProps> = ({ 
  initialSymptomId,
  onOpenBookingModal
}) => {
  // Tabs: 'calculator' | 'book' | 'track'
  const [activeTab, setActiveTab] = useState<'calculator' | 'book' | 'track'>('calculator');

  // Calculator State
  const [calcBrand, setCalcBrand] = useState<string>('Samsung');
  const [calcSize, setCalcSize] = useState<ScreenSize>('40"-43"');
  const [calcType, setCalcType] = useState<TVType>('Smart LED');
  const [calcSymptomId, setCalcSymptomId] = useState<string>(initialSymptomId || TV_SYMPTOMS[0].id);

  // Tracker State
  const [searchTicketId, setSearchTicketId] = useState<string>('SAI-8842');
  const [currentTicket, setCurrentTicket] = useState<RepairTicket | null>(null);
  const [trackError, setTrackError] = useState<string>('');
  const [copiedTicket, setCopiedTicket] = useState(false);

  // Booking Form State
  const [formName, setFormName] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formAddress, setFormAddress] = useState('');
  const [formBrand, setFormBrand] = useState('Samsung');
  const [formSize, setFormSize] = useState<ScreenSize>('40"-43"');
  const [formType, setFormType] = useState<TVType>('Smart LED');
  const [formSymptomId, setFormSymptomId] = useState<string>(TV_SYMPTOMS[0].id);
  const [formMode, setFormMode] = useState<'doorstep' | 'workshop'>('doorstep');
  const [formDate, setFormDate] = useState('');
  const [formSlot, setFormSlot] = useState('Morning (10:00 AM - 1:00 PM)');
  const [formNotes, setFormNotes] = useState('');
  const [bookingSuccessTicket, setBookingSuccessTicket] = useState<RepairTicket | null>(null);
  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});

  // Sync initial symptom if provided
  useEffect(() => {
    if (initialSymptomId) {
      setCalcSymptomId(initialSymptomId);
      setFormSymptomId(initialSymptomId);
      setActiveTab('calculator');
    }
  }, [initialSymptomId]);

  // Load ticket on mount
  useEffect(() => {
    handleSearchTicket('SAI-8842');
  }, []);

  // Helper to calculate dynamic cost multiplier based on size & screen type
  const selectedSymptom = TV_SYMPTOMS.find((s) => s.id === calcSymptomId) || TV_SYMPTOMS[0];

  const getSizeMultiplier = (size: ScreenSize) => {
    switch (size) {
      case '32"': return 1.0;
      case '40"-43"': return 1.25;
      case '50"': return 1.5;
      case '55"': return 1.8;
      case '65"': return 2.3;
      case '75"+': return 2.8;
      default: return 1.2;
    }
  };

  const getTypeMultiplier = (type: TVType) => {
    switch (type) {
      case 'OLED': return 1.5;
      case 'QLED': return 1.35;
      case '4K UHD': return 1.2;
      case 'Curved LED': return 1.3;
      default: return 1.0;
    }
  };

  const dynamicMinCost = Math.round((selectedSymptom.priceRange.min * getSizeMultiplier(calcSize) * getTypeMultiplier(calcType)) / 100) * 100;
  const dynamicMaxCost = Math.round((selectedSymptom.priceRange.max * getSizeMultiplier(calcSize) * getTypeMultiplier(calcType)) / 100) * 100;

  // Search Ticket Handler
  const handleSearchTicket = (idToSearch?: string) => {
    const query = (idToSearch || searchTicketId).trim().toUpperCase();
    setTrackError('');

    // Check localStorage first
    const saved = localStorage.getItem('sai_repair_tickets');
    let allTickets = [...INITIAL_TICKETS];
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        allTickets = [...parsed, ...INITIAL_TICKETS];
      } catch (e) {
        // ignore parse error
      }
    }

    const found = allTickets.find((t) => t.id.toUpperCase() === query);
    if (found) {
      setCurrentTicket(found);
      setSearchTicketId(query);
    } else {
      setTrackError(`Ticket #${query} not found. Please verify the ID on your repair receipt.`);
      setCurrentTicket(null);
    }
  };

  // Submit Booking Form
  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: { [key: string]: string } = {};

    if (!formName.trim()) errors.name = 'Full name is required';
    if (!formPhone.trim() || formPhone.trim().length < 10) errors.phone = 'Valid 10-digit phone number is required';
    if (formMode === 'doorstep' && !formAddress.trim()) errors.address = 'Pickup address is required for doorstep service';

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors({});

    const symptomObj = TV_SYMPTOMS.find((s) => s.id === formSymptomId) || TV_SYMPTOMS[0];
    const newId = `SAI-${Math.floor(1000 + Math.random() * 9000)}`;

    const newTicket: RepairTicket = {
      id: newId,
      customerName: formName.trim(),
      phone: formPhone.trim(),
      address: formAddress.trim(),
      city: 'Thane (TMC)',
      brand: formBrand,
      tvType: formType,
      size: formSize,
      symptomId: formSymptomId,
      symptomTitle: symptomObj.name,
      serviceMode: formMode,
      status: 'received',
      dateBooked: new Date().toISOString().split('T')[0],
      estimatedCompletion: 'Within 24-48 Hours after diagnosis',
      technicianNotes: 'Booking logged. Nitin Kutwal will call to confirm TMC doorstep pickup slot within 15 minutes.',
      estimatedCost: `₹${symptomObj.priceRange.min} - ₹${symptomObj.priceRange.max}`,
      technicianName: 'Nitin Kutwal (Master Technician)',
    };

    // Save to localStorage
    try {
      const existing = localStorage.getItem('sai_repair_tickets');
      const ticketsArray = existing ? JSON.parse(existing) : [];
      ticketsArray.unshift(newTicket);
      localStorage.setItem('sai_repair_tickets', JSON.stringify(ticketsArray));
    } catch (e) {
      console.error(e);
    }

    setBookingSuccessTicket(newTicket);
    setCurrentTicket(newTicket);
    setSearchTicketId(newId);
  };

  const copyTicketId = (id: string) => {
    navigator.clipboard.writeText(id);
    setCopiedTicket(true);
    setTimeout(() => setCopiedTicket(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* 1. Header with Section Purpose */}
      <div className="space-y-4 max-w-3xl">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-400">
          <span>Interactive Diagnostic & Repair Portal</span>
        </div>
        <h1 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight text-balance">
          TV Problem Diagnoser, Cost Estimator & Live Tracker
        </h1>
        <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
          Estimate repair pricing transparently based on your TV size and symptom, schedule a doorstep pickup, or enter your receipt ticket ID to monitor live workbench testing.
        </p>
      </div>

      {/* 2. Segmented Interactive Tabs per Frontend Design Rule */}
      <div className="flex items-center gap-2 p-1.5 bg-[#0d1424] border border-slate-800 rounded-lg max-w-md">
        <button
          onClick={() => setActiveTab('calculator')}
          className={`flex-1 py-2 px-3 text-xs sm:text-sm font-medium rounded-md transition-colors cursor-pointer flex items-center justify-center gap-2 ${
            activeTab === 'calculator'
              ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Calculator className="w-4 h-4" />
          <span>Cost Estimator</span>
        </button>

        <button
          onClick={() => setActiveTab('book')}
          className={`flex-1 py-2 px-3 text-xs sm:text-sm font-medium rounded-md transition-colors cursor-pointer flex items-center justify-center gap-2 ${
            activeTab === 'book'
              ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Wrench className="w-4 h-4" />
          <span>Book Repair</span>
        </button>

        <button
          onClick={() => setActiveTab('track')}
          className={`flex-1 py-2 px-3 text-xs sm:text-sm font-medium rounded-md transition-colors cursor-pointer flex items-center justify-center gap-2 ${
            activeTab === 'track'
              ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Search className="w-4 h-4" />
          <span>Live Tracker</span>
        </button>
      </div>

      {/* TAB 1: Cost Estimator & Symptom Diagnoser */}
      {activeTab === 'calculator' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Controls Form (7 cols) */}
          <div className="lg:col-span-7 bg-[#0c1220] border border-slate-800 rounded-lg p-6 sm:p-8 space-y-6">
            <h2 className="font-display text-xl font-bold text-white flex items-center gap-2">
              <Calculator className="w-5 h-5 text-cyan-400" />
              Configure Television Specifications
            </h2>

            {/* TV Brand Selector */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-300">Television Brand</label>
              <select
                value={calcBrand}
                onChange={(e) => setCalcBrand(e.target.value)}
                className="w-full bg-[#080d17] border border-slate-700/80 rounded-md px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-400 transition-colors"
              >
                {SUPPORTED_BRANDS.map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </div>

            {/* Screen Size Selection */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-slate-300">Screen Diagonal Size</label>
                <span className="text-xs text-cyan-400 font-mono">{calcSize}</span>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {(['32"', '40"-43"', '50"', '55"', '65"', '75"+'] as ScreenSize[]).map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setCalcSize(size)}
                    className={`py-2 px-2 text-xs font-medium rounded border transition-colors cursor-pointer ${
                      calcSize === size
                        ? 'border-cyan-400 bg-cyan-500/20 text-white font-semibold'
                        : 'border-slate-800 bg-[#080d17] text-slate-400 hover:text-white hover:border-slate-700'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Screen Display Technology */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-300">Display Technology (LCD / LED / CRT)</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {(['LED', 'Smart LED', '4K UHD', 'OLED', 'QLED', 'LCD', 'CRT'] as TVType[]).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setCalcType(t)}
                    className={`py-2 px-3 text-xs font-medium rounded border text-left transition-colors cursor-pointer ${
                      calcType === t
                        ? 'border-cyan-400 bg-cyan-500/20 text-white font-semibold'
                        : 'border-slate-800 bg-[#080d17] text-slate-400 hover:text-white hover:border-slate-700'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Primary Symptom Selector */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-300">Observed Symptom / Issue</label>
              <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                {TV_SYMPTOMS.map((s) => (
                  <div
                    key={s.id}
                    onClick={() => setCalcSymptomId(s.id)}
                    className={`p-3 rounded border text-xs cursor-pointer transition-all ${
                      calcSymptomId === s.id
                        ? 'border-cyan-500 bg-cyan-950/30 text-white'
                        : 'border-slate-800/80 bg-[#080d17] text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between font-semibold">
                      <span>{s.name}</span>
                      <span className="text-[11px] text-slate-400 tabular-nums font-mono">
                        {s.repairDifficulty}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1 line-clamp-1">{s.description}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Diagnosis & Quote Result Card (5 cols) */}
          <div className="lg:col-span-5 bg-gradient-to-b from-[#0e172a] to-[#070b14] border border-cyan-500/30 rounded-lg p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div>
                <span className="text-[11px] uppercase tracking-wider text-cyan-400 font-semibold">Diagnosis Result</span>
                <h3 className="font-display text-lg font-bold text-white">{calcBrand} {calcSize} {calcType}</h3>
              </div>
              <div className="px-2.5 py-1 rounded bg-cyan-950 border border-cyan-700/60 text-cyan-300 text-xs font-mono">
                {selectedSymptom.repairDifficulty}
              </div>
            </div>

            {/* Estimated Price Range */}
            <div className="p-4 rounded-lg bg-[#090d16] border border-slate-800/80 space-y-1">
              <span className="text-xs text-slate-400">Estimated Repair Cost (Parts + Bench Labor):</span>
              <div className="text-3xl font-display font-bold text-cyan-400 tabular-nums">
                ₹{dynamicMinCost.toLocaleString()} – ₹{dynamicMaxCost.toLocaleString()}
              </div>
              <p className="text-[11px] text-slate-500">
                Official service center panel/board swaps typically cost ₹12,000 – ₹35,000.
              </p>
            </div>

            {/* Root Cause & Technical Summary */}
            <div className="space-y-3 text-xs">
              <div>
                <span className="text-slate-400 font-medium block">Likely Root Cause:</span>
                <p className="text-slate-200 mt-0.5 leading-relaxed">{selectedSymptom.rootCause}</p>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2 border-t border-slate-800">
                <div>
                  <span className="text-slate-400 block">Est. Turnaround:</span>
                  <span className="text-white font-semibold flex items-center gap-1 mt-0.5">
                    <Clock className="w-3.5 h-3.5 text-cyan-400" />
                    {selectedSymptom.estTurnaround}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block">Warranty Period:</span>
                  <span className="text-emerald-400 font-semibold flex items-center gap-1 mt-0.5">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    {selectedSymptom.warrantyMonths} Months Warranty
                  </span>
                </div>
              </div>
            </div>

            {/* Call to Actions */}
            <div className="pt-4 space-y-2">
              <button
                onClick={() => {
                  setFormBrand(calcBrand);
                  setFormSize(calcSize);
                  setFormType(calcType);
                  setFormSymptomId(calcSymptomId);
                  setActiveTab('book');
                }}
                className="w-full py-3 px-4 text-xs font-semibold text-slate-900 bg-cyan-400 hover:bg-cyan-300 rounded shadow-md transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Wrench className="w-4 h-4" />
                <span>Book This Repair Now</span>
              </button>

              <a
                href={`https://wa.me/${SHOP_INFO.whatsapp}?text=${encodeURIComponent(
                  `Hello SAI Electronics, I am requesting a quote for my ${calcBrand} ${calcSize} ${calcType} with issue: ${selectedSymptom.name}. Estimated range: ₹${dynamicMinCost} - ₹${dynamicMaxCost}. Please advise.`
                )}`}
                target="_blank"
                rel="noreferrer"
                className="w-full py-2.5 px-4 text-xs font-semibold text-emerald-400 hover:text-emerald-300 bg-emerald-950/30 hover:bg-emerald-950/50 border border-emerald-800/40 rounded transition-colors flex items-center justify-center gap-2 text-center"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Confirm Quote via WhatsApp</span>
              </a>
            </div>

          </div>

        </div>
      )}

      {/* TAB 2: Book Repair & Pickup Form */}
      {activeTab === 'book' && (
        <div className="max-w-3xl mx-auto bg-[#0c1220] border border-slate-800 rounded-lg p-6 sm:p-10 space-y-8">
          
          {bookingSuccessTicket ? (
            /* Booking Success Receipt Card */
            <div className="space-y-6 text-center py-6">
              <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div className="space-y-2">
                <h2 className="font-display text-2xl font-bold text-white">
                  TV Repair Job Successfully Scheduled!
                </h2>
                <p className="text-slate-300 text-sm max-w-md mx-auto">
                  Your appointment has been registered at our workshop. Our technician will contact you to coordinate pickup/arrival.
                </p>
              </div>

              {/* Receipt Ticket Details */}
              <div className="p-6 rounded-lg bg-[#070b14] border border-slate-800 text-left space-y-4 max-w-lg mx-auto">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <div>
                    <span className="text-xs text-slate-400">Repair Job Ticket ID</span>
                    <p className="font-mono text-xl font-bold text-cyan-400">{bookingSuccessTicket.id}</p>
                  </div>
                  <button
                    onClick={() => copyTicketId(bookingSuccessTicket.id)}
                    className="p-2 text-xs text-slate-300 hover:text-white bg-slate-800 rounded border border-slate-700 flex items-center gap-1 cursor-pointer"
                  >
                    {copiedTicket ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    <span>{copiedTicket ? 'Copied' : 'Copy ID'}</span>
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-slate-400">Customer:</span>
                    <p className="font-medium text-white">{bookingSuccessTicket.customerName}</p>
                  </div>
                  <div>
                    <span className="text-slate-400">Phone:</span>
                    <p className="font-medium text-white">{bookingSuccessTicket.phone}</p>
                  </div>
                  <div>
                    <span className="text-slate-400">TV Model:</span>
                    <p className="font-medium text-white">
                      {bookingSuccessTicket.brand} {bookingSuccessTicket.size} ({bookingSuccessTicket.tvType})
                    </p>
                  </div>
                  <div>
                    <span className="text-slate-400">Service Mode:</span>
                    <p className="font-medium text-cyan-400 capitalize">{bookingSuccessTicket.serviceMode}</p>
                  </div>
                  <div className="col-span-2">
                    <span className="text-slate-400">Reported Issue:</span>
                    <p className="font-medium text-white">{bookingSuccessTicket.symptomTitle}</p>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                <button
                  onClick={() => {
                    setActiveTab('track');
                    handleSearchTicket(bookingSuccessTicket.id);
                  }}
                  className="px-5 py-2.5 text-xs font-semibold text-slate-900 bg-cyan-400 hover:bg-cyan-300 rounded transition-colors cursor-pointer"
                >
                  Track This Ticket Live
                </button>

                <button
                  onClick={() => {
                    setBookingSuccessTicket(null);
                    setFormName('');
                    setFormPhone('');
                    setFormAddress('');
                  }}
                  className="px-5 py-2.5 text-xs font-medium text-slate-300 hover:text-white bg-slate-800 rounded border border-slate-700 transition-colors cursor-pointer"
                >
                  Book Another TV
                </button>
              </div>
            </div>
          ) : (
            /* Booking Form */
            <form onSubmit={handleBookingSubmit} className="space-y-6">
              <div className="space-y-1">
                <h2 className="font-display text-xl font-bold text-white">
                  Schedule TV Service or Doorstep Pickup
                </h2>
                <p className="text-xs text-slate-400">
                  Fill in your details below. No upfront payment required; pay only after repair inspection.
                </p>
              </div>

              {/* Service Mode Selector */}
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setFormMode('doorstep')}
                  className={`p-4 rounded-lg border text-left transition-all cursor-pointer ${
                    formMode === 'doorstep'
                      ? 'border-cyan-400 bg-cyan-950/20 text-white'
                      : 'border-slate-800 bg-[#080d17] text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <Truck className="w-5 h-5 text-emerald-400 mb-1" />
                  <p className="text-sm font-semibold text-white">Doorstep Safe Pickup</p>
                  <p className="text-xs text-slate-400">Technician collects TV from your home</p>
                </button>

                <button
                  type="button"
                  onClick={() => setFormMode('workshop')}
                  className={`p-4 rounded-lg border text-left transition-all cursor-pointer ${
                    formMode === 'workshop'
                      ? 'border-cyan-400 bg-cyan-950/20 text-white'
                      : 'border-slate-800 bg-[#080d17] text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <Building2 className="w-5 h-5 text-cyan-400 mb-1" />
                  <p className="text-sm font-semibold text-white">In-Store Walk-In</p>
                  <p className="text-xs text-slate-400">Drop off TV at Station Road workshop</p>
                </button>
              </div>

              {/* Customer Contact Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300">Your Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ramesh Patil"
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    className="w-full bg-[#080d17] border border-slate-700 rounded-md px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-400"
                  />
                  {formErrors.name && <p className="text-xs text-rose-400">{formErrors.name}</p>}
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300">Contact Phone Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 98230 12345"
                    value={formPhone}
                    onChange={(e) => setFormPhone(e.target.value)}
                    className="w-full bg-[#080d17] border border-slate-700 rounded-md px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-400"
                  />
                  {formErrors.phone && <p className="text-xs text-rose-400">{formErrors.phone}</p>}
                </div>
              </div>

              {/* Address (If Doorstep) */}
              {formMode === 'doorstep' && (
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300">Pickup Address & Landmark *</label>
                  <textarea
                    rows={2}
                    required
                    placeholder="Flat/House No., Society Name, Landmark, Area (e.g. Kothrud, Viman Nagar, Hinjewadi)"
                    value={formAddress}
                    onChange={(e) => setFormAddress(e.target.value)}
                    className="w-full bg-[#080d17] border border-slate-700 rounded-md px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-400"
                  />
                  {formErrors.address && <p className="text-xs text-rose-400">{formErrors.address}</p>}
                </div>
              )}

              {/* TV Details */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300">TV Brand</label>
                  <select
                    value={formBrand}
                    onChange={(e) => setFormBrand(e.target.value)}
                    className="w-full bg-[#080d17] border border-slate-700 rounded-md px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
                  >
                    {SUPPORTED_BRANDS.map((b) => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300">Size</label>
                  <select
                    value={formSize}
                    onChange={(e) => setFormSize(e.target.value as ScreenSize)}
                    className="w-full bg-[#080d17] border border-slate-700 rounded-md px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
                  >
                    {(['32"', '40"-43"', '50"', '55"', '65"', '75"+'] as ScreenSize[]).map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300">Display Technology</label>
                  <select
                    value={formType}
                    onChange={(e) => setFormType(e.target.value as TVType)}
                    className="w-full bg-[#080d17] border border-slate-700 rounded-md px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
                  >
                    {(['LED', 'Smart LED', '4K UHD', 'OLED', 'QLED', 'Curved LED'] as TVType[]).map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Observed Issue */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">Primary Problem Description</label>
                <select
                  value={formSymptomId}
                  onChange={(e) => setFormSymptomId(e.target.value)}
                  className="w-full bg-[#080d17] border border-slate-700 rounded-md px-3 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-400"
                >
                  {TV_SYMPTOMS.map((s) => (
                    <option key={s.id} value={s.id}>{s.name}</option>
                  ))}
                </select>
              </div>

              {/* Preferred Slot */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300">Preferred Date</label>
                  <input
                    type="date"
                    value={formDate}
                    onChange={(e) => setFormDate(e.target.value)}
                    className="w-full bg-[#080d17] border border-slate-700 rounded-md px-3.5 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300">Preferred Time Window</label>
                  <select
                    value={formSlot}
                    onChange={(e) => setFormSlot(e.target.value)}
                    className="w-full bg-[#080d17] border border-slate-700 rounded-md px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
                  >
                    <option>Morning (9:30 AM - 1:00 PM)</option>
                    <option>Afternoon (1:00 PM - 5:00 PM)</option>
                    <option>Evening (5:00 PM - 8:30 PM)</option>
                  </select>
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full py-3 px-4 text-xs font-semibold text-slate-900 bg-cyan-400 hover:bg-cyan-300 rounded shadow-md transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Confirm TV Service Request</span>
                </button>
              </div>

            </form>
          )}

        </div>
      )}

      {/* TAB 3: Live Repair Status Tracker */}
      {activeTab === 'track' && (
        <div className="max-w-4xl mx-auto space-y-8">
          
          {/* Tracker Search Box */}
          <div className="bg-[#0c1220] border border-slate-800 rounded-lg p-6 sm:p-8 space-y-4">
            <h2 className="font-display text-xl font-bold text-white flex items-center gap-2">
              <Search className="w-5 h-5 text-cyan-400" />
              Check Status of Ongoing Repair
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              Enter your Job Card / Receipt ID to inspect real-time progress on our testing bench.
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                placeholder="Enter Ticket ID (e.g. SAI-8842)"
                value={searchTicketId}
                onChange={(e) => setSearchTicketId(e.target.value)}
                className="flex-1 bg-[#080d17] border border-slate-700 rounded-md px-4 py-2.5 text-sm text-white uppercase focus:outline-none focus:border-cyan-400 font-mono tracking-wider"
              />
              <button
                onClick={() => handleSearchTicket()}
                className="py-2.5 px-6 text-xs font-semibold text-slate-900 bg-cyan-400 hover:bg-cyan-300 rounded transition-colors cursor-pointer flex items-center justify-center gap-2"
              >
                <Search className="w-4 h-4" />
                <span>Track TV</span>
              </button>
            </div>

            {/* Quick Demo Ticket Chips */}
            <div className="pt-2 flex flex-wrap items-center gap-2 text-xs text-slate-400">
              <span>Quick Demo Tickets:</span>
              {INITIAL_TICKETS.map((t) => (
                <button
                  key={t.id}
                  onClick={() => handleSearchTicket(t.id)}
                  className="px-2.5 py-1 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-cyan-500/40 rounded text-cyan-300 font-mono text-[11px] cursor-pointer"
                >
                  {t.id} ({t.brand} · {t.status})
                </button>
              ))}
            </div>

            {trackError && (
              <div className="p-3 rounded bg-rose-950/40 border border-rose-800/60 text-rose-300 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{trackError}</span>
              </div>
            )}
          </div>

          {/* Ticket Progress Card */}
          {currentTicket && (
            <div className="bg-[#0c1220] border border-slate-800 rounded-lg p-6 sm:p-8 space-y-8">
              
              {/* Ticket Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <span>Job Ticket:</span>
                    <span className="font-mono text-cyan-400 font-bold text-sm">{currentTicket.id}</span>
                    <span aria-hidden="true">·</span>
                    <span>Booked on {currentTicket.dateBooked}</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-white mt-1">
                    {currentTicket.brand} {currentTicket.size} {currentTicket.tvType}
                  </h3>
                </div>

                <div className="text-right">
                  <span className="text-xs text-slate-400">Current Phase:</span>
                  <div className="font-display text-lg font-bold text-emerald-400 capitalize">
                    {currentTicket.status === 'testing' ? '4-Hour Stress Testing' : currentTicket.status}
                  </div>
                </div>
              </div>

              {/* 5-Stage Visual Progress Bar */}
              <div className="space-y-4">
                <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                  Workshop Lifecycle Status:
                </span>

                <div className="grid grid-cols-5 gap-2 text-center text-xs">
                  {[
                    { key: 'received', label: '1. Received' },
                    { key: 'diagnostic', label: '2. Diagnosed' },
                    { key: 'repairing', label: '3. Repairing' },
                    { key: 'testing', label: '4. Testing' },
                    { key: 'ready', label: '5. Ready' },
                  ].map((stage, idx) => {
                    const statusOrder = ['received', 'diagnostic', 'repairing', 'testing', 'ready'];
                    const currentIdx = statusOrder.indexOf(currentTicket.status);
                    const isCompleted = idx <= currentIdx;
                    const isCurrent = idx === currentIdx;

                    return (
                      <div key={stage.key} className="space-y-2">
                        <div
                          className={`h-2 rounded-full transition-all ${
                            isCompleted
                              ? isCurrent
                                ? 'bg-cyan-400 ring-2 ring-cyan-400/30'
                                : 'bg-emerald-500'
                              : 'bg-slate-800'
                          }`}
                        />
                        <span
                          className={`block text-[11px] font-medium ${
                            isCompleted ? 'text-white' : 'text-slate-500'
                          }`}
                        >
                          {stage.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Technician Notes & Laboratory Specs */}
              <div className="p-5 rounded-lg bg-[#070b14] border border-slate-800/80 space-y-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">Assigned Technician:</span>
                  <span className="text-white font-semibold">{currentTicket.technicianName}</span>
                </div>

                <div className="text-xs space-y-1">
                  <span className="text-slate-400">Live Bench Observations:</span>
                  <p className="text-slate-200 leading-relaxed bg-[#0c1220] p-3 rounded border border-slate-800">
                    "{currentTicket.technicianNotes}"
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs border-t border-slate-800">
                  <div>
                    <span className="text-slate-400">Estimated Delivery:</span>
                    <p className="text-white font-medium">{currentTicket.estimatedCompletion}</p>
                  </div>
                  <div>
                    <span className="text-slate-400">Estimated Cost:</span>
                    <p className="text-cyan-400 font-bold tabular-nums font-mono">{currentTicket.estimatedCost}</p>
                  </div>
                  <div>
                    <span className="text-slate-400">Service Mode:</span>
                    <p className="text-white font-medium capitalize">{currentTicket.serviceMode}</p>
                  </div>
                </div>
              </div>

              {/* Direct Support for Ticket */}
              <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800">
                <span className="text-xs text-slate-400">Need direct bench photos or video verification?</span>
                <a
                  href={`https://wa.me/${SHOP_INFO.whatsapp}?text=${encodeURIComponent(
                    `Hello SAI Electronics, I am checking the status for TV Job #${currentTicket.id} (${currentTicket.brand} ${currentTicket.size}). Could you share a live update or photo from the bench?`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="py-2 px-4 text-xs font-semibold text-emerald-400 hover:text-emerald-300 bg-emerald-950/30 border border-emerald-800/40 rounded flex items-center gap-1.5"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Request Live Photo on WhatsApp</span>
                </a>
              </div>

            </div>
          )}

        </div>
      )}

    </div>
  );
};
