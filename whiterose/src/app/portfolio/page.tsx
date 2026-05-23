'use client';

import { motion } from 'framer-motion';
import { ArrowRight, ExternalLink, Filter } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';

const categories = ['الكل', 'تصميم', 'مونتاج', 'محتوى'];

const portfolioItems = [
  { id: 1, title: 'Brand Identity — TechStart', client: 'TechStart', category: 'تصميم', color: '#0d1b2e', tags: ['Branding', 'Logo', 'Identity'] },
  { id: 2, title: 'Social Media Campaign', client: 'مطعم محلي', category: 'محتوى', color: '#0a1a10', tags: ['Content', 'Social Media'] },
  { id: 3, title: 'Product Video Edit', client: 'E-commerce', category: 'مونتاج', color: '#1a0a0f', tags: ['Video', 'Editing'] },
  { id: 4, title: 'Visual Identity', client: 'Fashion Brand', category: 'تصميم', color: '#150a1a', tags: ['Identity', 'Fashion'] },
  { id: 5, title: 'Motion Reel', client: 'Content Creator', category: 'مونتاج', color: '#1a1500', tags: ['Motion', 'Reel'] },
  { id: 6, title: 'Marketing Kit', client: 'Startup', category: 'محتوى', color: '#0d1a1a', tags: ['Marketing', 'Copywriting'] },
];

export default function PortfolioPage() {
  const [active, setActive] = useState('الكل');

  const filtered = active === 'الكل'
    ? portfolioItems
    : portfolioItems.filter((i) => i.category === active);

  return (
    <div className="min-h-screen" style={{ background: '#080808' }}>
      <div className="animated-bg"><div className="orb-3" /></div>
      <div className="noise-overlay" />

      <div className="relative z-10 px-6 py-20 max-w-6xl mx-auto">
        {/* Back */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm mb-10 transition-colors hover:text-white"
          style={{ color: '#555' }}
        >
          <ArrowRight size={14} className="rotate-180" />
          العودة للرئيسية
        </Link>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="text-xs font-medium tracking-widest uppercase mb-4" style={{ color: '#f43f5e' }}>
            Portfolio
          </div>
          <h1
            className="text-5xl md:text-6xl font-light mb-4"
            style={{ fontFamily: 'var(--font-display)', color: '#f5f5f5', letterSpacing: '-0.02em' }}
          >
            أعمالنا
          </h1>
          <p className="text-sm" style={{ color: '#666' }}>
            مجموعة مختارة من أبرز مشاريعنا
          </p>
        </motion.div>

        {/* Filter */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex items-center gap-2 mb-10"
        >
          <Filter size={14} style={{ color: '#555' }} />
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className="px-4 py-2 rounded-lg text-xs transition-all"
              style={{
                background: active === cat ? 'rgba(244,63,94,0.12)' : 'rgba(255,255,255,0.03)',
                border: active === cat ? '1px solid rgba(244,63,94,0.3)' : '1px solid rgba(255,255,255,0.06)',
                color: active === cat ? '#fb7185' : '#666',
              }}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((item, i) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.06, duration: 0.4 }}
              className="group relative rounded-2xl overflow-hidden cursor-pointer"
              style={{ aspectRatio: '4/3', background: item.color, border: '1px solid rgba(255,255,255,0.05)' }}
              whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
            >
              {/* Center glow */}
              <div
                className="absolute inset-0 flex items-center justify-center"
                style={{ background: 'radial-gradient(circle at 50% 50%, rgba(244,63,94,0.1), transparent 60%)' }}
              />

              {/* Hover overlay */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-400 p-5 flex flex-col justify-end"
                style={{ background: 'linear-gradient(to top, rgba(5,5,5,0.97) 0%, rgba(5,5,5,0.5) 50%, transparent 100%)' }}
              >
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {item.tags.map((t) => (
                    <span key={t} className="text-xs px-2 py-0.5 rounded-full"
                      style={{ background: 'rgba(255,255,255,0.07)', color: '#888' }}>
                      {t}
                    </span>
                  ))}
                </div>
                <h3 className="text-sm font-semibold mb-1" style={{ color: '#f5f5f5' }}>{item.title}</h3>
                <p className="text-xs" style={{ color: '#666' }}>{item.client}</p>
                <div className="flex items-center gap-1.5 mt-3 text-xs" style={{ color: '#f43f5e' }}>
                  <ExternalLink size={12} />
                  <span>عرض المشروع</span>
                </div>
              </div>

              {/* Always visible badge */}
              <div className="absolute top-4 right-4">
                <span className="text-xs px-2.5 py-1 rounded-full"
                  style={{
                    background: 'rgba(0,0,0,0.6)',
                    backdropFilter: 'blur(8px)',
                    color: '#888',
                    border: '1px solid rgba(255,255,255,0.07)',
                  }}>
                  {item.category}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
