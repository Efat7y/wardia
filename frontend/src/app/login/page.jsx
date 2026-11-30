'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  UserCheck,
  Phone,
  AlertCircle,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { loginWorker } from '@/lib/store';

export default function WorkerLoginPage() {
  const router = useRouter();
  const [identifier, setIdentifier] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    setIsLoading(true);

    const clean = identifier.trim().replace(/\s+/g, '');
    if (!clean) {
      setErrorMsg('يرجى إدخال الرقم القومي أو رقم المحفظة الإلكترونية.');
      setIsLoading(false);
      return;
    }

    const res = loginWorker(clean);
    if (res.success) {
      setSuccessMsg(res.message);
      setTimeout(() => {
        router.push('/');
      }, 600);
    } else {
      setErrorMsg(res.message);
      setIsLoading(false);
    }
  };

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
          بوابة عمال اليومية والتشغيل بمصانع مدينة العاشر من رمضان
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
                الرقم القومي (14 رقم) أو رقم المحفظة الإلكترونية (كاش):
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  placeholder="29801011234567 أو 01xxxxxxxxx"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-3.5 py-3 text-slate-900 font-mono font-bold text-sm focus:outline-none focus:border-green-600 focus:bg-white transition"
                />
                <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
              </div>
              <p className="text-[11px] text-slate-500 mt-1">
                * الدخول الفوري ببيانات بطاقتك أو رقم محفظتك الإلكترونية المسجل دون الحاجة لكلمة مرور.
              </p>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 px-4 rounded-2xl bg-green-700 hover:bg-green-800 text-white font-extrabold text-sm shadow-md shadow-green-700/20 transition active:scale-98 disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
            >
              <UserCheck className="w-4 h-4 stroke-[2.5]" />
              <span>{isLoading ? 'جاري التحقق...' : 'دخول لحسابي'}</span>
            </button>
          </form>

          {/* Switch to Register */}
          <div className="mt-6 pt-5 border-t border-slate-100 text-center text-xs font-bold text-slate-600">
            ليس لديك حساب بعد؟{' '}
            <Link
              href="/register"
              className="text-green-700 hover:text-green-800 underline underline-offset-4 decoration-2"
            >
              إنشاء حساب عامل جديد الآن
            </Link>
          </div>
        </div>

        {/* Back to Home */}
        <div className="mt-5 text-center">
          <Link
            href="/"
            className="text-xs font-bold text-slate-500 hover:text-slate-800 inline-flex items-center gap-1 transition"
          >
            <ArrowRight className="w-3.5 h-3.5 rotate-180" />
            <span>العودة للرئيسية والورديات المتاحة</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
