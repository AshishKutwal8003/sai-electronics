import React, { createContext, useContext, useEffect, useState } from 'react';
import { 
  User, 
  onAuthStateChanged, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  signInWithPopup,
  updateProfile
} from 'firebase/auth';
import { 
  doc, 
  setDoc, 
  getDoc, 
  collection, 
  addDoc, 
  query, 
  where, 
  getDocs, 
  deleteDoc,
  updateDoc,
  serverTimestamp 
} from 'firebase/firestore';
import { auth, db, googleProvider } from '../firebase/config';

export const ADMIN_EMAIL = 'nitinkutwal27830@gmail.com';
export const ADMIN_PASSWORD = '444044';

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  role?: 'admin' | 'customer';
  createdAt?: any;
}

export interface WhatsAppBookingRecord {
  id?: string;
  userId: string;
  customerName: string;
  customerPhone: string;
  address: string;
  tvBrand: string;
  tvSize?: string;
  tvType?: string;
  symptomTitle: string;
  estimatedCost?: string;
  serviceMode: 'doorstep' | 'workshop';
  whatsappNumber: string;
  status: 'pending_whatsapp' | 'confirmed' | 'diagnostic' | 'repairing' | 'testing' | 'ready' | 'completed' | 'delivered';
  createdAt?: any;
  notes?: string;
  advancePaid?: string;
  promisedDate?: string;
  deliverySlot?: string;
  assignedTechnician?: string;
}

interface AuthContextType {
  currentUser: User | null;
  userProfile: UserProfile | null;
  loading: boolean;
  isAdmin: boolean;
  permissionWarning: boolean;
  signIn: (email: string, pass: string) => Promise<void>;
  signUp: (email: string, pass: string, name: string, phone: string, address?: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  adminLogin: (email: string, pass: string) => Promise<boolean>;
  saveWhatsAppBooking: (booking: Omit<WhatsAppBookingRecord, 'userId' | 'createdAt'>) => Promise<string>;
  getUserBookings: () => Promise<WhatsAppBookingRecord[]>;
  getAllBookings: () => Promise<WhatsAppBookingRecord[]>;
  createAdminBooking: (booking: Omit<WhatsAppBookingRecord, 'createdAt'>) => Promise<string>;
  updateBooking: (id: string, updates: Partial<WhatsAppBookingRecord>) => Promise<void>;
  deleteBooking: (id: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

// LocalStorage helpers to ensure offline resilience and seamless flow
const getLocalProfile = (uid: string): UserProfile | null => {
  try {
    const raw = localStorage.getItem(`sai_profile_${uid}`);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const setLocalProfile = (uid: string, profile: UserProfile) => {
  try {
    localStorage.setItem(`sai_profile_${uid}`, JSON.stringify(profile));
  } catch (e) {
    console.warn('LocalStorage save error:', e);
  }
};

const getAllLocalBookings = (): WhatsAppBookingRecord[] => {
  try {
    const raw = localStorage.getItem('sai_all_admin_bookings');
    if (raw) return JSON.parse(raw);
    
    // Fallback: check individual user keys
    const items: WhatsAppBookingRecord[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith('sai_bookings_')) {
        try {
          const userBookings = JSON.parse(localStorage.getItem(key) || '[]');
          items.push(...userBookings);
        } catch {}
      }
    }
    return items;
  } catch {
    return [];
  }
};

const saveAllLocalBookings = (bookings: WhatsAppBookingRecord[]) => {
  try {
    localStorage.setItem('sai_all_admin_bookings', JSON.stringify(bookings));
  } catch (e) {
    console.warn('LocalStorage save bookings error:', e);
  }
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [permissionWarning, setPermissionWarning] = useState<boolean>(false);
  const [adminSession, setAdminSession] = useState<boolean>(() => {
    return localStorage.getItem('sai_admin_authenticated') === 'true';
  });

  const isAdmin = adminSession || currentUser?.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase();

  // Sync auth state & load user document from Firestore (with graceful local fallback)
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      if (user) {
        const isUserAdmin = user.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase();
        if (isUserAdmin) {
          setAdminSession(true);
          localStorage.setItem('sai_admin_authenticated', 'true');
        }

        // Load from local storage immediately for fast UI response
        const cached = getLocalProfile(user.uid);
        if (cached) {
          setUserProfile(cached);
        } else {
          setUserProfile({
            uid: user.uid,
            name: isUserAdmin ? 'Nitin Kutwal (Admin)' : (user.displayName || 'Customer'),
            email: user.email || '',
            phone: isUserAdmin ? '9850195808' : (user.phoneNumber || ''),
            role: isUserAdmin ? 'admin' : 'customer'
          });
        }

        // Attempt Firestore sync
        try {
          const userDocRef = doc(db, 'users', user.uid);
          const docSnap = await getDoc(userDocRef);
          if (docSnap.exists()) {
            const data = docSnap.data() as UserProfile;
            setUserProfile(data);
            setLocalProfile(user.uid, data);
            setPermissionWarning(false);
          } else {
            // New user without doc yet, try writing
            const newProfile: UserProfile = {
              uid: user.uid,
              name: isUserAdmin ? 'Nitin Kutwal (Admin)' : (user.displayName || 'Customer'),
              email: user.email || '',
              phone: isUserAdmin ? '9850195808' : (user.phoneNumber || ''),
              role: isUserAdmin ? 'admin' : 'customer',
              createdAt: serverTimestamp(),
            };
            try {
              await setDoc(userDocRef, newProfile, { merge: true });
              setUserProfile(newProfile);
              setLocalProfile(user.uid, newProfile);
            } catch (err: any) {
              if (err?.code === 'permission-denied' || err?.message?.includes('permission')) {
                setPermissionWarning(true);
              }
            }
          }
        } catch (err: any) {
          if (err?.code === 'permission-denied' || err?.message?.includes('permission')) {
            setPermissionWarning(true);
          }
        }
      } else {
        if (!localStorage.getItem('sai_admin_authenticated')) {
          setUserProfile(null);
        }
        setPermissionWarning(false);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // Standard Customer Sign In with email & password
  const signIn = async (email: string, pass: string) => {
    await signInWithEmailAndPassword(auth, email, pass);
  };

  // Sign Up with email, password & profile info
  const signUp = async (email: string, pass: string, name: string, phone: string, address: string = '') => {
    const cred = await createUserWithEmailAndPassword(auth, email, pass);
    if (cred.user) {
      try {
        await updateProfile(cred.user, { displayName: name });
      } catch (e) {
        console.warn('Profile name update notice:', e);
      }

      const profileData: UserProfile = {
        uid: cred.user.uid,
        name,
        email,
        phone,
        address,
        role: email.toLowerCase() === ADMIN_EMAIL.toLowerCase() ? 'admin' : 'customer',
        createdAt: new Date().toISOString(),
      };

      setUserProfile(profileData);
      setLocalProfile(cred.user.uid, profileData);

      try {
        await setDoc(doc(db, 'users', cred.user.uid), {
          ...profileData,
          createdAt: serverTimestamp(),
        });
        setPermissionWarning(false);
      } catch (err: any) {
        if (err?.code === 'permission-denied' || err?.message?.includes('permission')) {
          setPermissionWarning(true);
        }
      }
    }
  };

  // Dedicated Admin Login using nitinkutwal27830@gmail.com and password 444044
  const adminLogin = async (email: string, pass: string): Promise<boolean> => {
    const normalizedEmail = email.trim().toLowerCase();
    if (normalizedEmail !== ADMIN_EMAIL.toLowerCase() || pass !== ADMIN_PASSWORD) {
      throw new Error('अवैध ॲडमिन ईमेल अथवा पासवर्ड (Invalid Admin Email or Password)');
    }

    setAdminSession(true);
    localStorage.setItem('sai_admin_authenticated', 'true');

    const adminProfile: UserProfile = {
      uid: 'admin_nitin_kutwal',
      name: 'Nitin Kutwal (मालक व ॲडमिन)',
      email: ADMIN_EMAIL,
      phone: '9850195808',
      address: 'Sukhasagar Nagar, Ambamata Mandir Back Side, Pune',
      role: 'admin',
      createdAt: new Date().toISOString()
    };
    setUserProfile(adminProfile);

    // Attempt to authenticate or register in Firebase Auth for cloud sync
    try {
      await signInWithEmailAndPassword(auth, ADMIN_EMAIL, ADMIN_PASSWORD);
    } catch (err: any) {
      if (err.code === 'auth/user-not-found' || err.code === 'auth/invalid-credential') {
        try {
          const cred = await createUserWithEmailAndPassword(auth, ADMIN_EMAIL, ADMIN_PASSWORD);
          await updateProfile(cred.user, { displayName: 'Nitin Kutwal (Admin)' });
          await setDoc(doc(db, 'users', cred.user.uid), {
            ...adminProfile,
            uid: cred.user.uid,
            createdAt: serverTimestamp()
          });
        } catch (createErr) {
          console.warn('Admin account auto-provision note:', createErr);
        }
      }
    }

    return true;
  };

  // Google Sign-In
  const signInWithGoogle = async () => {
    const result = await signInWithPopup(auth, googleProvider);
    if (result.user) {
      const isUserAdmin = result.user.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase();
      const basicProfile: UserProfile = {
        uid: result.user.uid,
        name: isUserAdmin ? 'Nitin Kutwal (Admin)' : (result.user.displayName || 'Google User'),
        email: result.user.email || '',
        phone: result.user.phoneNumber || '',
        role: isUserAdmin ? 'admin' : 'customer'
      };
      if (isUserAdmin) {
        setAdminSession(true);
        localStorage.setItem('sai_admin_authenticated', 'true');
      }
      setUserProfile(basicProfile);
      setLocalProfile(result.user.uid, basicProfile);

      try {
        const userDocRef = doc(db, 'users', result.user.uid);
        const snap = await getDoc(userDocRef);
        if (!snap.exists()) {
          await setDoc(userDocRef, {
            ...basicProfile,
            createdAt: serverTimestamp(),
          });
        } else {
          const remoteData = snap.data() as UserProfile;
          setUserProfile(remoteData);
          setLocalProfile(result.user.uid, remoteData);
        }
        setPermissionWarning(false);
      } catch (err: any) {
        if (err?.code === 'permission-denied' || err?.message?.includes('permission')) {
          setPermissionWarning(true);
        }
      }
    }
  };

  // Sign Out
  const logout = async () => {
    try {
      await signOut(auth);
    } catch {}
    setAdminSession(false);
    localStorage.removeItem('sai_admin_authenticated');
    setUserProfile(null);
    setPermissionWarning(false);
  };

  // Save WhatsApp booking to Firestore and sync local store
  const saveWhatsAppBooking = async (booking: Omit<WhatsAppBookingRecord, 'userId' | 'createdAt'>): Promise<string> => {
    const uid = currentUser ? currentUser.uid : 'guest';
    const fallbackId = `SAI-${Math.floor(1000 + Math.random() * 9000)}`;
    
    const localRecord: WhatsAppBookingRecord = {
      ...booking,
      id: fallbackId,
      userId: uid,
      createdAt: new Date().toISOString(),
    };

    // Save in user local bookings and all admin bookings
    const all = getAllLocalBookings();
    all.unshift(localRecord);
    saveAllLocalBookings(all);

    try {
      const userBookingsKey = `sai_bookings_${uid}`;
      const userBookings = JSON.parse(localStorage.getItem(userBookingsKey) || '[]');
      userBookings.unshift(localRecord);
      localStorage.setItem(userBookingsKey, JSON.stringify(userBookings));
    } catch {}

    // Attempt to write to Firestore
    try {
      const bookingPayload = {
        ...booking,
        userId: uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };

      const docRef = await addDoc(collection(db, 'whatsapp_bookings'), bookingPayload);
      return docRef.id;
    } catch (err: any) {
      if (err?.code === 'permission-denied' || err?.message?.includes('permission')) {
        setPermissionWarning(true);
      }
      return fallbackId;
    }
  };

  // Get user's past bookings
  const getUserBookings = async (): Promise<WhatsAppBookingRecord[]> => {
    if (!currentUser) return [];
    
    const userBookingsKey = `sai_bookings_${currentUser.uid}`;
    let localItems: WhatsAppBookingRecord[] = [];
    try {
      localItems = JSON.parse(localStorage.getItem(userBookingsKey) || '[]');
    } catch {}

    try {
      const q = query(
        collection(db, 'whatsapp_bookings'),
        where('userId', '==', currentUser.uid)
      );
      const querySnapshot = await getDocs(q);
      const firestoreItems: WhatsAppBookingRecord[] = [];
      querySnapshot.forEach((docSnap) => {
        firestoreItems.push({ id: docSnap.id, ...docSnap.data() } as WhatsAppBookingRecord);
      });

      if (firestoreItems.length > 0) {
        const seen = new Set<string>();
        const merged: WhatsAppBookingRecord[] = [];
        for (const item of [...firestoreItems, ...localItems]) {
          const key = item.id || `${item.tvBrand}-${item.symptomTitle}`;
          if (!seen.has(key)) {
            seen.add(key);
            merged.push(item);
          }
        }
        return merged;
      }
    } catch (err: any) {
      if (err?.code === 'permission-denied' || err?.message?.includes('permission')) {
        setPermissionWarning(true);
      }
    }

    return localItems;
  };

  // Admin: Get all bookings across the shop
  const getAllBookings = async (): Promise<WhatsAppBookingRecord[]> => {
    const localItems = getAllLocalBookings();

    try {
      const q = collection(db, 'whatsapp_bookings');
      const querySnapshot = await getDocs(q);
      const firestoreItems: WhatsAppBookingRecord[] = [];
      querySnapshot.forEach((docSnap) => {
        firestoreItems.push({ id: docSnap.id, ...docSnap.data() } as WhatsAppBookingRecord);
      });

      if (firestoreItems.length > 0) {
        const seen = new Set<string>();
        const merged: WhatsAppBookingRecord[] = [];
        for (const item of [...firestoreItems, ...localItems]) {
          const key = item.id || `${item.customerPhone}-${item.tvBrand}-${item.symptomTitle}`;
          if (!seen.has(key)) {
            seen.add(key);
            merged.push(item);
          }
        }
        // Cache for offline admin viewing
        saveAllLocalBookings(merged);
        return merged;
      }
    } catch (err: any) {
      if (err?.code === 'permission-denied' || err?.message?.includes('permission')) {
        setPermissionWarning(true);
      }
    }

    // Default sample seeded bookings if fresh setup
    if (localItems.length === 0) {
      const defaultSeed: WhatsAppBookingRecord[] = [
        {
          id: 'SAI-9210',
          userId: 'seed-1',
          customerName: 'Sanjay More (संजय मोरे)',
          customerPhone: '9820144552',
          address: 'Sukhasagar Nagar, Near Ambamata Mandir, Pune',
          tvBrand: 'Samsung 55"',
          tvType: 'Smart LED',
          tvSize: '55"',
          symptomTitle: 'Sound OK, Screen Completely Black (Backlight Array Failure)',
          estimatedCost: '₹2,400',
          serviceMode: 'doorstep',
          whatsappNumber: '9850195808',
          status: 'testing',
          assignedTechnician: 'Nitin Kutwal',
          notes: 'Installed new OEM aluminum LED strips. Burn-in stress test running.',
          createdAt: new Date().toISOString()
        },
        {
          id: 'SAI-8840',
          userId: 'seed-2',
          customerName: 'Priya Sawant (प्रिया सावंत)',
          customerPhone: '9869277180',
          address: 'Bibwewadi, Pune',
          tvBrand: 'Sony Bravia 43"',
          tvType: '4K UHD',
          tvSize: '40"-43"',
          symptomTitle: '6-Times Red Light Blinking Error Code',
          estimatedCost: '₹2,600',
          serviceMode: 'workshop',
          whatsappNumber: '9850195808',
          status: 'repairing',
          assignedTechnician: 'Nitin Kutwal',
          notes: 'Replaced faulty buck regulator IC and reprogrammed SPI flash ROM.',
          createdAt: new Date(Date.now() - 86400000).toISOString()
        },
        {
          id: 'SAI-7629',
          userId: 'seed-3',
          customerName: 'Ganesh Shinde (गणेश शिंदे)',
          customerPhone: '9920311299',
          address: 'Katraj, Pune',
          tvBrand: 'LG 65"',
          tvType: 'OLED / 4K UHD',
          tvSize: '65"',
          symptomTitle: 'Multiple Vertical Colored Lines (COF Bond)',
          estimatedCost: '₹3,500',
          serviceMode: 'doorstep',
          whatsappNumber: '9850195808',
          status: 'ready',
          assignedTechnician: 'Nitin Kutwal',
          notes: 'Laser ACF bonding completed on optical bonding bench. 4K HDR test passed 100%.',
          createdAt: new Date(Date.now() - 172800000).toISOString()
        }
      ];
      saveAllLocalBookings(defaultSeed);
      return defaultSeed;
    }

    return localItems;
  };

  // Admin: Create new booking from admin end
  const createAdminBooking = async (booking: Omit<WhatsAppBookingRecord, 'createdAt'>): Promise<string> => {
    const bookingId = booking.id || `SAI-${Math.floor(1000 + Math.random() * 9000)}`;
    const newRecord: WhatsAppBookingRecord = {
      ...booking,
      id: bookingId,
      createdAt: new Date().toISOString()
    };

    // Save locally
    const current = getAllLocalBookings();
    current.unshift(newRecord);
    saveAllLocalBookings(current);

    // Save to Firestore
    try {
      const payload = {
        ...newRecord,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      };
      await addDoc(collection(db, 'whatsapp_bookings'), payload);
    } catch (err: any) {
      if (err?.code === 'permission-denied' || err?.message?.includes('permission')) {
        setPermissionWarning(true);
      }
    }

    return bookingId;
  };

  // Admin: Update booking status or notes
  const updateBooking = async (id: string, updates: Partial<WhatsAppBookingRecord>): Promise<void> => {
    // Update local state
    const current = getAllLocalBookings();
    const index = current.findIndex(b => b.id === id);
    if (index !== -1) {
      current[index] = { ...current[index], ...updates };
      saveAllLocalBookings(current);
    }

    // Update in Firestore
    try {
      const docRef = doc(db, 'whatsapp_bookings', id);
      await updateDoc(docRef, {
        ...updates,
        updatedAt: serverTimestamp()
      });
    } catch (err: any) {
      // If error, ignore gracefully
    }
  };

  // Admin: Delete booking
  const deleteBooking = async (id: string): Promise<void> => {
    const current = getAllLocalBookings().filter(b => b.id !== id);
    saveAllLocalBookings(current);

    try {
      await deleteDoc(doc(db, 'whatsapp_bookings', id));
    } catch {}
  };

  return (
    <AuthContext.Provider value={{
      currentUser,
      userProfile,
      loading,
      isAdmin,
      permissionWarning,
      signIn,
      signUp,
      signInWithGoogle,
      logout,
      adminLogin,
      saveWhatsAppBooking,
      getUserBookings,
      getAllBookings,
      createAdminBooking,
      updateBooking,
      deleteBooking
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
