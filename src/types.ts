export type TVType = 'LED' | 'Smart LED' | '4K UHD' | 'OLED' | 'QLED' | 'Curved LED' | 'LCD' | 'CRT';

export type ScreenSize = '32"' | '40"-43"' | '50"' | '55"' | '65"' | '75"+';

export interface TVSymptom {
  id: string;
  name: string;
  category: 'panel' | 'backlight' | 'motherboard' | 'power' | 'audio' | 'ports';
  description: string;
  rootCause: string;
  estTurnaround: string;
  priceRange: { min: number; max: number };
  repairDifficulty: 'Standard' | 'Advanced' | 'Laser Precision';
  warrantyMonths: number;
}

export interface RepairTicket {
  id: string;
  customerName: string;
  phone: string;
  email?: string;
  address?: string;
  city?: string;
  pincode?: string;
  brand: string;
  tvType: TVType;
  size: ScreenSize;
  symptomId: string;
  symptomTitle: string;
  serviceMode: 'doorstep' | 'workshop';
  status: 'received' | 'diagnostic' | 'repairing' | 'testing' | 'ready' | 'delivered';
  dateBooked: string;
  estimatedCompletion: string;
  technicianNotes: string;
  estimatedCost: string;
  technicianName: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'panel' | 'backlight' | 'motherboard' | 'workshop';
  image: string;
  brand: string;
  diagnosis: string;
  solution: string;
  turnaroundTime: string;
}

export interface ServiceDetail {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  commonSymptoms: string[];
  equipmentUsed: string;
  estimatedTime: string;
  warrantyPeriod: string;
  priceStartsAt: number;
  highlightIcon: string;
}
