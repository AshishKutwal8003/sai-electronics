import React, { useState } from 'react';
import { 
  MapPin, 
  Phone, 
  MessageSquare, 
  Mail, 
  Clock, 
  Navigation, 
  CheckCircle2, 
  ChevronDown, 
  ChevronUp, 
  Send,
  ShieldCheck,
  Building,
  UserCheck
} from 'lucide-react';
import { SHOP_INFO, FAQS, OWNER_IMAGE } from '../data/mockData';

export const ContactSection: React.FC = () => {
  // Callback Form State
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [brand, setBrand] = useState('Samsung');
  const [area, setArea] = useState('Naupada, Thane');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState('');

  // FAQ Accordion State
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setFormError('कृपया आपले नाव व १० अंकी मोबाईल नंबर टाका.');
      return;
    }
    setFormError('');
    setSubmitted(true);
    setTimeout(() => {
      setName('');
      setPhone('');
      setMessage('');
    }, 1000);
  };

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex(openFaqIndex === idx ? null : idx);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      
      {/* 1. Header with Auspicious Banner invocation */}
      <div className="space-y-4 max-w-3xl">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400">
          <span>{SHOP_INFO.blessing} · {SHOP_INFO.homeServiceBadge}</span>
        </div>
        <h1 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight text-balance">
          संपर्क व दुकान पत्ता (Contact & Location)
        </h1>
        <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
          {SHOP_INFO.marathiName} — मालक: श्री. नितिन कुतवळ (Nitin Kutwal). पत्ता: सुखसागर नगर, अंबामाता मंदिर मागच्या बाजूला, पुणे. २५ वर्षांचा अखंड अनुभव (Since 2000). घरपोच होम सर्व्हिस व सुरक्षित पिकअप उपलब्ध.
        </p>
      </div>

      {/* 2. Contact Details & Inquiry Form Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left 5 Cols: Store Details & Owner Card */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Main Info Card */}
          <div className="bg-[#0c1220] border border-slate-800 rounded-lg p-6 sm:p-8 space-y-6">
            
            {/* Owner Passport Frame matching Banner */}
            <div className="flex items-center gap-4 pb-4 border-b border-slate-800">
              <div className="w-20 bg-white rounded-lg p-1.5 border border-slate-200 shadow shrink-0">
                <div className="w-full aspect-[4/4.5] rounded overflow-hidden bg-slate-100">
                  <img
                    src={OWNER_IMAGE}
                    alt="Nitin Kutwal - Owner of Shree Sai Electronics"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="mt-1 bg-red-700 text-white text-center py-0.5 px-1 rounded text-[10px] font-bold">
                  नितिन कुतवळ
                </div>
              </div>
              <div className="space-y-0.5">
                <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider">मालक (Owner)</span>
                <h2 className="font-display text-xl font-bold text-white">नितिन कुतवळ</h2>
                <p className="text-xs text-slate-300">Nitin Kutwal · 25 Years Experience</p>
                <p className="text-[11px] text-cyan-400 font-mono">स्थापना : 2000 पासून</p>
              </div>
            </div>

            <div className="space-y-4 text-xs sm:text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">दुकानाचा पत्ता (Address)</p>
                  <p className="text-slate-300 mt-0.5 leading-relaxed font-medium">
                    {SHOP_INFO.address}
                  </p>
                  <p className="text-[11px] text-slate-400 mt-0.5">{SHOP_INFO.city}</p>
                  <p className="text-[11px] text-slate-500 mt-1">लँडमार्क: {SHOP_INFO.landmark}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">मोबाईल नंबर (Contact Numbers)</p>
                  <div className="flex flex-col gap-1 mt-1 font-mono text-sm">
                    <a
                      href={`tel:${SHOP_INFO.primaryPhone}`}
                      className="text-cyan-400 font-bold hover:underline flex items-center gap-2"
                    >
                      <span>{SHOP_INFO.primaryPhone}</span>
                      <span className="text-[10px] text-emerald-400 bg-emerald-950/80 px-1.5 py-0.5 rounded border border-emerald-800">
                        Primary / WhatsApp
                      </span>
                    </a>
                    <a
                      href={`tel:${SHOP_INFO.secondaryPhone}`}
                      className="text-cyan-400 font-bold hover:underline flex items-center gap-2"
                    >
                      <span>{SHOP_INFO.secondaryPhone}</span>
                      <span className="text-[10px] text-slate-400 bg-slate-800 px-1.5 py-0.5 rounded">
                        Secondary
                      </span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">कामाची वेळ (Working Hours)</p>
                  <p className="text-slate-300 mt-0.5">{SHOP_INFO.workingHours}</p>
                  <p className="text-[11px] text-emerald-400 mt-0.5">आठवड्याचे सातही दिवस चालू (Open all 7 Days)</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">ईमेल (Email)</p>
                  <p className="text-slate-300 mt-0.5 font-mono text-xs">{SHOP_INFO.email}</p>
                </div>
              </div>
            </div>

            {/* Quick Action Buttons */}
            <div className="pt-4 border-t border-slate-800 space-y-2.5">
              <a
                href={`tel:${SHOP_INFO.primaryPhone}`}
                className="w-full py-3 px-4 text-xs font-semibold text-slate-900 bg-cyan-400 hover:bg-cyan-300 rounded shadow transition-colors flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4" />
                <span>नितिन कुतवळ यांना कॉल करा: {SHOP_INFO.primaryPhone}</span>
              </a>

              <a
                href={`https://wa.me/${SHOP_INFO.whatsapp}?text=${encodeURIComponent(
                  '॥ श्री साई समर्थ ॥ नमस्कार नितिन जी, मला टीव्ही रिपेअरिंग विषयी माहिती हवी आहे.'
                )}`}
                target="_blank"
                rel="noreferrer"
                className="w-full py-3 px-4 text-xs font-semibold text-emerald-400 hover:text-emerald-300 bg-emerald-950/40 hover:bg-emerald-950/60 border border-emerald-800/40 rounded transition-colors flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4" />
                <span>व्हॉट्सॲपवर मेसेज करा (WhatsApp)</span>
              </a>
            </div>

          </div>

          {/* Pune Coverage Badge */}
          <div className="p-4 rounded-lg bg-[#070b14] border border-emerald-500/30 text-xs text-slate-300 flex items-center gap-3">
            <ShieldCheck className="w-6 h-6 text-emerald-400 shrink-0" />
            <span>
              <strong>घरपोच होम सर्व्हिस उपलब्ध:</strong> सुखसागर नगर, अंबामाता मंदिर परिसर, बिबवेवाडी, कात्रज, कोंढवा, धनकवडी व संपूर्ण पुणे परिसरात त्वरित संपर्क.
            </span>
          </div>

        </div>

        {/* Right 7 Cols: Quick Callback / Inquiry Form & Pune Map */}
        <div className="lg:col-span-7 bg-[#0c1220] border border-slate-800 rounded-lg p-6 sm:p-8 space-y-6">
          <div className="space-y-1">
            <h2 className="font-display text-xl font-bold text-white">
              होम सर्व्हिस अथवा चौकशी फॉर्म (Request Home Service / Callback)
            </h2>
            <p className="text-xs text-slate-400">
              आपले नाव, मोबाईल नंबर व टीव्हीचा प्रकार खाली नोंदवा. नितिन कुतवळ स्वतः १५ मिनिटांत कॉल करतील.
            </p>
          </div>

          {submitted ? (
            <div className="p-8 text-center space-y-3 rounded-lg bg-[#070b14] border border-emerald-500/30">
              <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
              <h3 className="font-display text-lg font-bold text-white">चौकशी नोंदवली गेली आहे!</h3>
              <p className="text-xs text-slate-300 max-w-sm mx-auto">
                धन्यवाद, {name}. श्री साई इलेक्ट्रॉनिक्सचे नितिन कुतवळ आपल्याशी <span className="text-cyan-400 font-mono font-bold">{phone}</span> या नंबरवर त्वरित संपर्क साधतील.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-2 text-xs text-cyan-400 underline hover:text-cyan-300 cursor-pointer"
              >
                दुसरी चौकशी नोंदवा
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300">आपले नाव (Your Name) *</label>
                  <input
                    type="text"
                    required
                    placeholder="उदा. रमेश सावंत"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-[#080d17] border border-slate-700 rounded-md px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-400"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300">मोबाईल नंबर (Phone Number) *</label>
                  <input
                    type="tel"
                    required
                    placeholder="१० अंकी मोबाईल नंबर"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-[#080d17] border border-slate-700 rounded-md px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300">टीव्ही ब्रँड (TV Brand / Model)</label>
                  <input
                    type="text"
                    placeholder="उदा. Samsung 43 LED / Sony Bravia / CRT"
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    className="w-full bg-[#080d17] border border-slate-700 rounded-md px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-400"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300">आपला परिसर (Area)</label>
                  <input
                    type="text"
                    placeholder="उदा. सुखसागर नगर / बिबवेवाडी / कात्रज / कोंढवा"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    className="w-full bg-[#080d17] border border-slate-700 rounded-md px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-400"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">समस्येचे वर्णन (Problem Description)</label>
                <textarea
                  rows={3}
                  placeholder="टीव्हीमध्ये काय अडचण आहे? (उदा. आवाज येतोय पण स्क्रीन ब्लॅक, स्क्रीनवर लाईन्स, टीव्ही बंद पडला, इत्यादी)"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-[#080d17] border border-slate-700 rounded-md px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-400"
                />
              </div>

              {formError && <p className="text-xs text-rose-400">{formError}</p>}

              <button
                type="submit"
                className="w-full py-3 px-4 text-xs font-semibold text-slate-900 bg-cyan-400 hover:bg-cyan-300 rounded shadow transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>कॉलसाठी विनंती पाठवा (Request Call from Nitin Kutwal)</span>
              </button>
            </form>
          )}

          {/* Sukhasagar Nagar Location Blueprint Map */}
          <div className="pt-4 border-t border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <Navigation className="w-3.5 h-3.5 text-cyan-400" />
                सुखसागर नगर लोकेशन मॅप (Sukhasagar Nagar Map)
              </span>
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent('Sukhasager Nager Ambamata Mandir Pune')}`}
                target="_blank"
                rel="noreferrer"
                className="text-xs text-cyan-400 hover:underline flex items-center gap-1"
              >
                <span>Google Maps वर उघडा</span>
              </a>
            </div>

            {/* Stylized Modern Interactive SVG Map for Sukhasagar Nagar Ambamata Mandir */}
            <div className="relative h-56 w-full rounded-lg overflow-hidden border border-slate-700/80 bg-[#060a12] p-4 flex flex-col justify-between select-none">
              <div 
                className="absolute inset-0 opacity-15"
                style={{
                  backgroundImage: 'linear-gradient(to right, #38bdf8 1px, transparent 1px), linear-gradient(to bottom, #38bdf8 1px, transparent 1px)',
                  backgroundSize: '36px 36px'
                }}
              />

              <div className="relative w-full h-full">
                {/* Sukhasagar Nagar Road */}
                <div className="absolute top-1/2 left-0 right-0 h-9 -translate-y-1/2 bg-slate-800/90 border-y border-slate-700 flex items-center justify-between px-4">
                  <span className="text-[10px] text-slate-300 tracking-wider uppercase font-mono">
                    सुखसागर नगर मुख्य रस्ता (Sukhasagar Nagar Road)
                  </span>
                  <span className="text-[10px] text-amber-400 font-mono">← कात्रज / बिबवेवाडी रस्ता</span>
                </div>

                {/* Ambamata Mandir Lane */}
                <div className="absolute left-1/3 top-0 bottom-0 w-10 bg-slate-900/90 border-x border-slate-800 flex items-center justify-center">
                  <span className="text-[9px] text-amber-300 rotate-90 uppercase tracking-wider whitespace-nowrap font-bold">
                    अंबामाता मंदिर (Mandir Lane)
                  </span>
                </div>

                {/* Shree SAI Electronics Store Pin (Back side of Mandir) */}
                <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center group">
                  <div className="animate-bounce p-2 rounded-full bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-500/50">
                    <MapPin className="w-5 h-5 fill-current" />
                  </div>
                  <div className="mt-1 px-3 py-1 rounded bg-[#090d16] border-2 border-cyan-400 text-cyan-300 text-xs font-bold shadow-xl whitespace-nowrap">
                    श्री साई इलेक्ट्रॉनिक्स (अंबामाता मंदिर मागच्या बाजूला)
                  </div>
                </div>

                {/* Nearby area indicator */}
                <div className="absolute bottom-2 right-4 px-2.5 py-1 rounded bg-slate-900/90 border border-slate-800 text-[10px] text-slate-300 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block animate-pulse"></span>
                  <span>घरपोच टीव्ही पिकअप वाहन उपलब्ध</span>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* 3. Frequently Asked Questions (FAQ) Accordion */}
      <section className="space-y-6 pt-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-400">
            <span>वारंवार विचारले जाणारे प्रश्न (FAQ)</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
            ग्राहकांच्या शंका व खात्रीशीर उत्तरे
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-xl">
            पॅनल दुरुस्ती, वॉरंटी, होम सर्व्हिस व खर्चाविषयीची सर्व माहिती.
          </p>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, index) => {
            const isOpen = openFaqIndex === index;
            return (
              <div
                key={index}
                className="rounded-lg border border-slate-800 bg-[#0c1220] overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(index)}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-800/40 transition-colors"
                >
                  <span className="font-display text-sm sm:text-base font-semibold text-white">
                    {faq.q}
                  </span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-cyan-400 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                  )}
                </button>

                {isOpen && (
                  <div className="px-4 sm:px-5 pb-5 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-slate-800/80 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
};
