'use client';

export const dynamic = 'force-dynamic';

import { motion } from 'framer-motion';
import {
  FolderKanban, Users, Wallet, MessageSquare,
  CheckSquare, TrendingUp, ArrowUpRight, Clock,
  AlertCircle, MoreHorizontal, Plus
} from 'lucide-react';
import Link from 'next/link';

const statCards = [
  {
    label: 'المشاريع النشطة',
    value: '12',
    change: '+2 هذا الشهر',
    icon: FolderKanban,
    color: '#3b82f6',
    href: '/admin/projects',
  },
  {
    label: 'العملاء',
    value: '28',
    change: '+5 هذا الشهر',
    icon: Users,
    color: '#8b5cf6',
    href: '/admin/customers',
  },
  {
    label: 'الإيرادات (SAR)',
    value: '18,500',
    change: '+12% عن الشهر الماضي',
    icon: Wallet,
    color: '#10b981',
    href: '/admin/finance',
  },
  {
    label: 'رسائل جديدة',
    value: '7',
    change: '3 تحتاج رد',
    icon: MessageSquare,
    color: '#f43f5e',
    href: '/admin/messages',
  },
];

const recentProjects = [
  { name: 'هوية بصرية — TechStart', client: 'أحمد محمد', status: 'in_progress', due: '28 مايو', progress: 65 },
  { name: 'حملة سوشال ميديا', client: 'سارة خالد', status: 'review', due: '25 مايو', progress: 90 },
  { name: 'مونتاج منتج', client: 'متجر النور', status: 'todo', due: '3 يونيو', progress: 10 },
  { name: 'ريلز إبداعية', client: 'Content Creator', status: 'in_progress', due: '30 مايو', progress: 45 },
];

const statusConfig: Record<string, { label: string; color: string; bg: string }> = {
  todo: { label: 'قيد الانتظار', color: '#888', bg: 'rgba(255,255,255,0.05)' },
  in_progress: { label: 'جاري التنفيذ', color: '#60a5fa', bg: 'rgba(96,165,250,0.1)' },
  review: { label: 'مراجعة', color: '#fbbf24', bg: 'rgba(251,191,36,0.1)' },
  done: { label: 'مكتمل', color: '#34d399', bg: 'rgba(52,211,153,0.1)' },
};

const pendingTasks = [
  { title: 'مراجعة تصاميم الهوية البصرية', priority: 'urgent', project: 'TechStart' },
  { title: 'تعديل الألوان في الفيديو الأول', priority: 'high', project: 'مونتاج منتج' },
  { title: 'كتابة كابشن منشورات الأسبوع', priority: 'medium', project: 'حملة سوشال' },
  { title: 'إرسال الفاتورة للعميل', priority: 'high', project: 'ريلز إبداعية' },
];

const priorityConfig: Record<string, { label: string; color: string }> = {
  urgent: { label: 'عاجل', color: '#f43f5e' },
  high: { label: 'عالي', color: '#f97316' },
  medium: { label: 'متوسط', color: '#60a5fa' },
  low: { label: 'منخفض', color: '#888' },
};

export default function AdminDashboard() {
  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.07 } },
  };

  const item = {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 flex items-start justify-between"
      >
        <div>
          <h1
            className="text-2xl font-semibold mb-1"
            style={{ fontFamily: 'var(--font-display)', color: '#f5f5f5' }}
          >
            مرحباً بك 👋
          </h1>
          <p className="text-sm" style={{ color: '#555' }}>
            {new Date().toLocaleDateString('ar-SA', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>

        <Link
          href="/admin/projects"
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs"
          style={{
            background: 'rgba(244,63,94,0.1)',
            border: '1px solid rgba(244,63,94,0.2)',
            color: '#fb7185',
          }}
        >
          <Plus size={13} />
          مشروع جديد
        </Link>
      </motion.div>

      {/* Stat Cards */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6"
      >
        {statCards.map((card) => (
          <motion.div key={card.label} variants={item}>
            <Link href={card.href}>
              <div className="dashboard-card p-5 rounded-xl cursor-pointer group">
                <div className="flex items-start justify-between mb-4">
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center"
                    style={{ background: `${card.color}18`, border: `1px solid ${card.color}30` }}
                  >
                    <card.icon size={17} style={{ color: card.color }} />
                  </div>
                  <ArrowUpRight
                    size={14}
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ color: '#555' }}
                  />
                </div>
                <div
                  className="text-2xl font-bold mb-1"
                  style={{ fontFamily: 'var(--font-display)', color: '#f5f5f5' }}
                >
                  {card.value}
                </div>
                <div className="text-xs mb-2" style={{ color: '#888' }}>{card.label}</div>
                <div className="text-xs" style={{ color: '#444' }}>{card.change}</div>
              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        {/* Projects */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="xl:col-span-2 dashboard-card rounded-xl p-5"
        >
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-sm font-semibold" style={{ color: '#f5f5f5' }}>المشاريع الحالية</h2>
            <Link
              href="/admin/projects"
              className="text-xs hover:text-white transition-colors"
              style={{ color: '#555' }}
            >
              عرض الكل
            </Link>
          </div>

          <div className="flex flex-col gap-3">
            {recentProjects.map((project, i) => {
              const s = statusConfig[project.status];
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.35 + i * 0.06 }}
                  className="flex items-center gap-4 p-3 rounded-lg group cursor-pointer transition-all"
                  style={{ background: 'rgba(255,255,255,0.02)' }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.04)')}
                  onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.02)')}
                >
                  {/* Progress ring */}
                  <div className="relative w-9 h-9 shrink-0">
                    <svg className="w-9 h-9 -rotate-90" viewBox="0 0 36 36">
                      <circle cx="18" cy="18" r="14" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="3" />
                      <circle
                        cx="18" cy="18" r="14"
                        fill="none"
                        stroke={s.color}
                        strokeWidth="3"
                        strokeDasharray={`${(project.progress / 100) * 87.96} 87.96`}
                        strokeLinecap="round"
                        opacity={0.8}
                      />
                    </svg>
                    <span
                      className="absolute inset-0 flex items-center justify-center"
                      style={{ fontSize: '8px', color: '#888' }}
                    >
                      {project.progress}%
                    </span>
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate mb-0.5" style={{ color: '#e0e0e0' }}>
                      {project.name}
                    </p>
                    <p className="text-xs" style={{ color: '#555' }}>{project.client}</p>
                  </div>

                  {/* Badge */}
                  <span
                    className="text-xs px-2.5 py-1 rounded-full shrink-0"
                    style={{ background: s.bg, color: s.color }}
                  >
                    {s.label}
                  </span>

                  {/* Due */}
                  <div className="flex items-center gap-1.5 text-xs shrink-0" style={{ color: '#444' }}>
                    <Clock size={11} />
                    {project.due}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Tasks */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="dashboard-card rounded-xl p-5"
        >
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-sm font-semibold" style={{ color: '#f5f5f5' }}>مهام عاجلة</h2>
            <Link href="/admin/tasks" className="text-xs hover:text-white transition-colors" style={{ color: '#555' }}>
              الكل
            </Link>
          </div>

          <div className="flex flex-col gap-2">
            {pendingTasks.map((task, i) => {
              const p = priorityConfig[task.priority];
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.45 + i * 0.06 }}
                  className="p-3 rounded-lg cursor-pointer transition-all"
                  style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.04)' }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.04)')}
                  onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.02)')}
                >
                  <div className="flex items-start gap-2.5">
                    <div
                      className="w-2 h-2 rounded-full mt-1.5 shrink-0"
                      style={{ background: p.color }}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium mb-1 leading-relaxed" style={{ color: '#ccc' }}>
                        {task.title}
                      </p>
                      <div className="flex items-center gap-2">
                        <span className="text-xs" style={{ color: '#444' }}>{task.project}</span>
                        <span
                          className="text-xs px-1.5 py-0.5 rounded"
                          style={{ background: `${p.color}18`, color: p.color, fontSize: '10px' }}
                        >
                          {p.label}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Quick add task */}
          <button
            className="w-full mt-3 py-2.5 rounded-lg text-xs flex items-center justify-center gap-2 transition-all hover:text-white"
            style={{
              background: 'rgba(255,255,255,0.02)',
              border: '1px dashed rgba(255,255,255,0.06)',
              color: '#444',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'rgba(244,63,94,0.3)')}
            onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)')}
          >
            <Plus size={12} />
            إضافة مهمة
          </button>
        </motion.div>
      </div>

      {/* Bottom Row — Revenue Chart placeholder */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-5 dashboard-card rounded-xl p-5"
      >
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-sm font-semibold mb-0.5" style={{ color: '#f5f5f5' }}>الإيرادات الشهرية</h2>
            <p className="text-xs" style={{ color: '#555' }}>آخر ٦ أشهر</p>
          </div>
          <div
            className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg"
            style={{ background: 'rgba(16,185,129,0.08)', color: '#34d399', border: '1px solid rgba(16,185,129,0.15)' }}
          >
            <TrendingUp size={12} />
            +18.4%
          </div>
        </div>

        {/* Simple bar chart */}
        <div className="flex items-end gap-3 h-28">
          {[
            { month: 'ديس', val: 60 }, { month: 'يناير', val: 75 }, { month: 'فبراير', val: 55 },
            { month: 'مارس', val: 85 }, { month: 'أبريل', val: 70 }, { month: 'مايو', val: 92 },
          ].map((d, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-2">
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: `${d.val}%` }}
                transition={{ delay: 0.6 + i * 0.05, duration: 0.6, ease: 'easeOut' }}
                className="w-full rounded-t-md"
                style={{
                  background: i === 5
                    ? 'linear-gradient(to top, #f43f5e, #fb7185)'
                    : 'rgba(255,255,255,0.06)',
                  minHeight: '4px',
                }}
              />
              <span className="text-xs" style={{ color: '#444', fontSize: '10px' }}>{d.month}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
