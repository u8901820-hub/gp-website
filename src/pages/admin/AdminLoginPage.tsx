import React, { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { ArrowLeft, Lock, ShieldCheck } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useClinicData } from '../../contexts/ClinicDataContext';
import { BRAND_ASSETS } from '../../data/seedData';
import { SeoHead } from '../../components/SeoHead';

export const AdminLoginPage: React.FC = () => {
  const { user, authReady, isAuthorizedStaff, signInWithGoogle, logout } = useAuth();
  const { clinicSettings } = useClinicData();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  if (authReady && user && isAuthorizedStaff) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  const handleLogin = async () => {
    setError('');
    setBusy(true);
    try {
      await signInWithGoogle();
    } catch (err) {
      console.error('Sign-in failed:', err);
      setError('Sign-in could not be completed. Please allow the popup window and try again.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <SeoHead
        title={`Staff Sign In | ${clinicSettings.clinicName}`}
        description="Authorized staff portal for clinic scheduling and content management."
      />
      <div className="min-h-screen bg-[#F4F7FB] flex flex-col justify-center items-center p-4">
        <div className="w-full max-w-md bg-white border border-[#E2E8F0] rounded-3xl p-8 sm:p-10">
          <div className="flex justify-center mb-6">
            <img
              src={clinicSettings.logoUrl || BRAND_ASSETS.logo}
              alt={clinicSettings.clinicName}
              className="h-14 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-[#00285E] mb-2">Clinic Staff Portal</h1>
            <p className="text-sm text-[#64748B]">
              Sign in with your authorized Google account to manage appointments, enquiries, blogs, and website content.
            </p>
          </div>

          {error && (
            <div role="alert" className="mb-5 p-3.5 rounded-xl bg-[#FFF4EC] border border-[#FF6B00]/40 text-xs text-[#9A3412]">
              {error}
            </div>
          )}

          {authReady && user && !isAuthorizedStaff && (
            <div className="mb-6 p-4 rounded-xl bg-[#F4F7FB] border border-[#CBD5E1] text-sm text-[#334155] space-y-3">
              <p className="font-semibold text-[#00285E]">Access Not Assigned</p>
              <p className="text-xs leading-relaxed">
                Signed in as <strong>{user.email}</strong>, which does not currently have clinic staff permissions. Please contact the Super Admin to assign your role or sign in with an authorized account.
              </p>
              <button
                type="button"
                onClick={logout}
                className="w-full py-2 rounded-lg border border-[#CBD5E1] bg-white text-xs font-semibold text-[#00285E] hover:border-[#00285E]"
              >
                Sign out & switch account
              </button>
            </div>
          )}

          <button
            type="button"
            disabled={busy || !authReady}
            onClick={handleLogin}
            className="w-full flex items-center justify-center gap-3 px-5 py-3.5 rounded-xl bg-[#00285E] hover:bg-[#0A3C7D] disabled:opacity-60 text-white text-sm font-semibold transition-colors"
          >
            <Lock className="w-4 h-4 text-[#FF8528]" />
            {busy ? 'Opening Sign-In...' : 'Continue with Google'}
          </button>

          <div className="mt-6 pt-5 border-t border-[#E2E8F0] flex items-center justify-between text-xs text-[#64748B]">
            <Link to="/" className="inline-flex items-center gap-1 hover:text-[#00285E]">
              <ArrowLeft className="w-3.5 h-3.5" /> Public Website
            </Link>
            <span className="inline-flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#00285E]" />
              Role-Protected Access
            </span>
          </div>
        </div>
      </div>
    </>
  );
};
