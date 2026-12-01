import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HomeSection } from './components/HomeSection';
import { ServicesSection } from './components/ServicesSection';
import { RepairSection } from './components/RepairSection';
import { GallerySection } from './components/GallerySection';
import { ContactSection } from './components/ContactSection';
import { AdminPortal } from './components/AdminPortal';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { RepairTicket } from './types';
import { SHOP_INFO } from './data/mockData';
import { Phone, MessageSquare, ArrowUp, CheckCircle2 } from 'lucide-react';
import { AuthProvider } from './context/AuthContext';

export default function App() {
  const [activeSection, setActiveSection] = useState<'home' | 'services' | 'repair' | 'gallery' | 'contact' | 'admin'>('home');
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);
  const [selectedSymptomId, setSelectedSymptomId] = useState<string | undefined>(undefined);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Scroll listener for scroll-to-top button
  useEffect(() => {
    const checkScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', checkScroll);
    return () => window.removeEventListener('scroll', checkScroll);
  }, []);

  const handleNavigate = (section: string) => {
    setActiveSection(section as any);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenBooking = (serviceTitle?: string) => {
    setPreselectedService(serviceTitle);
    setBookingModalOpen(true);
  };

  const handleDiagnoseProblem = (symptomId?: string) => {
    setSelectedSymptomId(symptomId);
    setActiveSection('repair');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBookingComplete = (ticket: RepairTicket) => {
    setBookingModalOpen(false);
    setToastMessage(`Booking created! Job Card #${ticket.id} generated.`);
    setActiveSection('repair');
    setTimeout(() => {
      setToastMessage(null);
    }, 5000);
  };

  return (
    <AuthProvider>
      <div className="min-h-screen bg-[#090d16] text-slate-100 flex flex-col selection:bg-cyan-500/20 selection:text-cyan-200">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-20 right-4 z-50 p-4 rounded-lg bg-emerald-950 border border-emerald-500/40 text-emerald-200 text-xs sm:text-sm shadow-xl flex items-center gap-2 animate-in slide-in-from-top-4">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Bar Navigation */}
      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenBooking={() => handleOpenBooking()}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {activeSection === 'home' && (
          <HomeSection
            onNavigate={handleNavigate}
            onOpenBooking={() => handleOpenBooking()}
            onDiagnoseProblem={handleDiagnoseProblem}
          />
        )}

        {activeSection === 'services' && (
          <ServicesSection
            onOpenBooking={handleOpenBooking}
            onNavigateToRepair={(symptomId) => handleDiagnoseProblem(symptomId)}
          />
        )}

        {activeSection === 'repair' && (
          <RepairSection
            initialSymptomId={selectedSymptomId}
            onOpenBookingModal={() => handleOpenBooking()}
          />
        )}

        {activeSection === 'gallery' && (
          <GallerySection
            onOpenBooking={handleOpenBooking}
          />
        )}

        {activeSection === 'contact' && (
          <ContactSection />
        )}

        {activeSection === 'admin' && (
          <AdminPortal />
        )}
      </main>

      {/* Floating Emergency & WhatsApp Actions */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-2.5 items-end">
        {showScrollTop && (
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="p-2.5 rounded-full bg-slate-800 text-slate-300 hover:text-white border border-slate-700 shadow-lg transition-transform hover:scale-105 cursor-pointer"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        )}

        <a
          href={`https://wa.me/${SHOP_INFO.whatsapp}?text=${encodeURIComponent(
            '॥ श्री साई समर्थ ॥ नमस्कार नितिन जी, मला टीव्ही रिपेअरिंग विषयी माहिती हवी आहे.'
          )}`}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 py-2 px-3.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-xs shadow-xl shadow-emerald-950/50 transition-transform hover:scale-105"
          aria-label="Chat on WhatsApp"
        >
          <MessageSquare className="w-4 h-4 fill-current" />
          <span className="hidden sm:inline">WhatsApp: {SHOP_INFO.primaryPhone}</span>
        </a>

        <a
          href={`tel:${SHOP_INFO.primaryPhone}`}
          className="flex items-center gap-2 py-2 px-3.5 rounded-full bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-semibold text-xs shadow-xl shadow-cyan-950/50 transition-transform hover:scale-105"
          aria-label="Call shop"
        >
          <Phone className="w-4 h-4 fill-current" />
          <span className="hidden sm:inline">Call: {SHOP_INFO.primaryPhone}</span>
        </a>
      </div>

      {/* Global Booking Modal */}
      <BookingModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        preselectedService={preselectedService}
        onBookingComplete={handleBookingComplete}
      />

      {/* Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenBooking={() => handleOpenBooking()}
      />

      </div>
    </AuthProvider>
  );
}
