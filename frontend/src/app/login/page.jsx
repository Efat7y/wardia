'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ShieldCheck,
  UserCheck,
  Phone,
  CreditCard,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
  Lock,
  Building2,
  Sparkles,
  ShieldAlert,
} from 'lucide-react';
import { loadState, loginWorker } from '@/lib/store';

export default function WorkerLoginPage() {
  const router = useRouter();
  const [state, setState] = useState(null);
  const [identifier, setIdentifier] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setState(loadState());
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    setIsLoading(true);

    const clean = identifier.trim().replace(/\s+/g, '');
    if (!clean) {
      setErrorMsg('يرجى إدخال الرقم القومي أو رقم الموبايل.');
      setIsLoading(false);
      return;
    }

    const res = loginWorker(clean);
    if (res.success) {
      setSuccessMsg(res.message);
      setTimeout(() => {
        router.push('/');
      }, 700);
    } else {
      setErrorMsg(res.message);
      setIsLoading(false);
    }
  };

  const handleQuickLogin = (worker) => {
    setIdentifier(worker.national_id);
    const res = loginWorker(worker.national_id);
    if (res.success) {
      setSuccessMsg(res.message);
      setTimeout(() => {
        router.push('/');
      }, 500);
    }
  };

  if (!state) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center font-bold text-slate-500 font-['Cairo',sans-serif]">
        جاري تحميل صفحة الدخول...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-10 px-4 sm:px-6 lg:px-8 font-['Cairo',sans-serif]">
      {/* Brand Header */}
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <Link href="/" className="inline-flex items-center gap-2 mb-3">
          <div className="w-12 h-12 rounded-2xl bg-green-700 text-white flex items-center justify-center font-black text-2xl shadow-xs">
            و
          </div>
          <span className="font-extrabold text-2xl text-slate-900 tracking-tight">وَرْدِيَّة</span>
        </Link>
        <h2 className="text-xl sm:text-2xl font-black text-slate-900">
          تسجيل دخول العامل
        </h2>
        <p className="mt-1 text-xs text-slate-600 font-medium">
          منظومة عمال اليومية والتشغيل بمصانع مدينة العاشر من رمضان
        </p>
      </div>

      {/* Main Card */}
      <div className="mt-6 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-7 px-5 sm:px-8 shadow-xl rounded-3xl border border-slate-200">
          {errorMsg && (
            <div className="mb-4 bg-rose-50 border border-rose-200 text-rose-800 p-3 rounded-2xl text-xs font-bold flex items-center gap-2 animate-in fade-in">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div className="mb-4 bg-green-50 border border-green-200 text-green-800 p-3 rounded-2xl text-xs font-bold flex items-center gap-2 animate-in fade-in">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-extrabold text-slate-800 mb-1.5">
                الرقم القومي (14 رقم) أو رقم الموبايل:
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  placeholder="مثال: 29801011234567 أو 01012345678"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-3.5 py-3 text-slate-900 font-mono font-bold text-sm focus:outline-none focus:border-green-600 focus:bg-white transition"
                />
                <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
              </div>
              <p className="text-[11px] text-slate-500 mt-1">
                * يمكنك الدخول مباشرة ببيانات بطاقتك المسجلة دون الحاجة لكلمة مرور معقدة.
              </p>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 px-4 rounded-2xl bg-green-700 hover:bg-green-800 text-white font-extrabold text-sm shadow-md shadow-green-700/20 transition active:scale-98 disabled:opacity-50 flex items-center justify-center gap-2"
            >
              <UserCheck className="w-4 h-4 stroke-[2.5]" />
              <span>{isLoading ? 'جاري التحقق...' : 'دخول لحسابي'}</span>
            </button>
          </form>

          {/* Quick Demo Accounts Selection */}
          <div className="mt-6 pt-5 border-t border-slate-100">
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-[11px] font-extrabold text-slate-700 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                حسابات تجريبية جاهزة للتجربة السريعة:
              </span>
            </div>
            <div className="space-y-1.5">
              {state.workers.slice(0, 3).map((w) => (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => handleQuickLogin(w)}
                  className="w-full bg-slate-50 hover:bg-green-50 border border-slate-200 hover:border-green-300 rounded-xl px-3 py-2 text-right transition flex items-center justify-between group"
                >
                  <div>
                    <div className="text-xs font-bold text-slate-900 group-hover:text-green-900">
                      {w.full_name}
                    </div>
                    <div className="text-[10px] text-slate-500 font-mono">
                      {w.phone} • قومي: {w.national_id.slice(0, 4)}...{w.national_id.slice(-4)}
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-green-700 bg-green-100 px-2 py-0.5 rounded-lg group-hover:bg-green-600 group-hover:text-white transition">
                    دخول سريع
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Switch to Register */}
          <div className="mt-6 text-center text-xs font-bold text-slate-600">
            ليس لديك حساب بعد؟{' '}
            <Link
              href="/register"
              className="text-green-700 hover:text-green-800 underline underline-offset-4 decoration-2"
            >
              سجل حساب عامل جديد الآن
            </Link>
          </div>
        </div>

        {/* Other Portals Links */}
        <div className="mt-6 flex items-center justify-center gap-4 text-xs font-bold text-slate-500">
          <Link
            href="/factory/login"
            className="hover:text-slate-900 flex items-center gap-1 transition"
          >
            <Building2 className="w-3.5 h-3.5 text-sky-600" />
            <span>بوابة المصانع</span>
          </Link>
          <span>•</span>
          <Link
            href="/admin/login"
            className="hover:text-slate-900 flex items-center gap-1 transition"
          >
            <ShieldAlert className="w-3.5 h-3.5 text-amber-600" />
            <span>إدارة المنصة (Admin)</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
