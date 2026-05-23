'use client';

export const dynamic = 'force-dynamic';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, MoreHorizontal, Mail, Phone, Building, TrendingUp, Star } from 'lucide-react';

const customers = [
  { id: 1, name: 'أحمد محمد الغامدي', email: 'ahmed@example.com', phone: '+966 55 123 4567', company: 'TechStart SA', status: 'active', projects: 3, spent: 8500, avatar: 'أ' },
  { id: 2, name: 'سارة خالد', email: 'sara@fashion.com', phone: '+966 50 987 6543', company: 'Fashion Brand', status: 'active', projects: 5, spent: 12000, avatar: 'س' },
  { id: 3, name: 'محمد العتيبي', email: 'm@restaurant.sa', phone: '+966 56 555 1234', company: 'مطعم الأصالة', status: 'active', projects: 2, spent: 3200, avatar: 'م' },
  { id: 4, name: 'نورة السعد', email: 'noura@brand.com', phone: '+966 54 333 8888', company: 'Local Brand', status: 'inactive', projects: 1, spent: 1500, avatar: 'ن' },
  { id: 5, name: 'فيصل الدوسري', email: 'faisal@startup.io', phone: '+966 59 777 2222', company: 'Startup XYZ', status: 'lead', projects: 0, spent: 0, avatar: 'ف' },
];

const statusConfig = {
  active: { label: 'نشط', color: '#34d399', bg: 'rgba(52,211,153,0.1)' },
  inactive: { label: 'غير نشط', color: '#888', bg: 'rgba(255,255,255,0.05)' },
  lead: { label: 'عميل محتمل', color: '#fbbf24', bg: 'rgba(251,191,36,0.1)' },
};

export default function CustomersPage() {
  const [search, setSearch] = useState('');

  const filtered = customers.filter(
    (c) =>
      c.name.includes(search) ||
      c.company.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-semibold mb-0.5" style={{ fontFamily: 'var(--font-display)', color: '#f5f5f5' }}>
            العملاء
          </h1>
          <p className="text-xs" style={{ color: '#555' }}>{customers.length} عميل مسجل</p>
        </div>
        <button
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs"
          style={{ background: 'rgba(244,63,94,0.1)', border: '1px solid rgba(244,63,94,0.2)', color: '#fb7185' }}
        >
          <Plus size={13} />
          عميل جديد
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        {[
          { label: 'إجمالي العملاء', value: '28', icon: Star, color: '#8b5cf6' },
          { label: 'العملاء النشطون', value: '20', icon: TrendingUp, color: '#10b981' },
          { label: 'العملاء المحتملون', value: '5', icon: Plus, color: '#fbbf24' },
          { label: 'إجمالي الإيرادات', value: '25,200 ر.س', icon: TrendingUp, color: '#f43f5e' },
        ].map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="dashboard-card p-4 rounded-xl"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `${s.color}15` }}>
                <s.icon size={14} style={{ color: s.color }} />
              </div>
              <div>
                <p className="text-xs" style={{ color: '#555' }}>{s.label}</p>
                <p className="text-sm font-semibold" style={{ color: '#f5f5f5' }}>{s.value}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Search */}
      <div className="mb-4">
        <div
          className="flex items-center gap-3 px-4 py-2.5 rounded-xl max-w-sm"
          style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}
        >
          <Search size={14} style={{ color: '#555' }} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="بحث بالاسم أو الشركة..."
            className="flex-1 bg-transparent outline-none text-xs"
            style={{ color: '#f5f5f5' }}
          />
        </div>
      </div>

      {/* Table */}
      <div className="dashboard-card rounded-2xl overflow-hidden">
        {/* Table header */}
        <div
          className="grid grid-cols-12 gap-4 px-5 py-3 text-xs"
          style={{ color: '#444', borderBottom: '1px solid rgba(255,255,255,0.05)' }}
        >
          <div className="col-span-4">العميل</div>
          <div className="col-span-2 hidden md:block">الشركة</div>
          <div className="col-span-2 hidden lg:block">التواصل</div>
          <div className="col-span-1 text-center">المشاريع</div>
          <div className="col-span-2 text-center hidden md:block">المبلغ المدفوع</div>
          <div className="col-span-1 text-center">الحالة</div>
        </div>

        {/* Rows */}
        <div className="divide-y" style={{ borderColor: 'rgba(255,255,255,0.03)' }}>
          {filtered.map((c, i) => {
            const s = statusConfig[c.status as keyof typeof statusConfig];
            return (
              <motion.div
                key={c.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
                className="grid grid-cols-12 gap-4 px-5 py-4 items-center group transition-all cursor-pointer"
                onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.02)')}
                onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
              >
                {/* Name & Avatar */}
                <div className="col-span-4 flex items-center gap-3">
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold shrink-0"
                    style={{
                      background: 'linear-gradient(135deg, rgba(244,63,94,0.3), rgba(251,113,133,0.3))',
                      color: '#fb7185',
                    }}
                  >
                    {c.avatar}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium truncate" style={{ color: '#e0e0e0' }}>{c.name}</p>
                    <p className="text-xs truncate" style={{ color: '#555' }}>{c.email}</p>
                  </div>
                </div>

                {/* Company */}
                <div className="col-span-2 hidden md:block">
                  <div className="flex items-center gap-1.5 text-xs" style={{ color: '#777' }}>
                    <Building size={11} />
                    {c.company}
                  </div>
                </div>

                {/* Contact */}
                <div className="col-span-2 hidden lg:block text-xs" style={{ color: '#555' }}>
                  {c.phone}
                </div>

                {/* Projects */}
                <div className="col-span-1 text-center text-sm font-medium" style={{ color: '#f5f5f5' }}>
                  {c.projects}
                </div>

                {/* Spent */}
                <div className="col-span-2 text-center hidden md:block text-sm" style={{ color: '#10b981' }}>
                  {c.spent > 0 ? `${c.spent.toLocaleString()} ر.س` : '—'}
                </div>

                {/* Status */}
                <div className="col-span-1 flex justify-center">
                  <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: s.bg, color: s.color }}>
                    {s.label}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
