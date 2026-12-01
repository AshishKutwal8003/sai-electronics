import React, { useEffect, useState } from 'react';
import { 
  X, 
  Clock, 
  CheckCircle2, 
  Tv, 
  MapPin, 
  Phone, 
  MessageSquare, 
  ExternalLink,
  Wrench,
  AlertCircle
} from 'lucide-react';
import { useAuth, WhatsAppBookingRecord } from '../context/AuthContext';
import { SHOP_INFO } from '../data/mockData';

interface UserBookingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNewBookingClick: () => void;
}

export const UserBookingsModal: React.FC<UserBookingsModalProps> = ({
  isOpen,
  onClose,
  onNewBookingClick
}) => {
  const { currentUser, userProfile, getUserBookings, logout, permissionWarning } = useAuth();
  const [bookings, setBookings] = useState<WhatsAppBookingRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [showRulesInfo, setShowRulesInfo] = useState(false);

  useEffect(() => {
    if (isOpen && currentUser) {
      loadBookings();
    }
  }, [isOpen, currentUser]);

  const loadBookings = async () => {
    setLoading(true);
    const data = await getUserBookings();
    setBookings(data);
    setLoading(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-[#0c1322] border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs text-amber-400 font-semibold">{SHOP_INFO.blessing}</span>
            <h2 className="font-display text-xl font-bold text-white">
              माझी व्हॉट्सॲप बुकिंग्ज (My WhatsApp Bookings)
            </h2>
            <p className="text-xs text-slate-300">
              {userProfile?.name || currentUser?.displayName || 'Customer'} · {currentUser?.email}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                logout();
                onClose();
              }}
              className="text-xs text-rose-400 hover:text-rose-300 px-3 py-1.5 rounded bg-rose-950/40 border border-rose-900/60 cursor-pointer"
            >
              लॉगआउट (Sign Out)
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Firebase Console Rules Helper (Only displayed if Firestore rules are blocked) */}
        {permissionWarning && (
          <div className="bg-amber-950/40 border-b border-amber-500/30 p-3.5 px-6 text-xs text-amber-200 flex flex-col gap-2">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2 font-semibold">
                <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
                <span>बुकिंग्ज सुरक्षितपणे सेव्ह होत आहेत (Bookings saved locally).</span>
              </div>
              <button
                type="button"
                onClick={() => setShowRulesInfo(!showRulesInfo)}
                className="text-cyan-400 hover:underline cursor-pointer shrink-0 font-medium"
              >
                {showRulesInfo ? 'माहिती लपवा' : 'Firestore Rules माहिती'}
              </button>
            </div>

            {showRulesInfo && (
              <div className="mt-1 p-2.5 rounded bg-[#070b14] border border-slate-800 text-[11px] text-slate-300 space-y-1.5 font-mono">
                <p className="text-slate-400 font-sans">
                  आपल्या Firebase Console मधील Firestore Database &rarr; Rules मध्ये खालील ओळ जोडा:
                </p>
                <pre className="p-2 rounded bg-black/60 text-emerald-400 overflow-x-auto text-[10px]">
{`rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}`}
                </pre>
              </div>
            )}
          </div>
        )}

        {/* Content list */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1">
          {loading ? (
            <div className="py-12 text-center text-slate-400 text-xs">
              <div className="animate-spin w-6 h-6 border-2 border-cyan-400 border-t-transparent rounded-full mx-auto mb-3" />
              <span>बुकिंग्ज लोड होत आहेत (Loading your bookings from Firebase)...</span>
            </div>
          ) : bookings.length === 0 ? (
            <div className="py-12 text-center space-y-4 bg-[#080d17] rounded-xl border border-slate-800 p-8">
              <Tv className="w-12 h-12 text-slate-600 mx-auto" />
              <div className="space-y-1">
                <h3 className="text-base font-bold text-white">अद्याप कोणतीही बुकिंग नाही (No Bookings Yet)</h3>
                <p className="text-xs text-slate-400 max-w-sm mx-auto">
                  आपण नवीन टीव्ही दुरुस्ती अंदाजपत्रक किंवा व्हॉट्सॲप चौकशी केल्यास ती इथे सुरक्षित दिसेल.
                </p>
              </div>
              <button
                onClick={() => {
                  onClose();
                  onNewBookingClick();
                }}
                className="py-2.5 px-4 text-xs font-semibold text-slate-900 bg-cyan-400 hover:bg-cyan-300 rounded-lg cursor-pointer"
              >
                नवीन टीव्ही सर्व्हिस बुक करा
              </button>
            </div>
          ) : (
            bookings.map((booking) => (
              <div
                key={booking.id}
                className="p-4 rounded-xl bg-[#080e1b] border border-slate-800 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-800/80">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 text-[11px] font-mono font-bold">
                      {booking.tvBrand} {booking.tvSize || ''}
                    </span>
                    <span className="text-xs text-slate-300 font-semibold">
                      {booking.symptomTitle}
                    </span>
                  </div>

                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800">
                    व्हॉट्सॲप कनेक्टेड (WhatsApp Quote)
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-400">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                    <span>पत्ता: {booking.address}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                    <span>मोबाईल: {booking.customerPhone}</span>
                  </div>
                </div>

                {booking.estimatedCost && (
                  <div className="text-xs text-slate-300">
                    अंदाजित दर: <strong className="text-cyan-400">{booking.estimatedCost}</strong>
                  </div>
                )}

                <div className="pt-2 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/60">
                  <span className="text-[11px] text-slate-500">
                    सर्व्हिस: {booking.serviceMode === 'doorstep' ? 'घरपोच पिकअप (Doorstep)' : 'कार्यशाळा (Workshop)'}
                  </span>

                  <a
                    href={`https://wa.me/${SHOP_INFO.primaryPhone}?text=${encodeURIComponent(
                      `॥ श्री साई समर्थ ॥ नमस्कार नितिन जी, माझे सेव्ह केलेले बुकिंग ID ${booking.id || ''} (${booking.tvBrand} - ${booking.symptomTitle}) विषयी अपडेट हवी आहे.`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs text-emerald-400 hover:underline flex items-center gap-1 font-semibold"
                  >
                    <MessageSquare className="w-3.5 h-3.5 fill-current" />
                    <span>नितिन कुतवळ यांच्याशी व्हॉट्सॲपवर बोला</span>
                  </a>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800 bg-[#070b14] flex items-center justify-between">
          <span className="text-[11px] text-slate-400">
            दुकान पत्ता: {SHOP_INFO.address}, पुणे
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-white bg-slate-800 hover:bg-slate-700 rounded-md cursor-pointer"
          >
            बंद करा (Close)
          </button>
        </div>

      </div>
    </div>
  );
};
