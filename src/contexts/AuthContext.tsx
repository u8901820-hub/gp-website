import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import {
  auth,
  BOOTSTRAPPED_ADMIN_EMAIL,
  db,
  googleProvider,
} from '../firebase';
import type { AdminUser, StaffRole } from '../types/clinic';

interface AuthContextValue {
  user: User | null;
  authReady: boolean;
  staffProfile: AdminUser | null;
  role: StaffRole | null;
  isAuthorizedStaff: boolean;
  isContentAdmin: boolean;
  isSuperAdmin: boolean;
  signInWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [staffProfile, setStaffProfile] = useState<AdminUser | null>(null);
  const [authReady, setAuthReady] = useState(false);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      if (!nextUser) {
        setStaffProfile(null);
        setAuthReady(true);
        return;
      }

      const isBootstrapped =
        nextUser.emailVerified && nextUser.email === BOOTSTRAPPED_ADMIN_EMAIL;

      try {
        const snap = await getDoc(doc(db, 'admins', nextUser.uid));
        if (snap.exists()) {
          const data = snap.data() as Omit<AdminUser, 'id'>;
          setStaffProfile({ id: snap.id, ...data });
        } else if (isBootstrapped) {
          setStaffProfile({
            id: nextUser.uid,
            uid: nextUser.uid,
            email: nextUser.email || BOOTSTRAPPED_ADMIN_EMAIL,
            displayName: nextUser.displayName || 'Clinic Owner',
            role: 'SUPER_ADMIN',
            active: true,
          });
        } else {
          setStaffProfile(null);
        }
      } catch {
        if (isBootstrapped) {
          setStaffProfile({
            id: nextUser.uid,
            uid: nextUser.uid,
            email: nextUser.email || BOOTSTRAPPED_ADMIN_EMAIL,
            displayName: nextUser.displayName || 'Clinic Owner',
            role: 'SUPER_ADMIN',
            active: true,
          });
        } else {
          setStaffProfile(null);
        }
      } finally {
        setAuthReady(true);
      }
    });
    return unsub;
  }, []);

  const signInWithGoogle = async () => {
    await signInWithPopup(auth, googleProvider);
  };

  const logout = async () => {
    await signOut(auth);
  };

  const role: StaffRole | null = staffProfile?.active ? staffProfile.role : null;
  const isAuthorizedStaff = Boolean(role);
  const isContentAdmin = role === 'SUPER_ADMIN' || role === 'ADMIN';
  const isSuperAdmin = role === 'SUPER_ADMIN';

  return (
    <AuthContext.Provider
      value={{
        user,
        authReady,
        staffProfile,
        role,
        isAuthorizedStaff,
        isContentAdmin,
        isSuperAdmin,
        signInWithGoogle,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
