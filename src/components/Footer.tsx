import React from 'react';
import { Phone, MapPin, Mail, Wrench, ShieldCheck, Heart, Award } from 'lucide-react';
import { SHOP_INFO } from '../data/mockData';

interface FooterProps {
  onNavigate: (section: string) => void;
  onOpenBooking: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenBooking }) => {
  return (
    <footer className="border-t border-slate-800 bg-[#060a12] text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          
          {/* Col 1: Brand & Specialization */}
          <div className="space-y-3 md:col-span-1">
            <div>
              <p className="text-[11px] text-amber-400 font-semibold">{SHOP_INFO.blessing}</p>
              <span className="font-display text-lg font-bold text-white tracking-tight">
                {SHOP_INFO.marathiName}
              </span>
              <p className="text-xs text-slate-300 font-medium">Shree Sai Electronics</p>
            </div>
            
            <p className="text-slate-400 text-xs leading-relaxed">
              मालक: <strong className="text-white">नितिन कुतवळ (Nitin Kutwal)</strong>
              <br />
              स्थापना: 2000 पासून (25 Years Experience). एल सी डी, एल ई डी, सी आर टी टीव्ही रिपेअरिंग तज्ज्ञ.
            </p>

            <div className="pt-1 flex items-center gap-1.5 text-cyan-400 text-xs">
              <Award className="w-4 h-4 text-amber-400" />
              <span>२५ वर्षे अखंड विश्वासाची सेवा</span>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="space-y-2">
            <p className="font-semibold text-white uppercase tracking-wider text-[11px]">नेव्हिगेशन (Navigation)</p>
            <ul className="space-y-1.5">
              <li>
                <button
                  onClick={() => onNavigate('home')}
                  className="hover:text-cyan-400 transition-colors cursor-pointer"
                >
                  मुख्य पान (Home)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('services')}
                  className="hover:text-cyan-400 transition-colors cursor-pointer"
                >
                  सर्व्हिसेस (Repair Services)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('repair')}
                  className="hover:text-cyan-400 transition-colors cursor-pointer"
                >
                  खर्च अंदाज व ट्रॅकर (Cost Estimator)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('gallery')}
                  className="hover:text-cyan-400 transition-colors cursor-pointer"
                >
                  गॅलरी (Workshop Gallery)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('contact')}
                  className="hover:text-cyan-400 transition-colors cursor-pointer"
                >
                  संपर्क व लोकेशन (Contact & Location)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('admin')}
                  className="text-amber-400/90 hover:text-amber-300 font-semibold transition-colors cursor-pointer flex items-center gap-1"
                >
                  <span>🔐 ॲडमिन पोर्टल (Admin Portal)</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Specialized Capabilities */}
          <div className="space-y-2">
            <p className="font-semibold text-white uppercase tracking-wider text-[11px]">दुरुस्ती सेवा (Repairs)</p>
            <ul className="space-y-1.5 text-slate-400">
              <li>एलईडी बॅकलाइट रिप्लेसमेंट (Sound OK, No Display)</li>
              <li>पॅनल लेसर बॉन्डिंग (उभ्या/आडव्या लाईन्स)</li>
              <li>मदरबोर्ड व स्मार्ट अँड्रॉइड कार्ड दुरुस्ती</li>
              <li>पॉवर सप्लाय व एसएमपीएस दुरुस्ती</li>
              <li>सी आर टी (CRT) टीव्ही दुरुस्ती व ऑडिओ</li>
              <li>घरपोच होम सर्व्हिस (Doorstep Pickup)</li>
            </ul>
          </div>

          {/* Col 4: Workshop Hours & Direct Line */}
          <div className="space-y-3">
            <p className="font-semibold text-white uppercase tracking-wider text-[11px]">थेट संपर्क व पत्ता</p>
            <div className="space-y-0.5 text-slate-300">
              <p>{SHOP_INFO.address}</p>
              <p className="text-cyan-400">{SHOP_INFO.city}</p>
              <p className="text-[11px] text-slate-400">लँडमार्क: {SHOP_INFO.landmark}</p>
            </div>
            
            <div className="pt-1 space-y-1">
              <p className="text-[11px] text-slate-400">सकाळी ९:०० ते रात्री ९:३० (७ दिवस चालू)</p>
              <div className="font-mono text-sm font-bold text-white flex flex-col">
                <a href={`tel:${SHOP_INFO.primaryPhone}`} className="text-cyan-400 hover:underline">
                  {SHOP_INFO.primaryPhone}
                </a>
                <a href={`tel:${SHOP_INFO.secondaryPhone}`} className="text-cyan-400 hover:underline">
                  {SHOP_INFO.secondaryPhone}
                </a>
              </div>
            </div>

            <button
              onClick={onOpenBooking}
              className="mt-2 w-full py-2 px-3 text-xs font-semibold text-slate-900 bg-cyan-400 hover:bg-cyan-300 rounded transition-colors cursor-pointer flex items-center justify-center gap-1.5"
            >
              <Wrench className="w-3.5 h-3.5" />
              <span>Book Doorstep TV Service</span>
            </button>
          </div>

        </div>

        {/* Quiet Bottom Copyright */}
        <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <p>© {new Date().getFullYear()} {SHOP_INFO.marathiName} ({SHOP_INFO.name}) · मालक: नितिन कुतवळ. सर्व हक्क राखीव.</p>
          <div className="flex items-center gap-3">
            <span>{SHOP_INFO.motto}</span>
            <span aria-hidden="true">·</span>
            <span>सुखसागर नगर, पुणे</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
