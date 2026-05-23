'use client';

export const dynamic = 'force-dynamic';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Eye, EyeOff, Star, Edit3, Trash2, Upload, Globe, Lock } from 'lucide-react';

const portfolioItems = [
  { id: 1, title: 'Brand Identity — TechStart', client: 'TechStart SA', category: 'تصميم', is_published: true, is_featured: true, created: '10 مايو 2025' },
  { id: 2, title: 'Social Media Campaign', client: 'مطعم الأصالة', category: 'محتوى', is_published: true, is_featured: false, created: '5 مايو 2025' },
  { id: 3, title: 'Product Video Edit', client: 'E-commerce Store', category: 'مونتاج', is_published: false, is_featured: false, created: '1 مايو 2025' },
  { id: 4, title: 'Visual Identity — Fashion', client: 'Fashion Brand', category: 'تصميم', is_published: true, is_featured: true, created: '20 أبريل 2025' },
  { id: 5, title: 'Motion Reel', client: 'Content Creator', category: 'مونتاج', is_published: false, is_featured: false, created: '15 أبريل 2025' },
];

const categoryColors: Record<string, { color: string; bg: string }> = {
  'تصميم': { color: '#8b5cf6', bg: 'rgba(139,92,246,0.1)' },
  'مونتاج': { color: '#f97316', bg: 'rgba(249,115,22,0.1)' },
  'محتوى': { color: '#10b981', bg: 'rgba(16,185,129,0.1)' },
};

export default function PortfolioCMSPage() {
  const [items, setItems] = useState(portfolioItems);
  const [showForm, setShowForm] = useState(false);

  const togglePublish = (id: number) => {
    setItems(items.map((i) => i.id === id ? { ...i, is_published: !i.is_published } : i));
  };

  const toggleFeatured = (id: number) => {
    setItems(items.map((i) => i.id === id ? { ...i, is_featured: !i.is_featured } : i));
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-semibold mb-0.5" style={{ fontFamily: 'var(--font-display)', color: '#f5f5f5' }}>
            إدارة البورتفوليو
          </h1>
          <p className="text-xs" style={{ color: '#555' }}>
            كل تعديل هنا ينعكس فوراً على الموقع العام
          </p>
        </div>
        <div className="flex items-center gap-3">
          <a
            href="/portfolio"
            target="_blank"
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs transition-all"
            style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', color: '#888' }}
          >
            <Globe size={13} />
            عرض الموقع
          </a>
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs"
            style={{ background: 'rgba(244,63,94,0.1)', border: '1px solid rgba(244,63,94,0.2)', color: '#fb7185' }}
          >
            <Plus size={13} />
            إضافة عمل
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        {[
          { label: 'منشور', value: items.filter((i) => i.is_published).length, color: '#34d399' },
          { label: 'مميز', value: items.filter((i) => i.is_featured).length, color: '#fbbf24' },
          { label: 'مسودة', value: items.filter((i) => !i.is_published).length, color: '#888' },
        ].map((s, i) => (
          <div key={i} className="dashboard-card p-4 rounded-xl text-center">
            <p className="text-2xl font-bold mb-1" style={{ fontFamily: 'var(--font-display)', color: s.color }}>
              {s.value}
            </p>
            <p className="text-xs" style={{ color: '#555' }}>{s.label}</p>
          </div>
        ))}
      </div>

      {/* Items List */}
      <div className="dashboard-card rounded-2xl overflow-hidden">
        {/* Header */}
        <div
          className="grid grid-cols-12 gap-4 px-5 py-3 text-xs"
          style={{ color: '#444', borderBottom: '1px solid rgba(255,255,255,0.05)' }}
        >
          <div className="col-span-5">العمل</div>
          <div className="col-span-2 hidden md:block">الفئة</div>
          <div className="col-span-2 hidden lg:block">التاريخ</div>
          <div className="col-span-1 text-center">مميز</div>
          <div className="col-span-1 text-center">النشر</div>
          <div className="col-span-1 text-center">تعديل</div>
        </div>

        {items.map((item, i) => {
          const cat = categoryColors[item.category] || { color: '#888', bg: 'rgba(255,255,255,0.05)' };
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="grid grid-cols-12 gap-4 px-5 py-4 items-center group"
              style={{ borderBottom: '1px solid rgba(255,255,255,0.03)' }}
              onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.02)')}
              onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
            >
              {/* Title */}
              <div className="col-span-5">
                <p className="text-sm font-medium mb-0.5" style={{ color: item.is_published ? '#e0e0e0' : '#666' }}>
                  {item.title}
                </p>
                <p className="text-xs" style={{ color: '#444' }}>{item.client}</p>
              </div>

              {/* Category */}
              <div className="col-span-2 hidden md:block">
                <span className="text-xs px-2 py-1 rounded-full" style={{ background: cat.bg, color: cat.color }}>
                  {item.category}
                </span>
              </div>

              {/* Date */}
              <div className="col-span-2 hidden lg:block text-xs" style={{ color: '#555' }}>
                {item.created}
              </div>

              {/* Featured */}
              <div className="col-span-1 flex justify-center">
                <button
                  onClick={() => toggleFeatured(item.id)}
                  className="transition-colors"
                  title={item.is_featured ? 'إزالة من المميزة' : 'إضافة للمميزة'}
                >
                  <Star
                    size={15}
                    fill={item.is_featured ? '#fbbf24' : 'none'}
                    style={{ color: item.is_featured ? '#fbbf24' : '#333' }}
                  />
                </button>
              </div>

              {/* Publish toggle */}
              <div className="col-span-1 flex justify-center">
                <button
                  onClick={() => togglePublish(item.id)}
                  className="transition-colors"
                  title={item.is_published ? 'إخفاء' : 'نشر'}
                >
                  {item.is_published
                    ? <Globe size={15} style={{ color: '#34d399' }} />
                    : <Lock size={15} style={{ color: '#444' }} />
                  }
                </button>
              </div>

              {/* Edit */}
              <div className="col-span-1 flex justify-center">
                <button className="text-gray-700 hover:text-gray-300 transition-colors opacity-0 group-hover:opacity-100">
                  <Edit3 size={14} />
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Add Form Modal */}
      {showForm && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(8px)' }}
        >
          <motion.div
            initial={{ scale: 0.95, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            className="w-full max-w-lg rounded-2xl p-6"
            style={{ background: '#111', border: '1px solid rgba(255,255,255,0.08)' }}
          >
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-semibold" style={{ fontFamily: 'var(--font-display)', color: '#f5f5f5' }}>
                إضافة عمل جديد
              </h2>
              <button onClick={() => setShowForm(false)} className="text-gray-600 hover:text-white transition-colors">
                ✕
              </button>
            </div>

            <div className="flex flex-col gap-4">
              {[
                { label: 'عنوان العمل', placeholder: 'مثال: هوية بصرية — اسم العميل' },
                { label: 'اسم العميل', placeholder: 'اسم الشركة أو العميل' },
              ].map((f) => (
                <div key={f.label}>
                  <label className="block text-xs mb-1.5" style={{ color: '#666' }}>{f.label}</label>
                  <input
                    placeholder={f.placeholder}
                    className="w-full px-3 py-2.5 rounded-lg text-sm outline-none"
                    style={{
                      background: 'rgba(255,255,255,0.03)',
                      border: '1px solid rgba(255,255,255,0.07)',
                      color: '#f5f5f5',
                    }}
                  />
                </div>
              ))}

              {/* Upload area */}
              <div>
                <label className="block text-xs mb-1.5" style={{ color: '#666' }}>صورة الغلاف</label>
                <div
                  className="flex flex-col items-center justify-center h-24 rounded-xl cursor-pointer transition-all"
                  style={{
                    background: 'rgba(255,255,255,0.02)',
                    border: '2px dashed rgba(255,255,255,0.07)',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'rgba(244,63,94,0.3)')}
                  onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)')}
                >
                  <Upload size={18} style={{ color: '#444' }} />
                  <p className="text-xs mt-2" style={{ color: '#444' }}>اسحب الصورة هنا أو اضغط للاختيار</p>
                </div>
              </div>

              <div className="flex gap-3 mt-2">
                <button
                  onClick={() => setShowForm(false)}
                  className="flex-1 py-2.5 rounded-lg text-sm transition-all"
                  style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', color: '#888' }}
                >
                  إلغاء
                </button>
                <button
                  className="flex-1 py-2.5 rounded-lg text-sm"
                  style={{ background: '#f43f5e', color: 'white' }}
                >
                  إضافة العمل
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
