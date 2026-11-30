'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  UserCircle,
  Shield,
  Building2,
  LogOut,
  ChevronDown,
  UserCheck,
  CreditCard,
  UserPlus,
  ShieldAlert,
} from 'lucide-react';
import { logoutWorker } from '@/lib/store';

export function AppHeader({ worker, onLogout }) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleLogout = () => {
    logoutWorker();
    setIsDropdownOpen(false);
    if (onLogout) onLogout();
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 px-4 py-2.5 sm:py-3 shadow-xs font-['Cairo',sans-serif]">
      <div className="max-w-xl mx-auto flex items-center justify-between gap-2.5">
        {/* Logo & City */}
        <Link href="/" className="flex items-center gap-2 sm:gap-2.5">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl bg-green-700 flex items-center justify-center text-white font-black text-lg sm:text-xl shadow-xs">
            و
          </div>
          <div>
            <h1 className="font-extrabold text-lg sm:text-xl tracking-tight text-slate-900 leading-none">
              وَرْدِيَّة
            </h1>
            <p className="text-[10px] sm:text-[11px] text-green-700 font-bold mt-0.5">
              عمال العاشر من رمضان
            </p>
          </div>
        </Link>

        {/* Worker Info / Auth Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2 relative">
          {worker ? (
            <div>
              <button
                type="button"
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center gap-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 px-2.5 py-1.5 rounded-xl transition cursor-pointer"
              >
                <div className="text-right">
                  <div className="text-[10px] text-slate-500 font-medium">حساب العامل</div>
                  <div className="text-xs font-extrabold text-slate-900 leading-tight">
                    {worker.full_name?.split(' ')[0] || 'عامل'}
                  </div>
                </div>
                <div className="w-7 h-7 rounded-full bg-green-100 text-green-800 font-bold text-xs flex items-center justify-center">
                  {worker.full_name ? worker.full_name[0] : 'و'}
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {/* Profile Dropdown */}
              {isDropdownOpen && (
                <div className="absolute left-0 mt-2 w-64 bg-white border border-slate-200 rounded-2xl shadow-xl p-3 z-50 text-xs animate-in fade-in">
                  <div className="pb-2.5 border-b border-slate-100">
                    <div className="font-extrabold text-slate-900 text-sm">{worker.full_name}</div>
                    <div className="text-[11px] text-slate-500 font-mono mt-0.5">
                      قومي: {worker.national_id}
                    </div>
                    <div className="text-[11px] text-slate-500 font-mono">
                      موبايل: {worker.phone}
                    </div>
                  </div>

                  <div className="py-2 space-y-1.5 text-[11px] text-slate-600">
                    <div className="flex items-center justify-between">
                      <span>كارت ميزة:</span>
                      <span className="font-bold text-slate-900">
                        {worker.meeza_card_number ? 'مربوط ومفعل' : 'غير مربوط'}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>نقاط الانضباط:</span>
                      <span className="font-mono font-bold text-green-700">
                        {worker.attendance_score}%
                      </span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="w-full py-2 px-3 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold flex items-center justify-center gap-1.5 transition text-xs cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>تسجيل الخروج من الحساب</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-1.5">
              <Link
                href="/login"
                className="text-xs font-bold text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-2.5 sm:px-3 py-1.5 rounded-xl transition"
              >
                دخول
              </Link>
              <Link
                href="/register"
                className="text-xs font-bold text-white bg-green-700 hover:bg-green-800 px-2.5 sm:px-3 py-1.5 rounded-xl transition shadow-xs flex items-center gap-1"
              >
                <UserPlus className="w-3.5 h-3.5" />
                <span>إنشاء حساب</span>
              </Link>
              <Link
                href="/factory/login"
                title="بوابة المصانع"
                className="text-slate-500 hover:text-slate-800 p-1.5 rounded-xl hover:bg-slate-100 transition hidden sm:inline-flex"
              >
                <Building2 className="w-4 h-4" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
