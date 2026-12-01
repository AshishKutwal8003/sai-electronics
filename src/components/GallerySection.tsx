import React, { useState, useRef } from 'react';
import { 
  Tv, 
  Sparkles, 
  Cpu, 
  Wrench, 
  Clock, 
  CheckCircle2, 
  SlidersHorizontal, 
  X,
  ExternalLink,
  ZoomIn,
  Camera,
  Upload,
  MessageSquare,
  FileImage,
  RefreshCw,
  Send,
  ShieldCheck,
  Check
} from 'lucide-react';
import { 
  GALLERY_ITEMS, 
  PANEL_BONDING_IMAGE, 
  BACKLIGHT_IMAGE, 
  MOTHERBOARD_IMAGE, 
  HERO_IMAGE,
  SHOP_INFO 
} from '../data/mockData';
import { GalleryItem } from '../types';
import { useAuth } from '../context/AuthContext';

interface GallerySectionProps {
  onOpenBooking: (serviceName?: string) => void;
}

export const GallerySection: React.FC<GallerySectionProps> = ({ onOpenBooking }) => {
  const { currentUser, userProfile, saveWhatsAppBooking } = useAuth();
  const [activeFilter, setActiveFilter] = useState<'all' | 'panel' | 'backlight' | 'motherboard' | 'workshop'>('all');
  const [activeModalItem, setActiveModalItem] = useState<GalleryItem | null>(null);

  // Before & After Interactive Slider State (0 to 100%)
  const [sliderPosition, setSliderPosition] = useState<number>(50);

  // Upload TV Photo State
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [uploadedFileName, setUploadedFileName] = useState<string>('');
  const [tvBrand, setTvBrand] = useState<string>('Samsung');
  const [problemDescription, setProblemDescription] = useState<string>('');
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [shareNotice, setShareNotice] = useState<string>('');

  const filteredItems = activeFilter === 'all' 
    ? GALLERY_ITEMS 
    : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  // File Upload Handlers
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setUploadedFile(file);
      setUploadedFileName(file.name);
      const reader = new FileReader();
      reader.onload = (event) => {
        setUploadedImage(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      setUploadedFile(file);
      setUploadedFileName(file.name);
      const reader = new FileReader();
      reader.onload = (event) => {
        setUploadedImage(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  // Sample TV Problem Photos for Quick Testing
  const handleLoadSample = (sampleUrl: string, sampleName: string) => {
    setUploadedFile(null);
    setUploadedImage(sampleUrl);
    setUploadedFileName(sampleName);
  };

  const sendTextToWhatsApp = async () => {
    setShareNotice('');
    const message = `Hello Nitin ji, I need help with my ${tvBrand} TV. Problem: ${problemDescription || 'Please contact me about a TV problem'}. Please advise the estimated repair cost.`;

    // WhatsApp's click-to-chat URL accepts text only. When a photo is selected,
    // leave the composer ready for the image and its caption to be sent together.
    const whatsappUrl = `https://wa.me/${SHOP_INFO.primaryPhone}${uploadedImage ? '' : `?text=${encodeURIComponent(message)}`}`;
    const openWhatsAppWeb = (notice: string) => {
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      setShareNotice(notice);
    };

    if (uploadedImage) {
      let photoFile = uploadedFile;
      if (!photoFile) {
        try {
          const response = await fetch(uploadedImage);
          const blob = await response.blob();
          photoFile = new File([blob], uploadedFileName || 'tv-problem-photo.jpg', { type: blob.type || 'image/jpeg' });
        } catch {
          openWhatsAppWeb('WhatsApp opened. Attach the photo, add the TV details as its caption, then press Send once.');
          return;
        }
      }

      const shareData: ShareData = { title: 'TV repair consultation', text: message, files: [photoFile] };
      if (typeof navigator.share === 'function' && navigator.canShare?.(shareData)) {
        try {
          await navigator.share(shareData);
          setShareNotice(`In the share menu, choose WhatsApp, select the owner's chat (${SHOP_INFO.primaryPhone}), review the photo and TV details, then press Send.`);
        } catch (error) {
          if (error instanceof Error && error.name === 'AbortError') return;
          openWhatsAppWeb('WhatsApp opened. Attach the photo, add the TV details as its caption, then press Send once.');
        }
      } else {
        // Desktop browsers generally cannot attach a file through wa.me. Copy the image
        // to the clipboard so it can be pasted into the opened WhatsApp Web chat.
        openWhatsAppWeb('WhatsApp opened. Copying the photo… Paste it in the chat, add the TV details as the caption, then press Send once.');
        try {
          if (!navigator.clipboard?.write || typeof ClipboardItem === 'undefined') throw new Error('Image clipboard unavailable');
          const clipboardBlob = photoFile.type.startsWith('image/png')
            ? photoFile
            : await createImageBitmap(photoFile).then((bitmap) => {
                const canvas = document.createElement('canvas');
                canvas.width = bitmap.width;
                canvas.height = bitmap.height;
                canvas.getContext('2d')?.drawImage(bitmap, 0, 0);
                bitmap.close();
                return new Promise<Blob>((resolve, reject) => canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error('Could not prepare image')), 'image/png'));
              });
          await navigator.clipboard.write([new ClipboardItem({ [clipboardBlob.type]: clipboardBlob })]);
          setShareNotice('Photo copied. In WhatsApp, press Ctrl+V (Cmd+V on Mac), type the TV problem in the caption box, then press Send once to send both together.');
        } catch {
          const downloadUrl = URL.createObjectURL(photoFile);
          const link = document.createElement('a');
          link.href = downloadUrl;
          link.download = photoFile.name || 'tv-problem-photo.jpg';
          link.click();
          URL.revokeObjectURL(downloadUrl);
          setShareNotice('WhatsApp opened and the photo downloaded. Attach it, type the TV problem in its caption, then press Send once to send both together.');
        }
      }
    } else {
      openWhatsAppWeb('WhatsApp opened with your message. Press Send to continue.');
    }

    if (currentUser) {
      void saveWhatsAppBooking({
        customerName: userProfile?.name || currentUser.displayName || 'WhatsApp Consultation Customer',
        customerPhone: userProfile?.phone || currentUser.phoneNumber || 'Not provided',
        address: userProfile?.address || 'Sukhasagar Nagar Area',
        tvBrand: tvBrand || 'Smart TV',
        symptomTitle: `WhatsApp Consultation: ${problemDescription || 'TV Problem'}`,
        serviceMode: 'doorstep',
        whatsappNumber: SHOP_INFO.primaryPhone,
        status: 'pending_whatsapp',
        notes: `WhatsApp consultation requested for ${tvBrand}${uploadedFile ? ` with photo ${uploadedFile.name}` : ''}.`,
      }).catch((error) => console.error('Error saving WhatsApp booking:', error));
    }

  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-20">
      
      {/* 1. Header */}
      <div className="space-y-4 max-w-3xl">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-400">
          <span>दुकान गॅलरी व स्क्रीन दुरुस्ती (Workshop Gallery)</span>
        </div>
        <h1 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight text-balance">
          Workshop Restorations & Screen Repair Gallery
        </h1>
        <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
          श्री साई इलेक्ट्रॉनिक्सच्या ठाणे कार्यशाळेतील प्रत्यक्ष दुरुस्तीचे फोटो. लेसर बॉन्डिंग, ओरिजिनल बॅकलाइट आणि मदरबोर्ड चिप रिपेअरिंगचे खरे काम पहा.
        </p>
      </div>

      {/* 2. Upload Your TV Problem Photo (Directly matching user screenshot) */}
      <section className="bg-gradient-to-b from-[#0b1426] via-[#080e1b] to-[#060a12] border border-cyan-500/30 rounded-2xl p-6 sm:p-12 shadow-2xl relative overflow-hidden">
        {/* Subtle radial glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-3xl mx-auto text-center space-y-4 relative z-10">
          
          <div className="inline-block">
            <span className="text-xs font-bold tracking-widest uppercase text-cyan-400 font-mono">
              TV PROBLEM CONSULTATION
            </span>
          </div>

          <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Describe Your TV <span className="text-cyan-400">Problem</span>
          </h2>

          <p className="text-xs sm:text-base text-slate-300 max-w-xl mx-auto leading-relaxed">
            Add your TV details and photo. On desktop, the photo is copied so you can paste it into WhatsApp with Ctrl+V.
          </p>

          {/* Hidden File Input */}
          <input
            type="file"
            ref={fileInputRef}
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />

          {!uploadedImage ? (
            /* Upload Dropzone Container matching user's screenshot */
            <div
              onClick={() => fileInputRef.current?.click()}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`mt-6 border-2 border-dashed rounded-2xl p-10 sm:p-14 cursor-pointer transition-all duration-300 flex flex-col items-center justify-center space-y-4 ${
                isDragging 
                  ? 'border-cyan-300 bg-cyan-950/40 scale-101 shadow-lg shadow-cyan-500/30' 
                  : 'border-cyan-500/50 bg-[#0c182f]/50 hover:border-cyan-400 hover:bg-[#0c182f]/80'
              }`}
            >
              {/* Glowing Camera Icon Box */}
              <div className="w-16 h-16 rounded-xl bg-cyan-500/20 border border-cyan-400/50 text-cyan-300 flex items-center justify-center shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform">
                <Camera className="w-8 h-8" />
              </div>

              <div className="space-y-1 text-center">
                <p className="text-lg font-bold text-white">
                  Add a TV problem photo
                </p>
                <p className="text-xs text-slate-400">
                  Choose a photo from your gallery, or take a new photo with your camera
                </p>
              </div>

              <div className="pt-2 flex items-center gap-2 text-[11px] text-slate-500">
                <span>Supports JPG, PNG, WEBP</span>
                <span aria-hidden="true">·</span>
                <span>Max 15MB</span>
              </div>
            </div>
          ) : (
            /* Uploaded Preview & Instant Action Card */
            <div className="mt-6 bg-[#0c1527] border border-cyan-500/50 rounded-xl p-6 text-left space-y-6 animate-in fade-in duration-300">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">
                    <Check className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-white">
                      Image ready to share
                    </h3>
                    <p className="text-xs text-slate-400 truncate max-w-xs">{uploadedFileName}</p>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setUploadedImage(null);
                    setUploadedFile(null);
                    setUploadedFileName('');
                  }}
                  className="text-xs text-rose-400 hover:text-rose-300 flex items-center gap-1 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                  <span>Remove / Change Photo</span>
                </button>
              </div>

              {/* Image Preview & Details */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-5 h-56 rounded-lg overflow-hidden border border-slate-700 bg-slate-950">
                  <img
                    src={uploadedImage}
                    alt="Uploaded TV problem preview"
                    className="w-full h-full object-contain"
                  />
                </div>

                <div className="md:col-span-7 space-y-4">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-300">TV Brand / Model (Optional):</label>
                    <input
                      type="text"
                      placeholder="e.g. Samsung 43 LED / Sony Bravia 55"
                      value={tvBrand}
                      onChange={(e) => setTvBrand(e.target.value)}
                      className="w-full bg-[#080d17] border border-slate-700 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-300">What issue are you noticing? (Optional):</label>
                    <input
                      type="text"
                      placeholder="e.g. lines on screen, black screen with sound, blinking red light"
                      value={problemDescription}
                      onChange={(e) => setProblemDescription(e.target.value)}
                      className="w-full bg-[#080d17] border border-slate-700 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
                    />
                  </div>

                  {/* Direct WhatsApp Send Action to Nitin Kutwal */}
                  <div className="pt-2 flex flex-col sm:flex-row gap-3">
                    <button
                      type="button"
                      onClick={() => void sendTextToWhatsApp()}
                      className="flex-1 py-3 px-4 text-xs font-semibold text-slate-950 bg-emerald-400 hover:bg-emerald-300 rounded shadow transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      <MessageSquare className="w-4 h-4 fill-current" />
                      <span>Prepare WhatsApp photo</span>
                    </button>

                    <button
                      onClick={() => onOpenBooking(`Photo Upload: ${tvBrand} - ${problemDescription || 'Screen Problem'}`)}
                      className="py-3 px-4 text-xs font-semibold text-slate-900 bg-cyan-400 hover:bg-cyan-300 rounded transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Wrench className="w-4 h-4" />
                      <span>Book Pickup</span>
                    </button>
                  </div>
                  {shareNotice && <p className="text-xs text-amber-300" role="status">{shareNotice}</p>}
                </div>
              </div>

            </div>
          )}

          {/* Quick Sample Selector for immediate interactive testing */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-slate-400">
            <span>Example photos:</span>
            <button
              onClick={() => handleLoadSample(PANEL_BONDING_IMAGE, 'Sample-Screen-Lines.jpg')}
              className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 hover:border-cyan-400 text-cyan-300 text-[11px] cursor-pointer"
            >
              Screen Lines (पॅनल लाईन्स)
            </button>
            <button
              onClick={() => handleLoadSample(BACKLIGHT_IMAGE, 'Sample-Backlight-Issue.jpg')}
              className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 hover:border-cyan-400 text-cyan-300 text-[11px] cursor-pointer"
            >
              Backlight / No Display
            </button>
            <button
              onClick={() => handleLoadSample(MOTHERBOARD_IMAGE, 'Sample-Motherboard-Glitch.jpg')}
              className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 hover:border-cyan-400 text-cyan-300 text-[11px] cursor-pointer"
            >
              Bootloop / Motherboard
            </button>
          </div>

        </div>
      </section>

      {/* 3. Professional Service. Fair Pricing (Directly matching screenshot footer) */}
      <section className="space-y-6">
        <div className="text-center space-y-2">
          <span className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider">
            REPAIR CHARGES
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-white tracking-tight">
            Professional Service. <span className="text-cyan-400">Fair Pricing</span>
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm max-w-lg mx-auto">
            100% transparent rates. No surprise charges. Written estimate provided before starting any work.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-xl bg-[#0c1220] border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-400">Backlight Array</span>
              <span className="text-xs text-emerald-400 font-bold">6 Mo Warranty</span>
            </div>
            <h3 className="font-display text-base font-bold text-white">Full Strip Set Change</h3>
            <p className="text-2xl font-display font-bold text-cyan-400 tabular-nums">From ₹1,200</p>
            <p className="text-[11px] text-slate-400">100% original aluminum heat-sink strips for LED/Smart TVs.</p>
          </div>

          <div className="p-5 rounded-xl bg-[#0c1220] border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-400">Laser Panel Bonding</span>
              <span className="text-xs text-emerald-400 font-bold">6 Mo Warranty</span>
            </div>
            <h3 className="font-display text-base font-bold text-white">Screen Line & COF Fix</h3>
            <p className="text-2xl font-display font-bold text-cyan-400 tabular-nums">From ₹2,000</p>
            <p className="text-[11px] text-slate-400">Restores vertical/horizontal lines without buying a new panel.</p>
          </div>

          <div className="p-5 rounded-xl bg-[#0c1220] border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-400">Motherboard & BGA</span>
              <span className="text-xs text-emerald-400 font-bold">6 Mo Warranty</span>
            </div>
            <h3 className="font-display text-base font-bold text-white">Chip-Level Repair</h3>
            <p className="text-2xl font-display font-bold text-cyan-400 tabular-nums">From ₹1,500</p>
            <p className="text-[11px] text-slate-400">Boot loop, Android logo freeze, and HDMI port micro-soldering.</p>
          </div>

          <div className="p-5 rounded-xl bg-[#0c1220] border border-emerald-500/30 bg-emerald-950/10 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-emerald-400">TMC Home Service</span>
              <span className="text-xs text-emerald-300 font-bold">All Thane Wards</span>
            </div>
            <h3 className="font-display text-base font-bold text-white">Doorstep Safe Inspection</h3>
            <p className="text-2xl font-display font-bold text-emerald-400 tabular-nums">From ₹300</p>
            <p className="text-[11px] text-slate-300">On-site technical checkup & padded pickup transport across TMC.</p>
          </div>
        </div>
      </section>

      {/* 4. Interactive Before & After Comparison Showcase */}
      <section className="bg-[#0c1220] border border-slate-800 rounded-xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-mono text-cyan-400 font-semibold uppercase">Interactive Comparison</span>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
              Sony Bravia 55" 4K HDR: Vertical Lines vs Restored Screen
            </h2>
          </div>
          <div className="text-xs text-slate-400">
            Drag the slider to compare before vs after laser bonding
          </div>
        </div>

        {/* Visual Slider Frame */}
        <div className="relative h-72 sm:h-96 w-full rounded-lg overflow-hidden border border-slate-700/80 select-none touch-none bg-slate-950">
          
          {/* AFTER: Restored Perfect Screen */}
          <div className="absolute inset-0">
            <img
              src={PANEL_BONDING_IMAGE}
              alt="Restored vibrant television display after repair"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover filter contrast-110 brightness-105"
            />
            <div className="absolute bottom-4 right-4 px-3 py-1 bg-emerald-950/80 border border-emerald-500/40 rounded text-emerald-300 text-xs font-semibold backdrop-blur-sm">
              After: Flawless 4K Picture Restored
            </div>
          </div>

          {/* BEFORE: Damaged Screen Overlay */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ width: `${sliderPosition}%` }}
          >
            <div className="relative w-full h-full">
              <img
                src={PANEL_BONDING_IMAGE}
                alt="Damaged television screen before repair with simulated lines"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover filter contrast-90 brightness-70 grayscale-30"
              />
              <div 
                className="absolute inset-0 pointer-events-none opacity-85"
                style={{
                  backgroundImage: `repeating-linear-gradient(90deg, 
                    rgba(255, 0, 80, 0.7) 0px, rgba(255, 0, 80, 0.7) 3px,
                    transparent 3px, transparent 18px,
                    rgba(0, 255, 100, 0.7) 18px, rgba(0, 255, 100, 0.7) 22px,
                    transparent 22px, transparent 40px,
                    rgba(0, 200, 255, 0.8) 40px, rgba(0, 200, 255, 0.8) 42px,
                    transparent 42px, transparent 65px
                  )`
                }}
              />
              <div className="absolute bottom-4 left-4 px-3 py-1 bg-rose-950/80 border border-rose-500/40 rounded text-rose-300 text-xs font-semibold backdrop-blur-sm">
                Before: Severe COF Gate Lines
              </div>
            </div>
          </div>

          {/* Slider Divider Bar */}
          <div
            className="absolute top-0 bottom-0 w-1 bg-cyan-400 cursor-ew-resize flex items-center justify-center shadow-[0_0_12px_rgba(56,189,248,0.8)]"
            style={{ left: `${sliderPosition}%` }}
          >
            <div className="w-8 h-8 rounded-full bg-cyan-400 text-slate-900 flex items-center justify-center shadow-lg cursor-ew-resize">
              <SlidersHorizontal className="w-4 h-4 rotate-90" />
            </div>
          </div>

          <input
            type="range"
            min="0"
            max="100"
            value={sliderPosition}
            onChange={(e) => setSliderPosition(Number(e.target.value))}
            className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
            aria-label="Before and after television screen repair slider"
          />
        </div>

        <div className="p-4 rounded-md bg-[#080d17] border border-slate-800 text-xs text-slate-300 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-slate-400">Diagnosis:</span> Overheated source COF ribbon debonded from TFT ITO glass contact pad.
          </div>
          <div className="text-emerald-400 font-semibold">
            Solution: Laser Pulse Bonding · Saved ₹34,000 panel replacement
          </div>
        </div>
      </section>

      {/* 5. Filterable Gallery Grid */}
      <div className="space-y-6">
        <div className="flex flex-wrap items-center gap-2 p-1.5 bg-[#0d1424] border border-slate-800 rounded-lg max-w-xl">
          {[
            { id: 'all', label: 'All Cases' },
            { id: 'panel', label: 'Panel & COF Bonding' },
            { id: 'backlight', label: 'LED Backlights' },
            { id: 'motherboard', label: 'Motherboards & ICs' },
            { id: 'workshop', label: 'Laboratory Facility' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id as any)}
              className={`py-1.5 px-3 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                activeFilter === tab.id
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveModalItem(item)}
              className="group rounded-lg overflow-hidden border border-slate-800 bg-[#0c1220] hover:border-cyan-500/50 transition-all cursor-pointer flex flex-col justify-between"
            >
              <div className="h-64 w-full overflow-hidden relative bg-slate-950">
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c1220] via-transparent to-transparent" />
                
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#090d16]/80 border border-slate-700/60 text-[11px] font-mono text-cyan-400 backdrop-blur-sm">
                  {item.brand}
                </div>

                <div className="absolute bottom-3 right-3 p-2 rounded-full bg-slate-900/80 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="w-4 h-4" />
                </div>
              </div>

              <div className="p-6 space-y-3">
                <h3 className="font-display text-lg font-bold text-white group-hover:text-cyan-400 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                  {item.diagnosis}
                </p>

                <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-cyan-400" />
                    Turnaround: {item.turnaroundTime}
                  </span>
                  <span className="text-cyan-400 font-semibold group-hover:underline">
                    Inspect Case Details →
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 6. High-Res Modal Lightbox */}
      {activeModalItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative max-w-3xl w-full bg-[#0c1220] border border-slate-700 rounded-xl overflow-hidden shadow-2xl space-y-6">
            
            <div className="p-6 pb-0 flex items-center justify-between">
              <div>
                <span className="text-xs font-mono text-cyan-400 font-semibold">{activeModalItem.brand}</span>
                <h2 className="font-display text-xl font-bold text-white">{activeModalItem.title}</h2>
              </div>
              <button
                onClick={() => setActiveModalItem(null)}
                className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="h-72 sm:h-96 w-full overflow-hidden bg-slate-950 px-6">
              <img
                src={activeModalItem.image}
                alt={activeModalItem.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover rounded-lg border border-slate-800"
              />
            </div>

            <div className="p-6 pt-0 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-3 rounded bg-[#070b14] border border-slate-800">
                  <span className="text-slate-400 font-semibold block mb-1">Issue / Diagnosis:</span>
                  <p className="text-slate-200 leading-relaxed">{activeModalItem.diagnosis}</p>
                </div>
                <div className="p-3 rounded bg-[#070b14] border border-slate-800">
                  <span className="text-slate-400 font-semibold block mb-1">Solution Applied:</span>
                  <p className="text-emerald-300 leading-relaxed">{activeModalItem.solution}</p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800">
                <span className="text-xs text-slate-400">Turnaround completed in {activeModalItem.turnaroundTime}</span>
                <button
                  onClick={() => {
                    const title = activeModalItem.title;
                    setActiveModalItem(null);
                    onOpenBooking(title);
                  }}
                  className="py-2 px-4 text-xs font-semibold text-slate-900 bg-cyan-400 hover:bg-cyan-300 rounded shadow transition-colors cursor-pointer"
                >
                  Book Similar Repair
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
