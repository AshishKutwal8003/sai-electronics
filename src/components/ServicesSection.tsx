import React, { useState } from 'react';
import { 
  Tv, 
  Zap, 
  Cpu, 
  ShieldAlert, 
  Layers, 
  Volume2, 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  Wrench, 
  ArrowRight,
  Truck,
  Building2,
  HelpCircle
} from 'lucide-react';
import { SERVICES_LIST, SHOP_INFO } from '../data/mockData';

interface ServicesSectionProps {
  onOpenBooking: (serviceTitle?: string) => void;
  onNavigateToRepair: (symptomId?: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ 
  onOpenBooking,
  onNavigateToRepair 
}) => {
  const [selectedServiceId, setSelectedServiceId] = useState<string>(SERVICES_LIST[0].id);

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Tv':
        return <Tv className="w-5 h-5 text-cyan-400" />;
      case 'Zap':
        return <Zap className="w-5 h-5 text-amber-400" />;
      case 'Cpu':
        return <Cpu className="w-5 h-5 text-cyan-400" />;
      case 'ShieldAlert':
        return <ShieldAlert className="w-5 h-5 text-rose-400" />;
      case 'Layers':
        return <Layers className="w-5 h-5 text-emerald-400" />;
      case 'Volume2':
        return <Volume2 className="w-5 h-5 text-indigo-400" />;
      default:
        return <Wrench className="w-5 h-5 text-cyan-400" />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-20">
      
      {/* 1. Header with clear value and natural editorial numbering */}
      <div className="space-y-4 max-w-3xl">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-400">
          <span>Bench Capabilities & Specializations</span>
        </div>
        <h1 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight text-balance">
          Chip-Level TV Repair & Laser Screen Reconditioning
        </h1>
        <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
          Authorized brand service centers commonly advise replacing the entire panel or motherboard, costing up to 70% of a new television. At SAI Electronics, our laboratory repairs genuine micro-circuits at component level, saving you up to 80% while preserving original panel quality.
        </p>
      </div>

      {/* 2. Services List with Editorial Numbers */}
      <div className="space-y-6">
        {SERVICES_LIST.map((svc, index) => {
          const serviceNumber = String(index + 1).padStart(2, '0');
          const isSelected = selectedServiceId === svc.id;

          return (
            <div
              key={svc.id}
              className={`rounded-lg border transition-all ${
                isSelected 
                  ? 'border-cyan-500/50 bg-[#0d1627] shadow-lg shadow-cyan-950/30' 
                  : 'border-slate-800 bg-[#0c1220] hover:border-slate-700'
              }`}
            >
              <div className="p-6 sm:p-8">
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                  
                  {/* Left Column: Number, Title, Description */}
                  <div className="space-y-4 max-w-2xl">
                    <div className="flex items-center gap-3">
                      <span className="font-display text-lg font-bold text-slate-500 tabular-nums">
                        {serviceNumber}.
                      </span>
                      <div className="p-2 rounded bg-slate-900 border border-slate-800">
                        {getServiceIcon(svc.highlightIcon)}
                      </div>
                      <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
                        {svc.title}
                      </h2>
                    </div>

                    <p className="text-sm text-slate-300 leading-relaxed">
                      {svc.fullDesc}
                    </p>

                    {/* Common Symptoms Addressed */}
                    <div className="pt-2">
                      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                        Common Symptoms Repaired:
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {svc.commonSymptoms.map((symptom, sIdx) => (
                          <span
                            key={sIdx}
                            className="text-xs text-slate-300 bg-slate-900/90 border border-slate-800 px-2.5 py-1 rounded"
                          >
                            {symptom}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Key Specifications & Action */}
                  <div className="lg:w-80 shrink-0 bg-[#070b14] border border-slate-800/80 rounded-lg p-5 space-y-4">
                    <div className="space-y-2.5 text-xs">
                      <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                        <span className="text-slate-400">Starting From:</span>
                        <span className="text-base font-bold text-cyan-400 tabular-nums">
                          ₹{svc.priceStartsAt.toLocaleString()}
                        </span>
                      </div>

                      <div className="flex items-center justify-between text-slate-300">
                        <span className="text-slate-400">Turnaround:</span>
                        <span className="font-medium">{svc.estimatedTime}</span>
                      </div>

                      <div className="flex items-center justify-between text-slate-300">
                        <span className="text-slate-400">Warranty:</span>
                        <span className="font-medium text-emerald-400">{svc.warrantyPeriod}</span>
                      </div>

                      <div className="pt-1 text-[11px] text-slate-400">
                        <span className="text-slate-500">Equipment:</span> {svc.equipmentUsed}
                      </div>
                    </div>

                    <div className="pt-2 flex flex-col gap-2">
                      <button
                        onClick={() => onOpenBooking(svc.title)}
                        className="w-full py-2.5 px-3 text-xs font-semibold text-slate-900 bg-cyan-400 hover:bg-cyan-300 rounded shadow transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Wrench className="w-3.5 h-3.5" />
                        <span>Book This Repair</span>
                      </button>

                      <button
                        onClick={() => onNavigateToRepair()}
                        className="w-full py-2 px-3 text-xs font-medium text-slate-300 hover:text-white bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded transition-colors flex items-center justify-center gap-1 cursor-pointer"
                      >
                        <span>Calculate Cost</span>
                        <ArrowRight className="w-3 h-3 text-cyan-400" />
                      </button>
                    </div>

                  </div>

                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* 3. Service Mode Comparison: Doorstep vs Walk-In */}
      <section className="space-y-6 pt-6">
        <div className="space-y-2">
          <h2 className="font-display text-2xl font-bold text-white">
            Two Flexible Ways to Service Your TV
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-xl">
            Choose doorstep pickup for maximum safety with large televisions or visit our central electronic market workshop for instant on-bench inspection.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Mode 1: Doorstep Pickup */}
          <div className="p-6 sm:p-8 rounded-lg border border-slate-800 bg-[#0c1220] space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                <Truck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-white">Doorstep Pickup & Safe Delivery</h3>
                <p className="text-xs text-slate-400">Ideal for 43" to 75" TVs</p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Our technician visits your home with padded transit carriers. We perform initial power and screen checks, provide a physical receipt, safely transport the unit to our workshop, and return it tested.
            </p>

            <ul className="space-y-2 text-xs text-slate-300 pt-2">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Zero hassle carrying fragile glass screens</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>On-site initial check to verify cables & remotes</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Padded transit wrapping to prevent cosmetic scuffs</span>
              </li>
            </ul>

            <button
              onClick={() => onOpenBooking('Doorstep Pickup Service')}
              className="mt-4 w-full py-2.5 text-xs font-semibold text-slate-900 bg-cyan-400 hover:bg-cyan-300 rounded transition-colors cursor-pointer"
            >
              Book Doorstep Pickup Slot
            </button>
          </div>

          {/* Mode 2: In-Shop Workshop Walk-in */}
          <div className="p-6 sm:p-8 rounded-lg border border-slate-800 bg-[#0c1220] space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
                <Building2 className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-white">Walk-In Workshop Diagnostics</h3>
                <p className="text-xs text-slate-400">Station Road, Electronic Market</p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Bring your TV (or unmounted motherboard/boards) directly to our shop. Watch live multimeter and oscilloscope testing on our ESD-safe workbench with direct engineer consultation.
            </p>

            <ul className="space-y-2 text-xs text-slate-300 pt-2">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span>Instant 15-minute bench evaluation & estimate</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span>Direct consultation with senior panel technicians</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span>Express 3-4 hour turnaround for backlight fixes</span>
              </li>
            </ul>

            <div className="pt-4 flex items-center justify-between text-xs text-slate-400">
              <span>Open 7 Days: 9:30 AM – 9:00 PM</span>
              <a
                href={`tel:${SHOP_INFO.phone.replace(/[^0-9+]/g, '')}`}
                className="text-cyan-400 font-semibold hover:underline"
              >
                Call Before Visiting
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4. 5-Step Quality Assurance Guarantee */}
      <section className="rounded-xl border border-slate-800 bg-gradient-to-b from-[#0e1628] to-[#070b14] p-8 sm:p-10">
        <div className="max-w-2xl mb-8 space-y-2">
          <h2 className="font-display text-2xl font-bold text-white">
            Our 5-Step Quality Assurance Protocol
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            Every television repaired at SAI Electronics goes through standardized testing before customer handover.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {[
            { step: '01', title: 'Inspection', desc: 'Oscilloscope voltage checks & microscope COF inspection.' },
            { step: '02', title: 'Fixed Quote', desc: 'Written price estimate approved by you before any work starts.' },
            { step: '03', title: 'Precision Repair', desc: 'Laser bonding or genuine OEM parts installation.' },
            { step: '04', title: '4h Burn-In', desc: 'Continuous 4-hour thermal test to verify zero relapse.' },
            { step: '05', title: 'Warranty Card', desc: 'Up to 6-month written warranty with free after-service support.' },
          ].map((item) => (
            <div key={item.step} className="p-4 rounded bg-[#090d16]/90 border border-slate-800/80 space-y-2">
              <span className="text-xs font-bold text-cyan-400 font-display tabular-nums">
                Step {item.step}
              </span>
              <h3 className="text-sm font-semibold text-white">{item.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
