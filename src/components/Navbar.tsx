import React, { useState } from 'react';
import { 
  Phone, 
  Calendar, 
  Menu, 
  X, 
  Wrench, 
  ShieldCheck, 
  MapPin, 
  User, 
  LogOut, 
  ClipboardList,
  Sparkles
} from 'lucide-react';
import { SHOP_INFO } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import { AuthModal } from './AuthModal';
import { UserBookingsModal } from './UserBookingsModal';

interface NavbarProps {
  activeSection: string;
  onNavigate: (section: string) => void;
  onOpenBooking: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onNavigate, onOpenBooking }) => {
  const { currentUser, userProfile, logout, isAdmin } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showBookingsModal, setShowBookingsModal] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'repair', label: 'Repair & Track' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'contact', label: 'Contact' },
    { id: 'admin', label: 'ॲडमिन (Admin)' },
  ];

  const handleLinkClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[#090d16]/95 backdrop-blur-md border-b border-slate-800/80 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            
            {/* Zone 1: Brand Wordmark */}
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('home');
              }}
              className="group flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-sm"
            >
              <div className="flex items-center gap-2">
                <span className="font-display text-xl sm:text-2xl font-bold tracking-tight text-white group-hover:text-cyan-400 transition-colors">
                  Shree Sai Electronics
                </span>
                <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
              </div>
              <span className="text-[11px] text-cyan-400/90 font-medium">
                श्री साई इलेक्ट्रॉनिक्स · सुखसागर नगर (पुणे)
              </span>
            </a>

            {/* Zone 2: Navigation Links */}
            <nav className="hidden md:flex items-center gap-1 bg-slate-900/60 border border-slate-800/80 p-1.5 rounded-lg">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => handleLinkClick(link.id)}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-cyan-500/10 text-cyan-400 font-semibold'
                        : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                    }`}
                  >
                    {link.label}
                  </button>
                );
              })}
            </nav>

            {/* Zone 3: Primary actions & User Account */}
            <div className="hidden lg:flex items-center gap-3">
              {/* Direct Dialers */}
              <div className="flex items-center gap-1.5 bg-slate-900/80 border border-slate-800 px-3 py-1.5 rounded-md text-xs font-mono text-slate-300">
                <Phone className="w-3.5 h-3.5 text-cyan-400" />
                <a
                  href={`tel:${SHOP_INFO.primaryPhone}`}
                  className="hover:text-cyan-300 transition-colors font-semibold"
                >
                  {SHOP_INFO.primaryPhone}
                </a>
                <span className="text-slate-600">/</span>
                <a
                  href={`tel:${SHOP_INFO.secondaryPhone}`}
                  className="hover:text-cyan-300 transition-colors"
                >
                  {SHOP_INFO.secondaryPhone}
                </a>
              </div>

              {/* User Account / My Bookings button */}
              {isAdmin && (
                <button
                  onClick={() => handleLinkClick('admin')}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-amber-950/60 border border-amber-500/50 hover:border-amber-400 text-amber-300 text-xs font-bold transition-colors cursor-pointer shadow-sm"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                  <span>Admin Panel</span>
                </button>
              )}

              {currentUser ? (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setShowBookingsModal(true)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#0e172a] border border-cyan-500/40 hover:border-cyan-400 text-cyan-300 text-xs font-medium transition-colors cursor-pointer"
                  >
                    <ClipboardList className="w-3.5 h-3.5 text-cyan-400" />
                    <span>माझी बुकिंग्ज ({userProfile?.name?.split(' ')[0] || 'My Quotes'})</span>
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setShowAuthModal(true)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#0c1322] border border-slate-700 hover:border-cyan-400 text-slate-200 text-xs font-medium transition-colors cursor-pointer"
                >
                  <User className="w-3.5 h-3.5 text-cyan-400" />
                  <span>साइन इन (Sign In)</span>
                </button>
              )}

              <button
                onClick={onOpenBooking}
                className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-900 bg-gradient-to-r from-cyan-400 to-cyan-300 hover:from-cyan-300 hover:to-cyan-200 rounded-md shadow-sm transition-all cursor-pointer whitespace-nowrap active:scale-95"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Book Doorstep TV Service</span>
              </button>
            </div>

            {/* Mobile phone / hamburger buttons */}
            <div className="flex lg:hidden items-center gap-2">
              {currentUser ? (
                <button
                  onClick={() => setShowBookingsModal(true)}
                  className="p-1.5 text-xs font-semibold text-cyan-400 bg-slate-900 border border-slate-800 rounded-md flex items-center gap-1"
                >
                  <ClipboardList className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Bookings</span>
                </button>
              ) : (
                <button
                  onClick={() => setShowAuthModal(true)}
                  className="px-2 py-1.5 text-xs font-semibold text-slate-200 bg-slate-900 border border-slate-800 rounded-md flex items-center gap-1"
                >
                  <User className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Login</span>
                </button>
              )}

              <a
                href={`tel:${SHOP_INFO.primaryPhone}`}
                className="px-2.5 py-1.5 text-xs font-semibold text-slate-900 bg-cyan-400 rounded-md flex items-center gap-1"
              >
                <Phone className="w-3 h-3" />
                <span>Call</span>
              </a>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-slate-400 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-md"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-b border-slate-800 bg-[#0c1220] px-4 pt-2 pb-6 space-y-4">
            <div className="flex flex-col space-y-2">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className={`text-left px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                    activeSection === link.id
                      ? 'bg-cyan-500/10 text-cyan-400'
                      : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>

            {/* User State in Mobile */}
            <div className="pt-2 border-t border-slate-800">
              {currentUser ? (
                <div className="flex items-center justify-between py-2 text-xs">
                  <div className="text-slate-300">
                    लॉगिन: <strong className="text-white">{userProfile?.name || currentUser.email}</strong>
                  </div>
                  <button
                    onClick={() => {
                      logout();
                      setMobileMenuOpen(false);
                    }}
                    className="text-rose-400 underline text-xs"
                  >
                    लॉगआउट
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setShowAuthModal(true);
                  }}
                  className="w-full py-2 px-3 rounded bg-slate-900 border border-slate-700 text-xs font-semibold text-white flex items-center justify-center gap-2"
                >
                  <User className="w-4 h-4 text-cyan-400" />
                  <span>साइन इन / नवीन खाते तयार करा (Login / Sign Up)</span>
                </button>
              )}
            </div>

            <div className="pt-2 border-t border-slate-800 flex flex-col gap-2 text-xs">
              <p className="text-slate-400 font-semibold text-[11px] uppercase tracking-wider">
                मालक: नितिन कुतवळ (Nitin Kutwal)
              </p>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={`tel:${SHOP_INFO.primaryPhone}`}
                  className="flex items-center justify-center gap-1.5 py-2.5 text-xs font-mono font-medium text-slate-100 bg-slate-800 rounded-md"
                >
                  <Phone className="w-3.5 h-3.5 text-cyan-400" />
                  {SHOP_INFO.primaryPhone}
                </a>
                <a
                  href={`tel:${SHOP_INFO.secondaryPhone}`}
                  className="flex items-center justify-center gap-1.5 py-2.5 text-xs font-mono font-medium text-slate-100 bg-slate-800 rounded-md"
                >
                  <Phone className="w-3.5 h-3.5 text-cyan-400" />
                  {SHOP_INFO.secondaryPhone}
                </a>
              </div>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full flex items-center justify-center gap-2 py-2.5 text-xs font-semibold text-slate-900 bg-cyan-400 hover:bg-cyan-300 rounded-md shadow-sm"
              >
                <Wrench className="w-3.5 h-3.5" />
                Book Doorstep TV Service
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Auth Modal */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        titleMessage="श्री साई इलेक्ट्रॉनिक्समध्ये साइन इन करून व्हॉट्सॲपवर अंदाजपत्रक कन्फर्म करा व दुरुस्ती ट्रॅक करा."
      />

      {/* User Bookings Modal */}
      <UserBookingsModal
        isOpen={showBookingsModal}
        onClose={() => setShowBookingsModal(false)}
        onNewBookingClick={onOpenBooking}
      />
    </>
  );
};
