'use client';

export const dynamic = 'force-dynamic';

import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Wallet, Plus, ArrowUpRight, ArrowDownLeft, Filter } from 'lucide-react';

const transactions = [
  { id: 1, type: 'income', desc: 'هوية بصرية — TechStart', amount: 4500, date: '22 مايو 2025', cat: 'تصميم', client: 'TechStart SA' },
  { id: 2, type: 'income', desc: 'مونتاج فيديو إعلاني', amount: 3200, date: '18 مايو 2025', cat: 'مونتاج', client: 'E-commerce Store' },
  { id: 3, type: 'expense', desc: 'اشتراك Adobe Creative Cloud', amount: 620, date: '15 مايو 2025', cat: 'برامج', client: '—' },
  { id: 4, type: 'income', desc: 'حملة سوشال ميديا', amount: 1800, date: '10 مايو 2025', cat: 'محتوى', client: 'مطعم الأصالة' },
  { id: 5, type: 'expense', desc: 'معدات تصوير', amount: 1200, date: '8 مايو 2025', cat: 'معدات', client: '—' },
  { id: 6, type: 'income', desc: 'تصميم شعار + هوية', amount: 2800, date: '3 مايو 2025', cat: 'تصميم', client: 'Fashion Brand' },
  { id: 7, type: 'expense', desc: 'استضافة المواقع', amount: 180, date: '1 مايو 2025', cat: 'استضافة', client: '—' },
];

const monthlyData = [
  { month: 'ديسمبر', income: 9200, expense: 1800 },
  { month: 'يناير', income: 11500, expense: 2100 },
  { month: 'فبراير', income: 8700, expense: 1950 },
  { month: 'مارس', income: 14200, expense: 2400 },
  { month: 'أبريل', income: 12100, expense: 2000 },
  { month: 'مايو', income: 12300, expense: 2000 },
];

const totalIncome = transactions.filter((t) => t.type === 'income').reduce((a, t) => a + t.amount, 0);
const totalExpense = transactions.filter((t) => t.type === 'expense').reduce((a, t) => a + t.amount, 0);

export default function FinancePage() {
  const maxVal = Math.max(...monthlyData.map((d) => d.income));

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-semibold mb-0.5" style={{ fontFamily: 'var(--font-display)', color: '#f5f5f5' }}>
            المالية
          </h1>
          <p className="text-xs" style={{ color: '#555' }}>نظرة عامة على الإيرادات والمصاريف</p>
        </div>
        <button
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs"
          style={{ background: 'rgba(244,63,94,0.1)', border: '1px solid rgba(244,63,94,0.2)', color: '#fb7185' }}
        >
          <Plus size={13} />
          إضافة معاملة
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        {[
          { label: 'إجمالي الإيرادات', value: `${totalIncome.toLocaleString()} ر.س`, icon: TrendingUp, color: '#10b981', change: '+18%' },
          { label: 'إجمالي المصاريف', value: `${totalExpense.toLocaleString()} ر.س`, icon: TrendingDown, color: '#f43f5e', change: '-5%' },
          { label: 'صافي الربح', value: `${(totalIncome - totalExpense).toLocaleString()} ر.س`, icon: Wallet, color: '#8b5cf6', change: '+22%' },
        ].map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="dashboard-card p-5 rounded-xl"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${s.color}15` }}>
                <s.icon size={18} style={{ color: s.color }} />
              </div>
              <span
                className="text-xs px-2 py-1 rounded-full"
                style={{ background: `${s.color}15`, color: s.color }}
              >
                {s.change}
              </span>
            </div>
            <p className="text-2xl font-bold mb-1" style={{ fontFamily: 'var(--font-display)', color: '#f5f5f5' }}>
              {s.value}
            </p>
            <p className="text-xs" style={{ color: '#555' }}>{s.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Chart + Transactions */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-5">
        {/* Chart */}
        <div className="xl:col-span-3 dashboard-card rounded-2xl p-5">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-sm font-semibold" style={{ color: '#f5f5f5' }}>الأداء الشهري</h2>
            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1.5" style={{ color: '#10b981' }}>
                <span className="w-2 h-2 rounded-full" style={{ background: '#10b981' }} />
                إيرادات
              </span>
              <span className="flex items-center gap-1.5" style={{ color: '#f43f5e' }}>
                <span className="w-2 h-2 rounded-full" style={{ background: '#f43f5e' }} />
                مصاريف
              </span>
            </div>
          </div>

          <div className="flex items-end gap-3 h-40">
            {monthlyData.map((d, i) => (
              <div key={i} className="flex-1 flex flex-col gap-1">
                <div className="flex gap-0.5 items-end">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${(d.income / maxVal) * 100}%` }}
                    transition={{ delay: 0.3 + i * 0.05, duration: 0.6, ease: 'easeOut' }}
                    className="flex-1 rounded-t-sm min-h-1"
                    style={{ background: i === 5 ? '#10b981' : 'rgba(16,185,129,0.25)', minHeight: '4px' }}
                  />
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${(d.expense / maxVal) * 100}%` }}
                    transition={{ delay: 0.35 + i * 0.05, duration: 0.6, ease: 'easeOut' }}
                    className="flex-1 rounded-t-sm min-h-1"
                    style={{ background: i === 5 ? '#f43f5e' : 'rgba(244,63,94,0.2)', minHeight: '4px' }}
                  />
                </div>
                <span className="text-center" style={{ fontSize: '9px', color: '#444' }}>{d.month.slice(0, 3)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent transactions */}
        <div className="xl:col-span-2 dashboard-card rounded-2xl p-5">
          <h2 className="text-sm font-semibold mb-4" style={{ color: '#f5f5f5' }}>آخر المعاملات</h2>
          <div className="flex flex-col gap-2">
            {transactions.slice(0, 6).map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-3"
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                  style={{
                    background: t.type === 'income' ? 'rgba(16,185,129,0.1)' : 'rgba(244,63,94,0.1)',
                  }}
                >
                  {t.type === 'income'
                    ? <ArrowDownLeft size={14} style={{ color: '#10b981' }} />
                    : <ArrowUpRight size={14} style={{ color: '#f43f5e' }} />
                  }
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium truncate" style={{ color: '#ddd' }}>{t.desc}</p>
                  <p className="text-xs" style={{ color: '#444' }}>{t.date}</p>
                </div>
                <span
                  className="text-sm font-semibold shrink-0"
                  style={{ color: t.type === 'income' ? '#10b981' : '#f43f5e' }}
                >
                  {t.type === 'income' ? '+' : '-'}{t.amount.toLocaleString()}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
