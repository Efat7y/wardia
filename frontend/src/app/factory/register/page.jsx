'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Building2,
  Shield,
  ArrowRight,
  Lock,
  Mail,
  AlertCircle,
  CheckCircle2,
  FileText,
  MapPin,
  Key,
} from 'lucide-react';
import { createFactory, TENTH_OF_RAMADAN_ZONES } from '@/lib/store';

export default function FactoryRegisterPage() {
  const router = useRouter();

  const [name, setName] = useState('');
  const [taxRecord, setTaxRecord] = useState('');
  const [zone, setZone] = useState(TENTH_OF_RAMADAN_ZONES[0]);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [gateEmail, setGateEmail] = useState('');
  const [gatePassword, setGatePassword] = useState('gate1234');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleRegister = (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    setIsLoading(true);

    if (!name.trim()) {
      setErrorMsg('يرجى إدخال اسم المصنع أو المنشأة.');
      setIsLoading(false);
      return;
    }

    if (!taxRecord.trim()) {
      setErrorMsg('يرجى إدخال رقم السجل الصناعي أو التجاري.');
      setIsLoading(false);
      return;
    }

    if (!email.trim() || !password) {
      setErrorMsg('يرجى إدخال البريد الإلكتروني وكلمة المرور لإدارة المصنع.');
      setIsLoading(false);
      return;
    }

    try {
      const generatedGateEmail = gateEmail.trim() || `gate_${Date.now().toString().slice(-4)}@wardia.eg`;

      const res = createFactory({
        name: name.trim(),
        tax_record: taxRecord.trim(),
        industrial_zone: zone,
        manager_email: email.trim(),
        manager_password: password,
        gate_email: generatedGateEmail,
        gate_password: gatePassword || 'gate1234',
        gate_name: 'البوابة الرئيسية',
        latitude: 30.2982,
        longitude: 31.7456,
      });

      if (res.success) {
        if (typeof window !== 'undefined') {
          localStorage.setItem('wardia_logged_factory_id', res.factory.id);
        }
        setSuccessMsg('تم تسجيل المنشأة الصناعية بنجاح! جاري تحويلك للوحة التحكم...');
        setTimeout(() => {
          router.push('/factory');
        }, 1000);
      } else {
        setErrorMsg(res.message || 'تعذر إنشاء الحساب');
        setIsLoading(false);
      }
    } catch {
      setErrorMsg('حدث خطأ أثناء الاتصال بالخادم، يرجى المحاولة لاحقاً.');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col justify-center py-10 px-4 sm:px-6 lg:px-8 font-['Cairo',sans-serif]">
      {/* Brand Header */}
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <div className="w-16 h-16 rounded-3xl bg-slate-900 text-white flex items-center justify-center font-black text-2xl mx-auto shadow-md mb-3 border-4 border-white">
          <Building2 className="w-8 h-8 text-amber-400" />
        </div>
        <h2 className="text-2xl font-black text-slate-900">
          تسجيل منشأة صناعية جديدة
        </h2>
        <p className="mt-1 text-xs text-slate-600 font-medium">
          انضم لشبكة مصانع العاشر من رمضان لطلب العمالة ونشر الورديات ومتابعة الحضور
        </p>
      </div>

      {/* Main Card */}
      <div className="mt-6 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-7 px-6 shadow-xl rounded-3xl sm:px-9 border border-slate-200">
          {errorMsg && (
            <div className="mb-4 bg-rose-50 border border-rose-200 text-rose-800 p-3.5 rounded-2xl text-xs font-bold flex items-center gap-2 animate-in fade-in">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div className="mb-4 bg-green-50 border border-green-200 text-green-800 p-3.5 rounded-2xl text-xs font-bold flex items-center gap-2 animate-in fade-in">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          <form onSubmit={handleRegister} className="space-y-3.5 text-xs">
            {/* Factory Name */}
            <div>
              <label className="block text-slate-800 font-extrabold mb-1">
                اسم المصنع أو الشركة:
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  placeholder="مثال: الشركة الدولية للصناعات الهندسية"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-slate-900 font-bold focus:outline-none focus:border-green-600 focus:bg-white transition"
                />
                <Building2 className="w-4 h-4 text-slate-400 absolute left-3 top-3 pointer-events-none" />
              </div>
            </div>

            {/* Tax Record */}
            <div>
              <label className="block text-slate-800 font-extrabold mb-1">
                رقم السجل الصناعي أو التجاري:
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  placeholder="مثال: TR-10R-98214"
                  value={taxRecord}
                  onChange={(e) => setTaxRecord(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-slate-900 font-mono font-bold focus:outline-none focus:border-green-600 focus:bg-white transition"
                />
                <FileText className="w-4 h-4 text-slate-400 absolute left-3 top-3 pointer-events-none" />
              </div>
            </div>

            {/* Industrial Zone */}
            <div>
              <label className="block text-slate-800 font-extrabold mb-1">
                المنطقة الصناعية بالعاشر من رمضان:
              </label>
              <select
                value={zone}
                onChange={(e) => setZone(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-slate-900 font-bold focus:outline-none focus:border-green-600 cursor-pointer"
              >
                {TENTH_OF_RAMADAN_ZONES.map((z) => (
                  <option key={z} value={z}>
                    {z}
                  </option>
                ))}
              </select>
            </div>

            {/* Management Credentials */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3 space-y-3">
              <div className="text-[11px] font-extrabold text-slate-800 flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-amber-600" />
                <span>بيانات دخول إدارة المصنع:</span>
              </div>

              <div>
                <label className="block text-[11px] text-slate-600 font-bold mb-1">
                  البريد الإلكتروني للإدارة:
                </label>
                <input
                  type="email"
                  required
                  placeholder="manager@factory-name.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-900 font-mono focus:outline-none focus:border-green-600 text-xs"
                />
              </div>

              <div>
                <label className="block text-[11px] text-slate-600 font-bold mb-1">
                  كلمة مرور الإدارة:
                </label>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-900 font-mono focus:outline-none focus:border-green-600 text-xs"
                />
              </div>
            </div>

            {/* Gate Security Credentials */}
            <div className="bg-blue-50/50 border border-blue-200 rounded-2xl p-3 space-y-2.5">
              <div className="text-[11px] font-extrabold text-blue-900 flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-blue-600" />
                <span>بيانات بوابة الأمن (اختياري):</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input
                  type="text"
                  placeholder="ايميل البوابة (تلقائي)"
                  value={gateEmail}
                  onChange={(e) => setGateEmail(e.target.value)}
                  className="w-full bg-white border border-blue-200 rounded-xl px-3 py-2 text-slate-900 font-mono text-xs focus:outline-none"
                />
                <input
                  type="text"
                  placeholder="باسورد البوابة"
                  value={gatePassword}
                  onChange={(e) => setGatePassword(e.target.value)}
                  className="w-full bg-white border border-blue-200 rounded-xl px-3 py-2 text-slate-900 font-mono text-xs focus:outline-none"
                />
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full mt-2 py-3 px-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-sm shadow-md transition active:scale-98 disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
            >
              <Building2 className="w-4 h-4 text-amber-400" />
              <span>{isLoading ? 'جاري تسجيل المنشأة...' : 'تسجيل المنشأة والبدء الآن'}</span>
            </button>
          </form>

          {/* Switch to Login */}
          <div className="mt-5 text-center text-xs font-bold text-slate-600 pt-4 border-t border-slate-100">
            لديك حساب مسجل بالفعل؟{' '}
            <Link
              href="/factory/login"
              className="text-sky-700 hover:text-sky-800 underline underline-offset-4 decoration-2"
            >
              تسجيل الدخول هنا
            </Link>
          </div>
        </div>

        {/* Home Link */}
        <div className="mt-5 text-center">
          <Link
            href="/"
            className="text-xs font-bold text-slate-500 hover:text-slate-800 inline-flex items-center gap-1.5 transition"
          >
            <span>العودة للصفحة الرئيسية لتطبيق وردية</span>
            <ArrowRight className="w-3.5 h-3.5 rotate-180" />
          </Link>
        </div>
      </div>
    </div>
  );
}
