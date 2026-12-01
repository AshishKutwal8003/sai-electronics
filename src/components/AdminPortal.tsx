import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Lock, 
  User, 
  Search, 
  Filter, 
  Plus, 
  RefreshCw, 
  Phone, 
  MessageSquare, 
  Printer, 
  Edit3, 
  Trash2, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  Tv, 
  MapPin, 
  Wrench, 
  DollarSign, 
  LogOut,
  Calendar,
  Eye,
  X,
  Truck,
  Send,
  FileText
} from 'lucide-react';
import { useAuth, WhatsAppBookingRecord, ADMIN_EMAIL, ADMIN_PASSWORD } from '../context/AuthContext';
import { SHOP_INFO, TV_SYMPTOMS, SUPPORTED_BRANDS, OWNER_IMAGE } from '../data/mockData';

export const AdminPortal: React.FC = () => {
  const { 
    isAdmin, 
    adminLogin, 
    logout, 
    getAllBookings, 
    createAdminBooking, 
    updateBooking, 
    deleteBooking 
  } = useAuth();

  // Login Form State
  const [email, setEmail] = useState(ADMIN_EMAIL);
  const [password, setPassword] = useState(ADMIN_PASSWORD);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Dashboard Data State
  const [bookings, setBookings] = useState<WhatsAppBookingRecord[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [serviceFilter, setServiceFilter] = useState<string>('all');

  // Modals State
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedJobCard, setSelectedJobCard] = useState<WhatsAppBookingRecord | null>(null);
  const [editingBooking, setEditingBooking] = useState<WhatsAppBookingRecord | null>(null);

  // New Booking Form State
  const [newName, setNewName] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newAddress, setNewAddress] = useState('Sukhasagar Nagar, Pune');
  const [newBrand, setNewBrand] = useState('Samsung');
  const [newTvType, setNewTvType] = useState('Smart LED');
  const [newSize, setNewSize] = useState('40"-43"');
  const [newSymptom, setNewSymptom] = useState(TV_SYMPTOMS[0].name);
  const [newEstimatedCost, setNewEstimatedCost] = useState('₹2,400');
  const [newAdvancePaid, setNewAdvancePaid] = useState('₹500');
  const [newServiceMode, setNewServiceMode] = useState<'doorstep' | 'workshop'>('doorstep');
  const [newPromisedDate, setNewPromisedDate] = useState(() => {
    const tomorrow = new Date(Date.now() + 86400000);
    return tomorrow.toISOString().split('T')[0];
  });
  const [newNotes, setNewNotes] = useState('Nitin Kutwal inspected TV at Sukhasagar Nagar workshop.');
  const [formError, setFormError] = useState<string | null>(null);
  const [isSavingBooking, setIsSavingBooking] = useState(false);

  useEffect(() => {
    if (isAdmin) {
      loadBookings();
    }
  }, [isAdmin]);

  const loadBookings = async () => {
    setIsLoading(true);
    try {
      const data = await getAllBookings();
      setBookings(data);
    } catch (e) {
      console.error(e);
    }
    setIsLoading(false);
  };

  const handleAdminLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setIsLoggingIn(true);
    try {
      await adminLogin(email, password);
      setIsLoggingIn(false);
      loadBookings();
    } catch (err: any) {
      setIsLoggingIn(false);
      setLoginError(err.message || 'अवैध ॲडमिन क्रेडेंशियल (Login Failed)');
    }
  };

  const handleStatusChange = async (id: string, newStatus: WhatsAppBookingRecord['status']) => {
    await updateBooking(id, { status: newStatus });
    setBookings(prev => prev.map(b => b.id === id ? { ...b, status: newStatus } : b));
  };

  const handleDeleteBooking = async (id: string) => {
    if (window.confirm(`खरोखर बुकिंग ${id} हटवायचे आहे का? (Are you sure you want to delete this booking?)`)) {
      await deleteBooking(id);
      setBookings(prev => prev.filter(b => b.id !== id));
    }
  };

  const handleCreateBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (!newName.trim() || !newPhone.trim()) {
      setFormError('कृपया नाव आणि मोबाईल नंबर भरा (Please enter customer name and phone)');
      return;
    }

    setIsSavingBooking(true);
    try {
      const newId = `SAI-${Math.floor(1000 + Math.random() * 9000)}`;
      await createAdminBooking({
        id: newId,
        userId: 'admin_created',
        customerName: newName.trim(),
        customerPhone: newPhone.trim(),
        address: newAddress.trim() || 'Sukhasagar Nagar, Ambamata Mandir Back Side, Pune',
        tvBrand: newBrand,
        tvType: newTvType,
        tvSize: newSize,
        symptomTitle: newSymptom,
        estimatedCost: newEstimatedCost,
        advancePaid: newAdvancePaid,
        serviceMode: newServiceMode,
        whatsappNumber: SHOP_INFO.primaryPhone,
        status: 'confirmed',
        promisedDate: newPromisedDate,
        assignedTechnician: 'Nitin Kutwal',
        notes: newNotes
      });

      setIsSavingBooking(false);
      setIsAddModalOpen(false);

      // Reset Form
      setNewName('');
      setNewPhone('');
      loadBookings();
    } catch (err: any) {
      setIsSavingBooking(false);
      setFormError('बुकिंग सेव्ह करताना अडचण आली (Error creating booking)');
    }
  };

  const sendCustomerWhatsAppUpdate = (booking: WhatsAppBookingRecord) => {
    const statusMarathiMap: Record<string, string> = {
      pending_whatsapp: 'प्राप्त (Received)',
      confirmed: 'कन्फर्म (Confirmed)',
      diagnostic: 'तपासणी सुरू (Inspection & Diagnosis)',
      repairing: 'दुरुस्ती चालू (In Repair)',
      testing: 'क्वालिटी टेस्टिंग सुरू (Burn-in Stress Testing)',
      ready: 'तयार - डिलिव्हरीसाठी उपलब्ध (Ready for Delivery)',
      completed: 'पूर्ण (Completed)',
      delivered: 'डिलिव्हर झाले (Delivered)'
    };

    const statusText = statusMarathiMap[booking.status] || booking.status;
    const msg = `॥ श्री साई समर्थ ॥
नमस्कार ${booking.customerName} जी,
आपल्या टीव्ही दुरुस्तीचे ताजे अपडेट (श्री साई इलेक्ट्रॉनिक्स, सुखसागर नगर):

• जॉब कार्ड / बुकिंग ID: ${booking.id}
• टीव्ही: ${booking.tvBrand} (${booking.tvSize || ''})
• समस्या: ${booking.symptomTitle}
• सद्यस्थिती (Status): ${statusText}
• अंदाजित खर्च: ${booking.estimatedCost || 'तपासणीनंतर कळवले जाईल'}
${booking.advancePaid ? `• जमा रक्कम: ${booking.advancePaid}` : ''}
${booking.notes ? `• टेक्निशियन टीप: ${booking.notes}` : ''}

संपर्क: नितिन कुतवळ (मालक)
मोबाईल: ${SHOP_INFO.primaryPhone} / ${SHOP_INFO.secondaryPhone}
पत्ता: ${SHOP_INFO.address}, पुणे.`;

    const cleanPhone = booking.customerPhone.replace(/[^0-9]/g, '');
    const phoneTarget = cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone;
    window.open(`https://wa.me/${phoneTarget}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  // Filter Bookings
  const filteredBookings = bookings.filter(b => {
    const matchesSearch = 
      (b.customerName || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (b.customerPhone || '').includes(searchQuery) ||
      (b.id || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (b.tvBrand || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (b.symptomTitle || '').toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === 'all' || b.status === statusFilter;
    const matchesService = serviceFilter === 'all' || b.serviceMode === serviceFilter;

    return matchesSearch && matchesStatus && matchesService;
  });

  // Calculate Metrics
  const totalCount = bookings.length;
  const inProgressCount = bookings.filter(b => b.status === 'repairing' || b.status === 'diagnostic').length;
  const testingCount = bookings.filter(b => b.status === 'testing').length;
  const readyCount = bookings.filter(b => b.status === 'ready').length;
  const doorstepCount = bookings.filter(b => b.serviceMode === 'doorstep').length;

  // ==========================================
  // VIEW 1: ADMIN LOGIN SCREEN (If not logged in)
  // ==========================================
  if (!isAdmin) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-[#0c1322] border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in duration-300">
          <div className="bg-gradient-to-r from-amber-500 via-cyan-500 to-emerald-500 h-1.5 w-full" />
          
          <div className="p-6 sm:p-8 space-y-6">
            <div className="text-center space-y-3">
              <span className="text-xs text-amber-400 font-semibold">{SHOP_INFO.blessing}</span>
              <div className="w-20 h-20 mx-auto rounded-full p-1 bg-gradient-to-tr from-amber-400 to-cyan-400 shadow-xl overflow-hidden">
                <img
                  src={OWNER_IMAGE}
                  alt="Nitin Kutwal - Owner"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top rounded-full"
                />
              </div>
              <div className="space-y-1">
                <div className="flex items-center justify-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-cyan-400" />
                  <h1 className="font-display text-2xl font-bold text-white tracking-tight">
                    मालक व ॲडमिन पोर्टल
                  </h1>
                </div>
                <p className="text-xs text-slate-300">
                  नितिन कुतवळ (Nitin Kutwal) · श्री साई इलेक्ट्रॉनिक्स
                </p>
              </div>
            </div>

            {loginError && (
              <div className="p-3 rounded-lg bg-rose-950/60 border border-rose-500/40 text-rose-300 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
                <span>{loginError}</span>
              </div>
            )}

            <form onSubmit={handleAdminLoginSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">ॲडमिन ईमेल (Admin Email)</label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#080d17] border border-slate-700 rounded-lg pl-9 pr-3 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-400 font-mono"
                    placeholder="nitinkutwal27830@gmail.com"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">पासवर्ड (Password)</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-[#080d17] border border-slate-700 rounded-lg pl-9 pr-3 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-400 font-mono"
                    placeholder="••••••"
                  />
                </div>
              </div>

              {/* Pre-fill Helper Button */}
              <button
                type="button"
                onClick={() => {
                  setEmail(ADMIN_EMAIL);
                  setPassword(ADMIN_PASSWORD);
                }}
                className="w-full py-1.5 px-3 rounded bg-slate-900 border border-slate-800 text-[11px] text-cyan-400 hover:text-cyan-300 hover:bg-slate-800/80 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>अधिकृत ॲडमिन क्रेडेंशियल भरा (nitinkutwal27830@gmail.com)</span>
              </button>

              <button
                type="submit"
                disabled={isLoggingIn}
                className="w-full py-3 px-4 rounded-lg bg-gradient-to-r from-cyan-400 to-cyan-300 hover:from-cyan-300 hover:to-cyan-200 text-slate-950 font-bold text-xs shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isLoggingIn ? (
                  <span>पडताळणी होत आहे (Verifying)...</span>
                ) : (
                  <>
                    <Lock className="w-4 h-4" />
                    <span>ॲडमिन पोर्टलमध्ये प्रवेश करा (Sign In)</span>
                  </>
                )}
              </button>
            </form>

            <div className="pt-2 border-t border-slate-800 text-center text-[11px] text-slate-500">
              सुरक्षित ॲडमिन पॅनेल · केवळ नितिन कुतवळ यांच्या वापरासाठी
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================
  // VIEW 2: LOGGED-IN ADMIN DASHBOARD
  // ==========================================
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in duration-300">
      
      {/* 1. Header Toolbar */}
      <div className="bg-[#0c1322] border border-slate-800 rounded-2xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center gap-4">
          <div className="relative shrink-0">
            <div className="w-16 h-16 rounded-full p-0.5 bg-gradient-to-tr from-amber-400 to-cyan-400 shadow-md overflow-hidden">
              <img
                src={OWNER_IMAGE}
                alt="Nitin Kutwal - Admin"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top rounded-full"
              />
            </div>
            <span className="absolute bottom-0 right-0 w-4 h-4 bg-emerald-500 border-2 border-[#0c1322] rounded-full" title="Active Admin" />
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-400 uppercase tracking-wider">
              <span>{SHOP_INFO.blessing}</span>
              <span className="text-slate-600">·</span>
              <span className="text-emerald-400 font-bold">अधिकृत मालक पोर्टल (Nitin Kutwal)</span>
            </div>
            <h1 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
              श्री साई इलेक्ट्रॉनिक्स — ॲडमिन डॅशबोर्ड
            </h1>
            <p className="text-xs text-slate-300 flex flex-wrap items-center gap-2">
              <span className="text-cyan-300 font-mono font-semibold">{ADMIN_EMAIL}</span>
              <span className="text-slate-600">|</span>
              <span className="text-slate-400">सुखसागर नगर, पुणे</span>
              <span className="text-slate-600">|</span>
              <span className="text-emerald-400 font-mono">मो. {SHOP_INFO.primaryPhone}</span>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto">
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="flex-1 md:flex-none py-2.5 px-4 rounded-lg bg-gradient-to-r from-emerald-400 to-cyan-400 hover:from-emerald-300 hover:to-cyan-300 text-slate-950 font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>नवीन बुकिंग जोडा (Add Booking)</span>
          </button>

          <button
            onClick={loadBookings}
            disabled={isLoading}
            className="p-2.5 rounded-lg bg-slate-900 border border-slate-700 hover:bg-slate-800 text-slate-300 hover:text-white transition-colors cursor-pointer"
            title="रिफ्रेश करा (Refresh)"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin text-cyan-400' : ''}`} />
          </button>

          <button
            onClick={logout}
            className="py-2.5 px-3 rounded-lg bg-rose-950/60 border border-rose-800/80 hover:bg-rose-900/80 text-rose-300 text-xs font-medium transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>लॉगआउट</span>
          </button>
        </div>
      </div>

      {/* 2. KPI Metrics Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
        <div className="p-4 rounded-xl bg-[#090e1a] border border-slate-800 space-y-1">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">एकूण बुकिंग्ज</span>
          <p className="font-display text-2xl font-bold text-white">{totalCount}</p>
          <span className="text-[10px] text-slate-500">ग्राहकांकडून व काउंटरवरून</span>
        </div>

        <div className="p-4 rounded-xl bg-[#090e1a] border border-slate-800 space-y-1">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-400">दुरुस्ती सुरू</span>
          <p className="font-display text-2xl font-bold text-amber-300">{inProgressCount}</p>
          <span className="text-[10px] text-slate-500">मदरबोर्ड / पॅनल वर्क</span>
        </div>

        <div className="p-4 rounded-xl bg-[#090e1a] border border-slate-800 space-y-1">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-cyan-400">क्वालिटी टेस्टिंग</span>
          <p className="font-display text-2xl font-bold text-cyan-300">{testingCount}</p>
          <span className="text-[10px] text-slate-500">४ तास बर्न-इन टेस्ट</span>
        </div>

        <div className="p-4 rounded-xl bg-[#090e1a] border border-slate-800 space-y-1">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-400">तयार / डिलिव्हरी</span>
          <p className="font-display text-2xl font-bold text-emerald-300">{readyCount}</p>
          <span className="text-[10px] text-slate-500">ग्राहक पिकअपसाठी रेडी</span>
        </div>

        <div className="p-4 rounded-xl bg-[#090e1a] border border-slate-800 space-y-1 col-span-2 sm:col-span-1">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-purple-400">घरपोच होम सर्व्हिस</span>
          <p className="font-display text-2xl font-bold text-purple-300">{doorstepCount}</p>
          <span className="text-[10px] text-slate-500">सुखसागर नगर / पुणे</span>
        </div>
      </div>

      {/* 3. Search and Filters Bar */}
      <div className="bg-[#0c1322] border border-slate-800 rounded-xl p-4 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="नाव, मोबाईल, जॉब कार्ड ID, टीव्ही मॉडेलवरून शोधा..."
            className="w-full bg-[#080d17] border border-slate-700 rounded-lg pl-9 pr-4 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-[#080d17] border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
          >
            <option value="all">सर्व स्थिती (All Status)</option>
            <option value="pending_whatsapp">प्राप्त / व्हॉट्सॲप कोट (Received)</option>
            <option value="confirmed">कन्फर्म झाले (Confirmed)</option>
            <option value="diagnostic">तपासणी (Diagnostic)</option>
            <option value="repairing">दुरुस्ती चालू (In Repair)</option>
            <option value="testing">टेस्टिंग (Testing)</option>
            <option value="ready">डिलिव्हरीसाठी तयार (Ready)</option>
            <option value="delivered">डिलिव्हर झाले (Delivered)</option>
          </select>

          {/* Service Mode Filter */}
          <select
            value={serviceFilter}
            onChange={(e) => setServiceFilter(e.target.value)}
            className="bg-[#080d17] border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
          >
            <option value="all">सर्व मोड्स (All Modes)</option>
            <option value="doorstep">घरपोच सेवा (Doorstep)</option>
            <option value="workshop">कार्यशाळा भेट (Workshop)</option>
          </select>
        </div>
      </div>

      {/* 4. Bookings Management Table / Cards */}
      <div className="space-y-4">
        <div className="flex items-center justify-between text-xs text-slate-400 px-1">
          <span>दिसत आहेत: <strong className="text-white">{filteredBookings.length}</strong> बुकिंग्ज</span>
          <span>मालक: नितिन कुतवळ (९८५०१९५८०८ / ९५२९६०८००३)</span>
        </div>

        {filteredBookings.length === 0 ? (
          <div className="py-16 text-center bg-[#090e1a] rounded-2xl border border-slate-800 p-8 space-y-3">
            <Tv className="w-12 h-12 text-slate-600 mx-auto" />
            <h3 className="text-base font-bold text-white">कोणतीही बुकिंग सापडली नाही</h3>
            <p className="text-xs text-slate-400 max-w-sm mx-auto">
              शोध निकष बदला किंवा "+ नवीन बुकिंग जोडा" बटण वापरून नवीन जॉब कार्ड नोंदवा.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {filteredBookings.map((b) => (
              <div
                key={b.id}
                className="bg-[#0b111e] border border-slate-800 rounded-xl p-5 hover:border-slate-700 transition-all space-y-4"
              >
                {/* Row 1: Header (ID, Date, Brand, Status Dropdown) */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-800/80">
                  <div className="flex items-center gap-3">
                    <span className="font-mono font-bold text-sm text-cyan-400 bg-cyan-950/60 border border-cyan-800 px-2.5 py-1 rounded">
                      #{b.id}
                    </span>
                    <div>
                      <h3 className="font-bold text-white text-sm">
                        {b.tvBrand} {b.tvSize || ''} ({b.tvType || 'LED'})
                      </h3>
                      <p className="text-[11px] text-slate-400">
                        समस्या: <span className="text-amber-300 font-medium">{b.symptomTitle}</span>
                      </p>
                    </div>
                  </div>

                  {/* Quick Status Updater */}
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] text-slate-400 hidden sm:inline">स्थिती:</span>
                    <select
                      value={b.status}
                      onChange={(e) => handleStatusChange(b.id!, e.target.value as any)}
                      className={`text-xs font-semibold rounded-lg px-2.5 py-1.5 border transition-colors cursor-pointer ${
                        b.status === 'ready' 
                          ? 'bg-emerald-950 text-emerald-300 border-emerald-700'
                          : b.status === 'repairing' || b.status === 'diagnostic'
                          ? 'bg-amber-950 text-amber-300 border-amber-700'
                          : b.status === 'testing'
                          ? 'bg-cyan-950 text-cyan-300 border-cyan-700'
                          : 'bg-slate-900 text-slate-300 border-slate-700'
                      }`}
                    >
                      <option value="pending_whatsapp">प्राप्त (Received)</option>
                      <option value="confirmed">कन्फर्म (Confirmed)</option>
                      <option value="diagnostic">तपासणी (Diagnostic)</option>
                      <option value="repairing">दुरुस्ती सुरू (Repairing)</option>
                      <option value="testing">टेस्टिंग (Testing)</option>
                      <option value="ready">डिलिव्हरीसाठी तयार (Ready)</option>
                      <option value="delivered">डिलिव्हर झाले (Delivered)</option>
                    </select>
                  </div>
                </div>

                {/* Row 2: Customer Info & Location */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div className="space-y-0.5">
                    <span className="text-slate-500 font-medium">ग्राहक माहिती:</span>
                    <p className="font-semibold text-white">{b.customerName}</p>
                    <div className="flex items-center gap-2 pt-0.5">
                      <a 
                        href={`tel:${b.customerPhone}`} 
                        className="text-cyan-400 hover:underline flex items-center gap-1 font-mono font-bold"
                      >
                        <Phone className="w-3 h-3" />
                        {b.customerPhone}
                      </a>
                    </div>
                  </div>

                  <div className="space-y-0.5">
                    <span className="text-slate-500 font-medium">पत्ता व सर्व्हिस मोड:</span>
                    <p className="text-slate-300 flex items-start gap-1">
                      <MapPin className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{b.address || 'दुकान भेट (Workshop Walk-in)'}</span>
                    </p>
                    <p className="text-[11px] text-emerald-400 font-semibold pt-0.5">
                      {b.serviceMode === 'doorstep' ? '★ घरपोच सुरक्षित होम सर्व्हिस ★' : 'दुकान कार्यशाळा भेट'}
                    </p>
                  </div>

                  <div className="space-y-0.5">
                    <span className="text-slate-500 font-medium">अंदाजपत्रक व टीप:</span>
                    <p className="text-slate-200">
                      अंदाजित: <strong className="text-cyan-400">{b.estimatedCost || '₹1,500'}</strong>
                      {b.advancePaid ? ` · ॲडव्हान्स: ${b.advancePaid}` : ''}
                    </p>
                    {b.notes && (
                      <p className="text-[11px] text-slate-400 italic line-clamp-1">
                        "{b.notes}"
                      </p>
                    )}
                  </div>
                </div>

                {/* Row 3: Action Buttons */}
                <div className="pt-2 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2">
                    {/* WhatsApp Update Button to Customer */}
                    <button
                      onClick={() => sendCustomerWhatsAppUpdate(b)}
                      className="py-1.5 px-3 rounded-lg bg-emerald-950/70 border border-emerald-700/80 hover:bg-emerald-900 text-emerald-300 font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <MessageSquare className="w-3.5 h-3.5 fill-current" />
                      <span>ग्राहकाला व्हॉट्सॲप अपडेट पाठवा (Send WhatsApp)</span>
                    </button>

                    {/* Print / View Job Card Button */}
                    <button
                      onClick={() => setSelectedJobCard(b)}
                      className="py-1.5 px-3 rounded-lg bg-slate-900 border border-slate-700 hover:bg-slate-800 text-slate-300 hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span>जॉब कार्ड पावती (Job Card)</span>
                    </button>
                  </div>

                  {/* Delete Button */}
                  <button
                    onClick={() => handleDeleteBooking(b.id!)}
                    className="p-1.5 rounded text-slate-500 hover:text-rose-400 hover:bg-rose-950/40 transition-colors cursor-pointer"
                    title="हटवा (Delete)"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

              </div>
            ))}
          </div>
        )}
      </div>

      {/* ==========================================
          MODAL 1: ADD NEW BOOKING FROM ADMIN END
          ========================================== */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto">
          <div className="relative w-full max-w-xl bg-[#0c1322] border border-slate-700 rounded-2xl shadow-2xl overflow-hidden my-8">
            <div className="p-6 pb-4 border-b border-slate-800 flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold text-amber-400">{SHOP_INFO.blessing}</span>
                <h2 className="font-display text-xl font-bold text-white mt-0.5">
                  नवीन टीव्ही जॉब कार्ड नोंदणी (Add Customer Booking)
                </h2>
                <p className="text-xs text-slate-400">
                  काउंटरवर आलेल्या अथवा फोन केलेल्या ग्राहकाची नोंद थेट ॲडमिन पॅनेलमधून करा.
                </p>
              </div>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateBookingSubmit} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
              {formError && (
                <div className="p-3 rounded bg-rose-950/60 border border-rose-500/40 text-rose-300 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
                  <span>{formError}</span>
                </div>
              )}

              {/* Service Mode */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setNewServiceMode('doorstep')}
                  className={`p-3 rounded-lg border text-left transition-all cursor-pointer ${
                    newServiceMode === 'doorstep'
                      ? 'border-cyan-400 bg-cyan-950/40 text-white'
                      : 'border-slate-800 bg-[#080d17] text-slate-400'
                  }`}
                >
                  <div className="flex items-center gap-1.5 font-semibold text-xs text-white">
                    <Truck className="w-4 h-4 text-emerald-400" />
                    <span>घरपोच सर्व्हिस / पिकअप</span>
                  </div>
                  <p className="text-[10px] text-slate-400 mt-1">सुखसागर नगर / कात्रज / बिबवेवाडी</p>
                </button>

                <button
                  type="button"
                  onClick={() => setNewServiceMode('workshop')}
                  className={`p-3 rounded-lg border text-left transition-all cursor-pointer ${
                    newServiceMode === 'workshop'
                      ? 'border-cyan-400 bg-cyan-950/40 text-white'
                      : 'border-slate-800 bg-[#080d17] text-slate-400'
                  }`}
                >
                  <div className="flex items-center gap-1.5 font-semibold text-xs text-white">
                    <MapPin className="w-4 h-4 text-cyan-400" />
                    <span>दुकान भेट (Workshop Walk-in)</span>
                  </div>
                  <p className="text-[10px] text-slate-400 mt-1">अंबामाता मंदिर मागच्या बाजूला</p>
                </button>
              </div>

              {/* Customer Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-300">ग्राहकाचे नाव (Customer Name) *</label>
                  <input
                    type="text"
                    required
                    placeholder="उदा. राहुल जाधव"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    className="w-full bg-[#080d17] border border-slate-700 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-300">मोबाईल / व्हॉट्सॲप नंबर *</label>
                  <input
                    type="tel"
                    required
                    placeholder="१० अंकी मोबाईल नंबर"
                    value={newPhone}
                    onChange={(e) => setNewPhone(e.target.value)}
                    className="w-full bg-[#080d17] border border-slate-700 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
                  />
                </div>
              </div>

              {/* Address */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">ग्राहकाचा पत्ता / परिसर (Address / Area)</label>
                <input
                  type="text"
                  placeholder="उदा. सुखसागर नगर, अंबामाता मंदिर जवळ, पुणे"
                  value={newAddress}
                  onChange={(e) => setNewAddress(e.target.value)}
                  className="w-full bg-[#080d17] border border-slate-700 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
                />
              </div>

              {/* TV Specifications */}
              <div className="grid grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-300">टीव्ही ब्रँड</label>
                  <select
                    value={newBrand}
                    onChange={(e) => setNewBrand(e.target.value)}
                    className="w-full bg-[#080d17] border border-slate-700 rounded px-2.5 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
                  >
                    {SUPPORTED_BRANDS.map(b => <option key={b} value={b}>{b}</option>)}
                    <option value="CRT TV">CRT TV</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-300">प्रकार (Type)</label>
                  <select
                    value={newTvType}
                    onChange={(e) => setNewTvType(e.target.value)}
                    className="w-full bg-[#080d17] border border-slate-700 rounded px-2.5 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
                  >
                    <option>Smart LED</option>
                    <option>4K UHD</option>
                    <option>OLED</option>
                    <option>QLED</option>
                    <option>LCD</option>
                    <option>CRT</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-300">आकार (Size)</label>
                  <select
                    value={newSize}
                    onChange={(e) => setNewSize(e.target.value)}
                    className="w-full bg-[#080d17] border border-slate-700 rounded px-2.5 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
                  >
                    <option>32"</option>
                    <option>40"-43"</option>
                    <option>50"-55"</option>
                    <option>65"+</option>
                    <option>CRT 14"-21"</option>
                  </select>
                </div>
              </div>

              {/* Symptom */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">दुरुस्ती समस्या (Symptom / Problem)</label>
                <select
                  value={newSymptom}
                  onChange={(e) => setNewSymptom(e.target.value)}
                  className="w-full bg-[#080d17] border border-slate-700 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
                >
                  {TV_SYMPTOMS.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
                </select>
              </div>

              {/* Estimates */}
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-300">अंदाजित खर्च (Estimated Cost)</label>
                  <input
                    type="text"
                    placeholder="उदा. ₹2,400"
                    value={newEstimatedCost}
                    onChange={(e) => setNewEstimatedCost(e.target.value)}
                    className="w-full bg-[#080d17] border border-slate-700 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-300">जमा ॲडव्हान्स (Advance Paid)</label>
                  <input
                    type="text"
                    placeholder="उदा. ₹500"
                    value={newAdvancePaid}
                    onChange={(e) => setNewAdvancePaid(e.target.value)}
                    className="w-full bg-[#080d17] border border-slate-700 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
                  />
                </div>
              </div>

              {/* Promised Date */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">डिलिव्हरीची तारीख (Promised Date)</label>
                <input
                  type="date"
                  value={newPromisedDate}
                  onChange={(e) => setNewPromisedDate(e.target.value)}
                  className="w-full bg-[#080d17] border border-slate-700 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
                />
              </div>

              {/* Internal Notes */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">टेक्निशियन टीप (Internal Notes)</label>
                <textarea
                  rows={2}
                  value={newNotes}
                  onChange={(e) => setNewNotes(e.target.value)}
                  placeholder="उदा. पॅनल COF लेसर बॉन्डिंग आवश्यक, रिमोट सोबत दिला आहे"
                  className="w-full bg-[#080d17] border border-slate-700 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSavingBooking}
                  className="w-full py-3 px-4 rounded-lg bg-gradient-to-r from-emerald-400 to-cyan-400 hover:from-emerald-300 hover:to-cyan-300 text-slate-950 font-bold text-xs shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  <Plus className="w-4 h-4" />
                  <span>{isSavingBooking ? 'जॉब कार्ड तयार होत आहे...' : 'जॉब कार्ड तयार करा व सेव्ह करा'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==========================================
          MODAL 2: PRINTABLE JOB CARD / RECEIPT
          ========================================== */}
      {selectedJobCard && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-lg bg-white text-slate-950 rounded-2xl shadow-2xl p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="text-center border-b border-slate-300 pb-4 space-y-1">
              <p className="text-xs font-bold text-amber-700">{SHOP_INFO.blessing}</p>
              <h2 className="font-display text-2xl font-black tracking-tight text-slate-900">
                {SHOP_INFO.marathiName}
              </h2>
              <p className="text-xs text-slate-700 font-semibold">{SHOP_INFO.name}</p>
              <p className="text-[11px] text-slate-600">
                {SHOP_INFO.address}, पुणे - ४११०४६
              </p>
              <p className="text-xs font-mono font-bold text-slate-900 pt-1">
                मोबाईल: {SHOP_INFO.primaryPhone} / {SHOP_INFO.secondaryPhone}
              </p>
            </div>

            {/* Job Card Title & ID */}
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-500">REPAIR JOB CARD / पावती</span>
                <p className="font-mono text-xl font-bold text-cyan-800">#{selectedJobCard.id}</p>
              </div>
              <div className="text-right text-xs text-slate-600">
                <p>तारीख: {new Date().toLocaleDateString('en-IN')}</p>
                <p className="font-semibold text-emerald-700">
                  {selectedJobCard.serviceMode === 'doorstep' ? 'होम सर्व्हिस पिकअप' : 'कार्यशाळा तपासणी'}
                </p>
              </div>
            </div>

            {/* Customer & TV Specs */}
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div className="space-y-1">
                <p className="text-slate-500 font-bold uppercase text-[10px]">ग्राहक माहिती (Customer)</p>
                <p className="font-bold text-slate-900 text-sm">{selectedJobCard.customerName}</p>
                <p className="font-mono">{selectedJobCard.customerPhone}</p>
                <p className="text-slate-600 leading-snug">{selectedJobCard.address}</p>
              </div>

              <div className="space-y-1 text-right">
                <p className="text-slate-500 font-bold uppercase text-[10px]">टीव्ही तपशील (TV Details)</p>
                <p className="font-bold text-slate-900 text-sm">{selectedJobCard.tvBrand} {selectedJobCard.tvSize || ''}</p>
                <p className="text-slate-700">{selectedJobCard.tvType || 'Smart LED'}</p>
                <p className="text-slate-600 text-[11px]">समस्या: {selectedJobCard.symptomTitle}</p>
              </div>
            </div>

            {/* Pricing Box */}
            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg flex items-center justify-between text-xs">
              <div>
                <span className="text-slate-500 text-[10px] uppercase font-bold">अंदाजित दुरुस्ती खर्च</span>
                <p className="font-display text-lg font-bold text-slate-900">{selectedJobCard.estimatedCost || '₹2,400'}</p>
              </div>
              {selectedJobCard.advancePaid && (
                <div className="text-right">
                  <span className="text-slate-500 text-[10px] uppercase font-bold">जमा ॲडव्हान्स</span>
                  <p className="font-mono text-base font-bold text-emerald-700">{selectedJobCard.advancePaid}</p>
                </div>
              )}
            </div>

            {/* Warranty & Signature */}
            <div className="pt-4 border-t border-slate-200 flex items-end justify-between text-[11px]">
              <div className="space-y-1 text-slate-500 max-w-xs">
                <p>• बदललेल्या ओईएम सुट्या भागांवर अधिकृत वॉरंटी दिली जाईल.</p>
                <p>• दुरुस्तीनंतर ४ तास तांत्रिक चाचणी घेतली जाईल.</p>
              </div>

              <div className="text-right space-y-2">
                <div className="h-8 flex items-end justify-end">
                  <span className="font-serif italic font-bold text-slate-800 text-sm">Nitin Kutwal</span>
                </div>
                <p className="border-t border-slate-400 pt-1 font-bold text-slate-900 text-[10px]">
                  अधिकृत स्वाक्षरी (श्री साई इलेक्ट्रॉनिक्स)
                </p>
              </div>
            </div>

            {/* Buttons */}
            <div className="pt-2 flex items-center justify-between gap-3">
              <button
                onClick={() => window.print()}
                className="py-2.5 px-4 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>प्रिंट करा (Print Job Card)</span>
              </button>

              <button
                onClick={() => setSelectedJobCard(null)}
                className="py-2.5 px-4 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-lg text-xs font-semibold cursor-pointer"
              >
                बंद करा (Close)
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
