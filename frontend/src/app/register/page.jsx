'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ShieldCheck,
  UserPlus,
  Phone,
  CreditCard,
  Camera,
  Image as ImageIcon,
  AlertCircle,
  CheckCircle2,
  ArrowRight,
  Info,
  Check,
} from 'lucide-react';
import { registerWorker } from '@/lib/store';

export default function WorkerRegisterPage() {
  const router = useRouter();

  const [fullName, setFullName] = useState('');
  const [nationalId, setNationalId] = useState('');
  const [phone, setPhone] = useState('');
  const [meezaNumber, setMeezaNumber] = useState('');
  const [meezaBank, setMeezaBank] = useState('كارت ميزة - البريد المصري');
  const [idFront, setIdFront] = useState(null);
  const [idBack, setIdBack] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handlePhotoUpload = (e, side) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (side === 'front') setIdFront(reader.result);
      if (side === 'back') setIdBack(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleRegister = (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    setIsLoading(true);

    const cleanId = nationalId.trim();
    if (cleanId.length !== 14 || !/^\d{14}$/.test(cleanId)) {
      setErrorMsg('الرقم القومي يجب أن يتكون من 14 رقماً بالضبط كما هو مدون ببطاقتك الشخصية.');
      setIsLoading(false);
      return;
    }

    const cleanPhone = phone.trim();
    if (cleanPhone.length !== 11 || !/^01[0125]\d{8}$/.test(cleanPhone)) {
      setErrorMsg('رقم الموبايل يجب أن يتكون من 11 رقماً ويبدأ بـ (010, 011, 012, 015) لاستلام المحفظة والكاش.');
      setIsLoading(false);
      return;
    }

    if (!fullName.trim()) {
      setErrorMsg('يرجى كتابة الاسم كاملاً كما هو مدون في بطاقة الرقم القومي.');
      setIsLoading(false);
      return;
    }

    const res = registerWorker({
      fullName,
      nationalId: cleanId,
      phone: cleanPhone,
      idCardFront: idFront,
      idCardBack: idBack,
      meezaCardNumber: meezaNumber,
      meezaBankName: meezaBank,
    });

    if (res.success) {
      setSuccessMsg(res.message);
      setTimeout(() => {
        router.push('/');
      }, 1000);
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
          إنشاء حساب عامل جديد
        </h2>
        <p className="mt-1 text-xs text-slate-600 font-medium">
          سجل بياناتك للتوثيق الأمني بمصانع العاشر من رمضان واستلام يوميتك فورياً
        </p>
      </div>

      {/* Main Card */}
      <div className="mt-6 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-7 px-5 sm:px-8 shadow-xl rounded-3xl border border-slate-200">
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

          {/* Security Alert Badge */}
          <div className="mb-4 bg-amber-50 border border-amber-200 text-amber-900 p-3 rounded-2xl text-xs leading-relaxed flex items-start gap-2">
            <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <span>
              <strong>تنبيه أمن بوابات العاشر:</strong> يجب إدخال اسمك الحقيقي ورقمك القومي بدقة حيث يتم مطابقتهم بالبطاقة الشخصية عند بوابات المصانع قبل الدخول.
            </span>
          </div>

          <form onSubmit={handleRegister} className="space-y-3.5 text-xs">
            {/* Full Name */}
            <div>
              <label className="block text-slate-800 font-extrabold mb-1">
                الاسم بالكامل (رباعي كما بالبطاقة):
              </label>
              <input
                type="text"
                required
                placeholder="مثال: إسلام فتحي حسن عبد الله"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-slate-900 font-bold focus:outline-none focus:border-green-600 focus:bg-white transition"
              />
            </div>

            {/* National ID & Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-800 font-extrabold mb-1">
                  الرقم القومي (14 رقم):
                </label>
                <input
                  type="text"
                  required
                  maxLength={14}
                  placeholder="29801011234567"
                  value={nationalId}
                  onChange={(e) => setNationalId(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-slate-900 font-mono font-bold focus:outline-none focus:border-green-600 focus:bg-white transition"
                />
              </div>

              <div>
                <label className="block text-slate-800 font-extrabold mb-1">
                  رقم الموبايل (11 رقم):
                </label>
                <input
                  type="tel"
                  required
                  maxLength={11}
                  placeholder="01012345678"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-slate-900 font-mono font-bold focus:outline-none focus:border-green-600 focus:bg-white transition"
                />
              </div>
            </div>

            {/* Meeza Card Linking (Optional) */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3 space-y-2.5">
              <div className="flex items-center gap-1.5 text-slate-800 font-extrabold">
                <CreditCard className="w-4 h-4 text-green-700" />
                <span>ربط كارت ميزة لتحويل الأجر الفوري (اختياري):</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input
                  type="text"
                  maxLength={16}
                  placeholder="رقم كارت ميزة (16 رقم)"
                  value={meezaNumber}
                  onChange={(e) => setMeezaNumber(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-900 font-mono font-bold focus:outline-none focus:border-green-600 text-xs"
                />
                <select
                  value={meezaBank}
                  onChange={(e) => setMeezaBank(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl px-2.5 py-2 text-slate-800 font-bold focus:outline-none text-xs cursor-pointer"
                >
                  <option value="كارت ميزة - البريد المصري">كارت ميزة - البريد المصري</option>
                  <option value="كارت ميزة - البنك الأهلي">كارت ميزة - البنك الأهلي المصري</option>
                  <option value="كارت ميزة - بنك مصر">كارت ميزة - بنك مصر</option>
                  <option value="كارت ميزة - بنك الإسكندرية">كارت ميزة - بنك الإسكندرية</option>
                  <option value="كارت ميزة - البنك الزراعي">كارت ميزة - البنك الزراعي</option>
                </select>
              </div>
            </div>

            {/* ID Photos (Optional during registration) */}
            <div>
              <label className="block text-slate-800 font-extrabold mb-1">
                صورة بطاقة الرقم القومي (لتسريع التحقق عند البوابة):
              </label>
              <div className="grid grid-cols-2 gap-2">
                {/* Front */}
                <label className="relative border-2 border-dashed border-slate-200 hover:border-green-500 rounded-xl p-2.5 text-center cursor-pointer transition flex flex-col items-center justify-center min-h-[75px] bg-slate-50/50">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handlePhotoUpload(e, 'front')}
                    className="sr-only"
                  />
                  {idFront ? (
                    <div className="text-[10px] font-bold text-green-700 flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" />
                      <span>تم إرفاق الوجه الأمامي</span>
                    </div>
                  ) : (
                    <>
                      <Camera className="w-4 h-4 text-slate-400 mb-1" />
                      <span className="text-[10px] text-slate-600 font-bold">الوجه الأمامي للبطاقة</span>
                    </>
                  )}
                </label>

                {/* Back */}
                <label className="relative border-2 border-dashed border-slate-200 hover:border-green-500 rounded-xl p-2.5 text-center cursor-pointer transition flex flex-col items-center justify-center min-h-[75px] bg-slate-50/50">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handlePhotoUpload(e, 'back')}
                    className="sr-only"
                  />
                  {idBack ? (
                    <div className="text-[10px] font-bold text-green-700 flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" />
                      <span>تم إرفاق الوجه الخلفي</span>
                    </div>
                  ) : (
                    <>
                      <Camera className="w-4 h-4 text-slate-400 mb-1" />
                      <span className="text-[10px] text-slate-600 font-bold">الوجه الخلفي للبطاقة</span>
                    </>
                  )}
                </label>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full mt-2 py-3 px-4 rounded-2xl bg-green-700 hover:bg-green-800 text-white font-extrabold text-sm shadow-md shadow-green-700/20 transition active:scale-98 disabled:opacity-50 flex items-center justify-center gap-2"
            >
              <UserPlus className="w-4 h-4 stroke-[2.5]" />
              <span>{isLoading ? 'جاري إنشاء الحساب...' : 'إنشاء حساب وتوثيق العامل الآن'}</span>
            </button>
          </form>

          {/* Switch to Login */}
          <div className="mt-5 text-center text-xs font-bold text-slate-600 pt-4 border-t border-slate-100">
            لديك حساب مسجل بالفعل؟{' '}
            <Link
              href="/login"
              className="text-green-700 hover:text-green-800 underline underline-offset-4 decoration-2"
            >
              تسجيل الدخول هنا
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
