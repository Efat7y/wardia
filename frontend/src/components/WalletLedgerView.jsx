'use client';

import React, { useState } from 'react';
import {
  Wallet,
  ArrowDownLeft,
  ArrowUpRight,
  CheckCircle2,
  AlertCircle,
  Smartphone,
  ShieldCheck,
  Building,
  Info,
} from 'lucide-react';
import { executeWorkerPayout, getWalletProvider } from '@/lib/store';

export function WalletLedgerView({ worker, ledger = [], onRefresh }) {
  const [payoutAmount, setPayoutAmount] = useState('350');
  const [payoutMessage, setPayoutMessage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const workerLedger = ledger.filter((item) => item.worker_id === worker?.id);
  const providerName = getWalletProvider(worker?.phone);

  const getBadgeStyle = (phone) => {
    if (!phone) return { bg: 'bg-emerald-600', label: 'كاش' };
    if (phone.startsWith('010')) return { bg: 'bg-red-600', label: 'فودافون' };
    if (phone.startsWith('011')) return { bg: 'bg-emerald-600', label: 'اتصالات' };
    if (phone.startsWith('012')) return { bg: 'bg-amber-600', label: 'أورنج' };
    if (phone.startsWith('015')) return { bg: 'bg-purple-600', label: 'WE وي' };
    return { bg: 'bg-slate-700', label: 'كاش' };
  };

  const badge = getBadgeStyle(worker?.phone);

  // Request Payout
  const handleRequestPayout = (e) => {
    e.preventDefault();
    setPayoutMessage(null);
    setIsLoading(true);

    const amountNum = parseFloat(payoutAmount);
    if (isNaN(amountNum) || amountNum <= 0) {
      setPayoutMessage('يرجى إدخال مبلغ صحيح للصرف.');
      setIsLoading(false);
      return;
    }

    if (amountNum > (worker?.wallet_balance || 0)) {
      setPayoutMessage('رصيد محفظتك غير كافٍ لإتمام عملية الصرف المطلوبة.');
      setIsLoading(false);
      return;
    }

    const destination = worker?.phone || 'المحفظة الإلكترونية';
    const res = executeWorkerPayout(worker?.id, payoutAmount, 'WALLET', destination);
    setPayoutMessage(res.message);
    setIsLoading(false);

    if (res.success && onRefresh) {
      onRefresh();
    }
  };

  return (
    <div className="space-y-4 pb-20 max-w-md mx-auto font-['Cairo',sans-serif]">
      {/* Wallet Balance Card */}
      <div className="bg-gradient-to-br from-green-700 to-green-900 text-white p-5 rounded-3xl shadow-md">
        <div className="flex items-center justify-between mb-3 text-green-100">
          <div className="flex items-center gap-2">
            <Wallet className="w-5 h-5" />
            <span className="text-xs font-bold">محفظة يوميات وردية</span>
          </div>
          <span className="text-xs bg-white/20 px-2.5 py-0.5 rounded-full font-bold">جاهز للصرف الفوري</span>
        </div>

        <div className="mb-4">
          <div className="text-3xl font-black font-mono tracking-tight">
            {worker?.wallet_balance?.toLocaleString('ar-EG', { minimumFractionDigits: 2 })}
            <span className="text-lg font-bold mr-1">جنيه</span>
          </div>
          <p className="text-xs text-green-100 mt-1">يُضاف أجر الوردية تلقائياً فور تسجيل الحضور ببوابة المصنع</p>
        </div>

        {/* Mobile Wallet Details Box */}
        <div className="bg-white/10 backdrop-blur-xs p-3.5 rounded-2xl space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className={`w-9 h-9 rounded-xl ${badge.bg} text-white flex items-center justify-center font-bold text-xs shadow-xs`}>
                {badge.label}
              </div>
              <div>
                <div className="text-xs font-extrabold text-white">
                  محفظة {providerName} المعتمدة
                </div>
                <div className="text-[11px] text-green-200 font-mono font-bold">{worker?.phone}</div>
              </div>
            </div>
            <span className="text-[10px] bg-emerald-500/30 text-emerald-200 border border-emerald-400/30 px-2.5 py-0.5 rounded-full font-bold">
              مفعلة بالرقم القومي ✓
            </span>
          </div>

          {/* Amount and Payout Form */}
          <form onSubmit={handleRequestPayout} className="space-y-2 pt-1">
            <label className="block text-[11px] text-green-100 font-bold">
              تحديد المبلغ المراد تحويله للمحفظة:
            </label>
            <div className="flex gap-2">
              <input
                type="number"
                min="10"
                max={worker?.wallet_balance || 0}
                value={payoutAmount}
                onChange={(e) => setPayoutAmount(e.target.value)}
                placeholder="المبلغ"
                className="bg-white text-slate-900 font-bold font-mono text-sm rounded-xl px-3 py-2 w-28 focus:outline-none"
              />
              <button
                type="submit"
                disabled={isLoading || (worker?.wallet_balance || 0) <= 0}
                className="flex-1 bg-white hover:bg-slate-100 disabled:opacity-50 text-green-900 font-black text-xs py-2 px-3 rounded-xl transition shadow-xs active:scale-95 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Smartphone className="w-3.5 h-3.5 text-emerald-700" />
                <span>{isLoading ? 'جاري التحويل...' : 'تحويل فوري للمحفظة كاش'}</span>
              </button>
            </div>
          </form>

          {payoutMessage && (
            <div
              className={`text-xs p-2.5 rounded-xl flex items-center gap-1.5 ${
                payoutMessage.includes('بنجاح') || payoutMessage.includes('فورياً')
                  ? 'bg-emerald-500/40 text-white border border-emerald-400/50'
                  : 'bg-rose-500/40 text-white border border-rose-400/50'
              }`}
            >
              {payoutMessage.includes('بنجاح') || payoutMessage.includes('فورياً') ? (
                <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-200" />
              ) : (
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-200" />
              )}
              <span className="leading-snug">{payoutMessage}</span>
            </div>
          )}
        </div>
      </div>

      {/* Security Guarantee Note */}
      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3 text-xs text-slate-600 flex items-start gap-2">
        <ShieldCheck className="w-4 h-4 text-green-700 shrink-0 mt-0.5" />
        <span className="leading-relaxed">
          <strong>ضمان التحويل الفوري:</strong> يتم إرسال أرباحك مباشرة إلى محفظتك الإلكترونية المسجلة بنفس بطاقتك الشخصية (فودافون كاش، اتصالات كاش، أورنج كاش، وي باي) بدون أي خصومات أو رسوم تحويل إضافية.
        </span>
      </div>

      {/* Transaction History */}
      <div className="space-y-2">
        <h4 className="font-extrabold text-slate-900 text-sm px-1">سجل المعاملات والأرباح</h4>
        <div className="space-y-2">
          {workerLedger.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-6 text-center text-xs text-slate-400 font-bold">
              لا توجد معاملات مسجلة حتى الآن
            </div>
          ) : (
            workerLedger.map((entry) => {
              const isCredit = entry.amount > 0;

              return (
                <div
                  key={entry.id}
                  className="bg-white border border-slate-200 rounded-2xl p-3 flex items-center justify-between shadow-xs"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm ${
                        isCredit
                          ? 'bg-green-100 text-green-700'
                          : 'bg-emerald-100 text-emerald-700'
                      }`}
                    >
                      {isCredit ? (
                        <ArrowDownLeft className="w-4 h-4" />
                      ) : (
                        <Smartphone className="w-4 h-4" />
                      )}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                        <span>{isCredit ? 'يومية وردية عمل' : 'تحويل كاش للمحفظة'}</span>
                        {!isCredit && (
                          <span className="text-[10px] px-1.5 py-0.2 rounded bg-emerald-50 text-emerald-700 font-medium">
                            كاش إلكتروني
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-slate-500 truncate max-w-[210px]">
                        {entry.notes || 'تسجيل نظام وردية'}
                      </div>
                    </div>
                  </div>

                  <div className="text-left font-mono">
                    <span
                      className={`text-sm font-black ${
                        isCredit ? 'text-green-700' : 'text-slate-700'
                      }`}
                    >
                      {isCredit ? '+' : ''}
                      {entry.amount} ج.م
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
