'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ShieldAlert,
  ShieldCheck,
  Lock,
  User,
  AlertCircle,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Layers,
} from 'lucide-react';
import { loginAdmin } from '@/lib/store';

export default function AdminLoginPage() {
  const router = useRouter();

  const [username, setUsername] = useState('admin@wardia.eg');
  const [password, setPassword] = useState('admin1234');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    setIsLoading(true);

    const res = loginAdmin(username, password);
    if (res.success) {
      setSuccessMsg(res.message);
      setTimeout(() => {
        router.push('/admin');
      }, 600);
    } else {
      setErrorMsg(res.message);
      setIsLoading(false);
    }
  };

  const handleQuickAdmin = () => {
    setUsername('admin@wardia.eg');
    setPassword('admin1234');
    const res = loginAdmin('admin@wardia.eg', 'admin1234');
    if (res.success) {
      setSuccessMsg('تم تسجيل الدخول بصلاحيات Super Admin');
      setTimeout(() => {
        router.push('/admin');
      }, 500);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col justify-center py-10 px-4 sm:px-6 lg:px-8 font-['Cairo',sans-serif]">
      {/* Brand Header */}
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <div className="w-16 h-16 rounded-3xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center font-black text-2xl mx-auto shadow-md mb-3">
          <ShieldAlert className="w-8 h-8" />
        </div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-amber-400 text-[11px] font-bold mb-2">
          <span>منظومة التحكم المركزية</span>
          <span>•</span>
          <span>Super Admin</span>
        </div>
        <h2 className="text-2xl font-black tracking-tight">
          إدارة منصة وردية المركزية
        </h2>
        <p className="mt-1 text-xs text-slate-400 font-medium">
          لوحة عمليات مدينة العاشر من رمضان • إدارة المصانع والورديات والماليات
        </p>
      </div>

      {/* Main Card */}
      <div className="mt-6 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-slate-800/80 backdrop-blur-md py-7 px-6 shadow-2xl rounded-3xl border border-slate-700 sm:px-8">
          {errorMsg && (
            <div className="mb-4 bg-rose-500/10 border border-rose-500/20 text-rose-400 p-3.5 rounded-2xl text-xs font-bold flex items-center gap-2 animate-in fade-in">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div className="mb-4 bg-green-500/10 border border-green-500/20 text-green-400 p-3.5 rounded-2xl text-xs font-bold flex items-center gap-2 animate-in fade-in">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4 text-xs">
            <div>
              <label className="block text-slate-300 font-bold mb-1.5">
                اسم المستخدم أو البريد الإداري:
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-2xl px-3.5 py-3 text-slate-100 font-mono text-xs focus:outline-none focus:border-amber-500 transition"
                />
                <User className="w-4 h-4 text-slate-500 absolute left-3 top-3.5" />
              </div>
            </div>

            <div>
              <label className="block text-slate-300 font-bold mb-1.5">
                كلمة المرور المشفرة:
              </label>
              <div className="relative">
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-2xl px-3.5 py-3 text-slate-100 font-mono text-xs focus:outline-none focus:border-amber-500 transition"
                />
                <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-3.5" />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 px-4 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-sm shadow-md transition active:scale-98 disabled:opacity-50 flex items-center justify-center gap-2 mt-2 cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4 stroke-[2.5]" />
              <span>{isLoading ? 'جاري المصادقة...' : 'دخول لوحة التحكم'}</span>
            </button>
          </form>

          {/* Quick Demo Admin Button */}
          <div className="mt-5 pt-4 border-t border-slate-700/60">
            <button
              type="button"
              onClick={handleQuickAdmin}
              className="w-full py-2.5 px-3 rounded-xl bg-slate-900 hover:bg-slate-700/60 text-slate-300 hover:text-white border border-slate-700 font-bold text-xs flex items-center justify-center gap-2 transition"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>دخول سريع بنقرة واحدة (حساب الأدمن الافتراضي)</span>
            </button>
          </div>
        </div>

        {/* Back to main */}
        <div className="mt-6 text-center">
          <Link
            href="/"
            className="text-xs font-bold text-slate-400 hover:text-slate-200 inline-flex items-center gap-1.5 transition"
          >
            <span>العودة لتطبيق العمال</span>
            <ArrowRight className="w-3.5 h-3.5 rotate-180" />
          </Link>
        </div>
      </div>
    </div>
  );
}
