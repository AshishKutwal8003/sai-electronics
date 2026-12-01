import React from 'react';
import { 
  ArrowRight, 
  Wrench, 
  ShieldCheck, 
  Clock, 
  Sparkles, 
  Cpu, 
  Tv, 
  CheckCircle2, 
  Truck, 
  Star,
  Phone,
  MessageSquare,
  Award,
  UserCheck
} from 'lucide-react';
import { 
  HERO_IMAGE, 
  PANEL_BONDING_IMAGE, 
  BACKLIGHT_IMAGE, 
  MOTHERBOARD_IMAGE, 
  OWNER_IMAGE,
  SHOP_INFO, 
  SUPPORTED_BRANDS, 
  TESTIMONIALS 
} from '../data/mockData';

interface HomeSectionProps {
  onNavigate: (section: string) => void;
  onOpenBooking: () => void;
  onDiagnoseProblem: (symptomId?: string) => void;
}

export const HomeSection: React.FC<HomeSectionProps> = ({ 
  onNavigate, 
  onOpenBooking,
  onDiagnoseProblem 
}) => {
  return (
    <div className="space-y-20 pb-16">
      
      {/* 1. Hero Section with Actual Banner Credentials */}
      <section className="relative min-h-[620px] lg:min-h-[680px] flex items-center overflow-hidden border-b border-slate-800/80">
        {/* Background Image with High Contrast Scrim */}
        <div className="absolute inset-0 -z-10">
          <img
            src={HERO_IMAGE}
            alt="Shree Sai Electronics TV Repair Workshop with oscilloscope and precision tools"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center filter brightness-[0.40] contrast-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#090d16] via-[#090d16]/80 to-[#090d16]/45" />
          <div className="absolute inset-0 bg-radial-gradient from-transparent via-[#090d16]/60 to-[#090d16]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Column (8 cols): Headlines, Banner Blessings, Contacts */}
            <div className="lg:col-span-8 space-y-6">
              
              {/* Auspicious Greeting & Unboxed Trust Markers from Banner */}
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium">
                <span className="text-amber-400 font-semibold">{SHOP_INFO.blessing}</span>
                <span aria-hidden="true" className="text-slate-600">·</span>
                <span className="text-cyan-400">स्थापना : 2000 पासून (25 Years Experience)</span>
                <span aria-hidden="true" className="text-slate-600">·</span>
                <span className="text-emerald-400 font-semibold">सुखसागर नगर · अंबामाता मंदिर</span>
              </div>

              {/* Display Headline with balanced wrap */}
              <div className="space-y-2">
                <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white text-balance leading-[1.12]">
                  {SHOP_INFO.marathiName}
                </h1>
                <p className="text-lg sm:text-xl font-medium text-cyan-300">
                  {SHOP_INFO.tagline}
                </p>
              </div>

              {/* Concrete value proposition from banner */}
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl font-normal">
                {SHOP_INFO.customerPledge}
                <br />
                <span className="text-slate-400 text-xs sm:text-sm mt-1 inline-block">
                  {SHOP_INFO.technicianNote} — सर्व प्रकारचे टीव्ही (LCD, LED, CRT, Smart TV) पॅनल, बॅकलाइट व मदरबोर्ड दुरुस्ती तज्ज्ञ.
                </span>
              </p>

              {/* Direct Phone Numbers Strip from Banner */}
              <div className="p-3.5 rounded-lg bg-[#0d1525]/90 border border-slate-700/80 max-w-xl flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <span className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider">
                    थेट संपर्क (Direct Call / WhatsApp)
                  </span>
                  <div className="flex items-center gap-3 text-sm sm:text-base font-bold font-mono text-white">
                    <a href={`tel:${SHOP_INFO.primaryPhone}`} className="text-cyan-400 hover:underline">
                      {SHOP_INFO.primaryPhone}
                    </a>
                    <span className="text-slate-500">/</span>
                    <a href={`tel:${SHOP_INFO.secondaryPhone}`} className="text-cyan-400 hover:underline">
                      {SHOP_INFO.secondaryPhone}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={`https://wa.me/${SHOP_INFO.whatsapp}?text=${encodeURIComponent(
                      '॥ श्री साई समर्थ ॥ नमस्कार नितिन जी, मला टीव्ही रिपेअरिंग विषयी माहिती हवी आहे.'
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-xs flex items-center gap-1 shadow"
                    title="Chat on WhatsApp"
                  >
                    <MessageSquare className="w-4 h-4 fill-current" />
                    <span className="hidden sm:inline">WhatsApp</span>
                  </a>

                  <a
                    href={`tel:${SHOP_INFO.primaryPhone}`}
                    className="p-2 rounded bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-semibold text-xs flex items-center gap-1 shadow"
                    title="Call Now"
                  >
                    <Phone className="w-4 h-4 fill-current" />
                    <span className="hidden sm:inline">Call</span>
                  </a>
                </div>
              </div>

              {/* Primary Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  onClick={onOpenBooking}
                  className="px-6 py-3.5 text-sm font-semibold text-slate-900 bg-cyan-400 hover:bg-cyan-300 rounded-md shadow-lg shadow-cyan-500/20 transition-all flex items-center gap-2 cursor-pointer active:scale-98 whitespace-nowrap"
                >
                  <Truck className="w-4 h-4" />
                  <span>Book TMC Home Service</span>
                </button>

                <button
                  onClick={() => onNavigate('repair')}
                  className="px-6 py-3.5 text-sm font-semibold text-slate-200 hover:text-white bg-slate-900/80 hover:bg-slate-800 border border-slate-700/80 rounded-md transition-all flex items-center gap-2 cursor-pointer whitespace-nowrap"
                >
                  <span>Check TV Problem & Cost</span>
                  <ArrowRight className="w-4 h-4 text-cyan-400" />
                </button>
              </div>

              {/* Key Shop Metrics with Tabular Numbers */}
              <div className="pt-6 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div>
                  <p className="text-2xl sm:text-3xl font-bold text-amber-400 tabular-nums font-display">25 Years</p>
                  <p className="text-xs text-slate-400 mt-0.5">Experience (Since 2000)</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-bold text-cyan-400 tabular-nums font-display">28,500+</p>
                  <p className="text-xs text-slate-400 mt-0.5">TVs Successfully Restored</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-bold text-emerald-400 tabular-nums font-display">TMC</p>
                  <p className="text-xs text-slate-400 mt-0.5">Doorstep Home Service</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-bold text-white tabular-nums font-display">100%</p>
                  <p className="text-xs text-slate-400 mt-0.5">भरोसापात्र सेवा व हमी</p>
                </div>
              </div>

            </div>

            {/* Right Column (4 cols): Owner Profile Card (Nitin Kutwal) matching the Banner Frame */}
            <div className="lg:col-span-4 bg-[#0c1322] border-2 border-amber-500/40 rounded-xl p-5 shadow-2xl space-y-4 relative overflow-hidden">
              {/* Experience Badge */}
              <div className="absolute top-3 right-3 px-2.5 py-1 rounded bg-amber-500/20 border border-amber-500/60 text-amber-300 text-[11px] font-bold">
                25 YEARS EXP.
              </div>

              {/* Passport Box matching Banner Design */}
              <div className="max-w-[220px] mx-auto bg-white rounded-xl p-2 border-2 border-slate-200 shadow-md">
                <div className="text-center pb-1">
                  <span className="text-[12px] font-bold text-slate-800 tracking-wide font-sans">
                    मालक (Owner)
                  </span>
                </div>
                <div className="w-full aspect-[4/4.5] rounded-lg overflow-hidden bg-slate-100 border border-slate-300">
                  <img
                    src={OWNER_IMAGE}
                    alt="नितिन कुतवळ (Nitin Kutwal) - मालक Shree Sai Electronics"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="mt-1.5 bg-gradient-to-r from-red-700 via-red-600 to-red-700 text-white text-center py-1 px-2 rounded-md shadow-sm">
                  <span className="font-display font-bold text-sm tracking-wide">
                    नितिन कुतवळ
                  </span>
                </div>
              </div>

              <div className="text-center space-y-1">
                <p className="text-xs text-slate-300 font-medium">Nitin Kutwal</p>
                <p className="text-[11px] text-cyan-400 font-mono">Master Electronics Tech · Since 2000</p>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed italic text-center border-t border-slate-800 pt-3">
                "{SHOP_INFO.motto}"
              </p>

              <div className="space-y-1.5 text-xs text-slate-300 bg-[#070b14] p-3 rounded border border-slate-800">
                <div className="flex items-start justify-between gap-2">
                  <span className="text-slate-400 shrink-0">पत्ता (Address):</span>
                  <span className="text-white font-medium text-right leading-tight">
                    सुखसागर नगर, अंबामाता मंदिर मागच्या बाजूला, पुणे
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">१. मोबाईल (Mobile 1):</span>
                  <a href={`tel:${SHOP_INFO.primaryPhone}`} className="text-cyan-400 font-mono font-bold hover:underline">
                    {SHOP_INFO.primaryPhone}
                  </a>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">२. नवीन नंबर (New Mobile 2):</span>
                  <a href={`tel:${SHOP_INFO.secondaryPhone}`} className="text-cyan-400 font-mono font-bold hover:underline">
                    {SHOP_INFO.secondaryPhone}
                  </a>
                </div>
              </div>

              <div className="pt-1 flex items-center justify-center gap-1.5 text-xs text-emerald-400 font-semibold">
                <CheckCircle2 className="w-4 h-4" />
                <span>घरपोच सुरक्षित होम सर्व्हिस उपलब्ध</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. Supported TV Brands Showcase directly matching banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border border-slate-800/80 bg-slate-900/40 rounded-lg p-6 sm:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">WE REPAIR ALL BRANDS</span>
              <h2 className="text-lg font-semibold text-white mt-0.5">
                सर्व प्रकारचे टीव्ही सर्व्हिसिंग व दुरुस्ती (All TV Brands Serviced)
              </h2>
            </div>
            <div className="flex items-center gap-2 text-xs text-amber-400">
              <Award className="w-4 h-4 shrink-0" />
              <span>25 वर्षांचा खात्रीशीर अनुभव (Since 2000)</span>
            </div>
          </div>

          <div className="pt-6 grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-3">
            {SUPPORTED_BRANDS.slice(0, 14).map((brand) => (
              <div
                key={brand}
                className="flex items-center justify-center p-3 rounded-md bg-[#0d1424] border border-slate-800 text-slate-300 text-xs sm:text-sm font-semibold hover:border-cyan-500/50 hover:text-white transition-colors"
              >
                {brand}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Core Capabilities Asymmetric Bento Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-4 mb-10">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-400">
            <span>दुरुस्ती वैशिष्ट्ये (Core Repair Capabilities)</span>
          </div>
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-white tracking-tight">
            पॅनल / मदरबोर्ड दुरुस्ती तज्ज्ञ (Panel & Motherboard Specialists)
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl">
            अल्पावधीत खात्रीशीर दुरुस्ती. अधिकृत सर्व्हिस सेंटरच्या २५% खर्चात मूळ पॅनल आणि मदरबोर्ड चालू करून मिळेल.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Bento Card 1 - Laser COF Bonding */}
          <div className="md:col-span-2 relative group rounded-lg overflow-hidden border border-slate-800 bg-[#0d1525] flex flex-col justify-between">
            <div className="h-64 sm:h-72 w-full overflow-hidden relative">
              <img
                src={PANEL_BONDING_IMAGE}
                alt="Optical Laser COF bonding machine for TV screens"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center group-hover:scale-102 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d1525] via-[#0d1525]/40 to-transparent" />
            </div>

            <div className="p-6 sm:p-8 space-y-3">
              <div className="flex items-center gap-2 text-xs font-medium text-cyan-400">
                <Tv className="w-4 h-4" />
                <span>स्क्रीन व पॅनल दुरुस्ती तज्ज्ञ</span>
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                लेसर बॉन्डिंग मशीनद्वारे स्क्रीन दुरुस्ती (Laser COF Bonding)
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                स्क्रीनवर उभ्या-आडव्या लाईन्स (Vertical/Horizontal lines), चित्र दुहेरी दिसणे (Double image) किंवा पाणी गेल्यास पॅनल न बदलता आधुनिक लेसर बॉन्डिंगद्वारे मूळ दर्जासह दुरुस्त करून मिळेल.
              </p>
              <div className="pt-2 flex items-center justify-between text-xs text-slate-400">
                <span>दुरुस्ती वेळ: 24 ते 48 तास</span>
                <button
                  onClick={() => onNavigate('services')}
                  className="text-cyan-400 font-semibold hover:underline flex items-center gap-1 cursor-pointer"
                >
                  सर्व्हिस तपशील <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Bento Card 2 - 100% Original LED Backlight */}
          <div className="rounded-lg overflow-hidden border border-slate-800 bg-[#0d1525] flex flex-col justify-between group">
            <div className="h-48 w-full overflow-hidden relative">
              <img
                src={BACKLIGHT_IMAGE}
                alt="Technician installing original LED backlight strips"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center group-hover:scale-102 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d1525] via-[#0d1525]/30 to-transparent" />
            </div>

            <div className="p-6 space-y-3">
              <div className="flex items-center gap-2 text-xs font-medium text-amber-400">
                <Sparkles className="w-4 h-4" />
                <span>ओरिजिनल बॅकलाइट रिप्लेसमेंट</span>
              </div>
              <h3 className="font-display text-lg font-bold text-white">
                आवाज येतो पण स्क्रीन ब्लॅक?
              </h3>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                100% ओरिजिनल ॲल्युमिनियम बेस एलईडी स्ट्रिप्स बदलून मिळतील. निळा पडदा (Blue screen) किंवा फ्लिकरींग पूर्णपणे बंद.
              </p>
              <div className="pt-2 text-xs text-emerald-400 font-medium flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>६ महिन्यांची संपूर्ण वॉरंटी</span>
              </div>
            </div>
          </div>

          {/* Bento Card 3 - Chip-Level Motherboard */}
          <div className="rounded-lg overflow-hidden border border-slate-800 bg-[#0d1525] flex flex-col justify-between group">
            <div className="h-48 w-full overflow-hidden relative">
              <img
                src={MOTHERBOARD_IMAGE}
                alt="Smart TV motherboard IC testing"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center group-hover:scale-102 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d1525] via-[#0d1525]/30 to-transparent" />
            </div>

            <div className="p-6 space-y-3">
              <div className="flex items-center gap-2 text-xs font-medium text-cyan-400">
                <Cpu className="w-4 h-4" />
                <span>मदरबोर्ड व चिप दुरुस्ती</span>
              </div>
              <h3 className="font-display text-lg font-bold text-white">
                अँड्रॉइड लोगोवर अडकणे व बूट लूप
              </h3>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                Smart TV Android लोगोवर अडकणे, लाल दिवा ब्लिंक होणे किंवा HDMI पोर्ट काम न करणे चिप लेव्हलवर दुरुस्त करून मिळेल.
              </p>
              <button
                onClick={() => onDiagnoseProblem('bootloop_android_logo')}
                className="text-xs text-cyan-400 font-semibold hover:underline flex items-center gap-1 cursor-pointer pt-2"
              >
                समस्या तपासा <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>

          {/* Bento Card 4 - Home Service Feature */}
          <div className="md:col-span-2 rounded-lg border-2 border-emerald-500/30 bg-[#0d1525] p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 uppercase tracking-wider">
                <Truck className="w-4 h-4" />
                <span>घरपोच सुरक्षित होम सर्व्हिस उपलब्ध</span>
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                सुखसागर नगर, अंबामाता मंदिर परिसर व संपूर्ण पुण्यात घरपोच सेवा
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed max-w-2xl">
                मोठा टीव्ही दुकानात आणण्याची काळजी नको! नितिन कुतवळ (अंबामाता मंदिर मागच्या बाजूला, सुखसागर नगर) स्वतः आपल्या घरी येऊन टीव्ही तपासणी व सुरक्षित दुरुस्ती करून देतात. सुखसागर नगर, बिबवेवाडी, कात्रज, कोंढवा, धनकवडी व पुणे परिसरात तत्पर सेवा.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="p-3 bg-[#080d17] rounded border border-slate-800/80">
                  <p className="text-xs font-semibold text-white">१. घरपोच तपासणी</p>
                  <p className="text-xs text-slate-400 mt-1">ऑन-साइट केबल व पॉवर टेस्ट</p>
                </div>
                <div className="p-3 bg-[#080d17] rounded border border-slate-800/80">
                  <p className="text-xs font-semibold text-white">२. योग्य दरात सेवा</p>
                  <p className="text-xs text-slate-400 mt-1">पारदर्शक अंदाजपत्रक</p>
                </div>
                <div className="p-3 bg-[#080d17] rounded border border-slate-800/80">
                  <p className="text-xs font-semibold text-white">३. खात्रीशीर हमी</p>
                  <p className="text-xs text-slate-400 mt-1">वॉरंटी कार्डसह डिलिव्हरी</p>
                </div>
              </div>
            </div>

            <div className="pt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800/80 mt-6">
              <span className="text-xs text-slate-400">
                मोबाईल: <strong className="text-white font-mono">{SHOP_INFO.phoneDisplay}</strong>
              </span>
              <button
                onClick={onOpenBooking}
                className="px-4 py-2 text-xs font-semibold text-slate-900 bg-cyan-400 hover:bg-cyan-300 rounded transition-colors cursor-pointer"
              >
                होम सर्व्हिस बुक करा
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* 4. Common Symptoms Quick Selector */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 rounded-xl border border-cyan-500/20 bg-gradient-to-b from-cyan-950/20 via-[#0d1424] to-[#090d16]">
          <div className="max-w-2xl mb-6">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
              तुमच्या टीव्हीमध्ये काय अडचण येत आहे?
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              खालील पर्यायांमधून समस्या निवडा आणि दुरुस्तीचा अंदाजित खर्च व वेळ लगेच तपासा.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {[
              { id: 'backlight_failure', title: 'आवाज येतोय पण स्क्रीन पूर्णपणे काळी (Black Screen)' },
              { id: 'vertical_horizontal_lines', title: 'स्क्रीनवर उभ्या किंवा आडव्या रंगीत लाईन्स' },
              { id: 'no_power_dead', title: 'टीव्ही पूर्णपणे बंद, लाल दिवा लागत नाही (Dead)' },
              { id: 'standby_blinking', title: 'लाल दिवा सतत ५-६ वेळा ब्लिंक होतोय' },
              { id: 'bootloop_android_logo', title: 'Smart TV अँड्रॉइड लोगोवर अडकणे' },
              { id: 'crt_tv_repair', title: 'CRT टीव्ही - मध्यभागी आडवी पांढरी लाईन किंवा आवाज' },
            ].map((symptom) => (
              <button
                key={symptom.id}
                onClick={() => {
                  onDiagnoseProblem(symptom.id);
                  onNavigate('repair');
                }}
                className="p-3.5 text-left rounded-md bg-slate-900/80 border border-slate-800 hover:border-cyan-500/50 hover:bg-slate-800/80 transition-all group flex items-center justify-between cursor-pointer"
              >
                <span className="text-xs sm:text-sm font-medium text-slate-200 group-hover:text-cyan-300">
                  {symptom.title}
                </span>
                <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 shrink-0 ml-2" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Claim-to-Proof Adjacency: Real Verified Customer Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-4 mb-8">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-400">
            <span>ग्राहकांचे मनोगत (Customer Reviews)</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
            ग्राहक समाधान हीच आमची ओळख..!
          </h2>
          <p className="text-slate-400 text-sm max-w-xl">
            ठाणेकरांचा २५ वर्षांचा अखंड विश्वास. पहा ग्राहकांचे प्रत्यक्ष अनुभव.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, idx) => (
            <div
              key={idx}
              className="p-6 rounded-lg border border-slate-800 bg-[#0d1424] flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-cyan-400 font-semibold">{t.tvModel}</span>
                  <span className="text-emerald-400 font-medium tabular-nums">{t.savings}</span>
                </div>

                <div className="text-xs text-slate-400 font-medium">
                  समस्या: <span className="text-slate-200">{t.issue}</span>
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed italic">
                  "{t.review}"
                </p>
              </div>

              <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-white">{t.name}</p>
                  <p className="text-[11px] text-slate-400">{t.area}</p>
                </div>
                <div className="flex items-center gap-0.5 text-amber-400">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
