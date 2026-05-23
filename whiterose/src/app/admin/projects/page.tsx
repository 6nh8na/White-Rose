'use client';

export const dynamic = 'force-dynamic';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, MoreHorizontal, Clock, User, Tag, Search, Filter } from 'lucide-react';

type Status = 'todo' | 'in_progress' | 'review' | 'done';

interface Project {
  id: number;
  title: string;
  client: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  due: string;
  tags: string[];
  status: Status;
  progress: number;
}

const initialData: Record<Status, Project[]> = {
  todo: [
    { id: 1, title: 'تصميم هوية بصرية جديدة', client: 'TechStart SA', priority: 'high', due: '5 يونيو', tags: ['Branding'], status: 'todo', progress: 0 },
    { id: 2, title: 'ريلز إبداعية للمنتج', client: 'Fashion Brand', priority: 'medium', due: '10 يونيو', tags: ['Video', 'Reels'], status: 'todo', progress: 0 },
  ],
  in_progress: [
    { id: 3, title: 'مونتاج فيديو إعلاني', client: 'E-commerce Store', priority: 'urgent', due: '28 مايو', tags: ['Video'], status: 'in_progress', progress: 65 },
    { id: 4, title: 'حملة سوشال ميديا رمضان', client: 'مطعم الأصالة', priority: 'high', due: '30 مايو', tags: ['Content', 'Social'], status: 'in_progress', progress: 40 },
  ],
  review: [
    { id: 5, title: 'تعديل شعار الشركة', client: 'Startup XYZ', priority: 'medium', due: '25 مايو', tags: ['Logo'], status: 'review', progress: 95 },
  ],
  done: [
    { id: 6, title: 'كتابة محتوى موقع', client: 'Agency Plus', priority: 'low', due: '20 مايو', tags: ['Content'], status: 'done', progress: 100 },
    { id: 7, title: 'بوستات إنستغرام أسبوعية', client: 'Local Brand', priority: 'medium', due: '18 مايو', tags: ['Social'], status: 'done', progress: 100 },
  ],
};

const columns: { id: Status; label: string; color: string; bg: string }[] = [
  { id: 'todo', label: 'قيد الانتظار', color: '#888', bg: 'rgba(255,255,255,0.03)' },
  { id: 'in_progress', label: 'جاري التنفيذ', color: '#60a5fa', bg: 'rgba(96,165,250,0.05)' },
  { id: 'review', label: 'مراجعة', color: '#fbbf24', bg: 'rgba(251,191,36,0.05)' },
  { id: 'done', label: 'مكتمل', color: '#34d399', bg: 'rgba(52,211,153,0.05)' },
];

const priorityColors = {
  low: '#666',
  medium: '#60a5fa',
  high: '#f97316',
  urgent: '#f43f5e',
};

const priorityLabels = {
  low: 'منخفض',
  medium: 'متوسط',
  high: 'عالي',
  urgent: 'عاجل',
};

function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      className="p-4 rounded-xl cursor-pointer group"
      style={{
        background: '#111',
        border: '1px solid rgba(255,255,255,0.06)',
      }}
      onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)')}
      onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)')}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex flex-wrap gap-1">
          {project.tags.map((t) => (
            <span key={t} className="text-xs px-2 py-0.5 rounded"
              style={{ background: 'rgba(255,255,255,0.04)', color: '#555', fontSize: '10px' }}>
              {t}
            </span>
          ))}
        </div>
        <button className="opacity-0 group-hover:opacity-100 transition-opacity text-gray-600 hover:text-white">
          <MoreHorizontal size={14} />
        </button>
      </div>

      {/* Title */}
      <h3 className="text-sm font-medium mb-1 leading-relaxed" style={{ color: '#e0e0e0' }}>
        {project.title}
      </h3>
      <p className="text-xs mb-3" style={{ color: '#555' }}>{project.client}</p>

      {/* Progress */}
      {project.progress > 0 && project.status !== 'todo' && (
        <div className="mb-3">
          <div className="flex justify-between text-xs mb-1" style={{ color: '#444' }}>
            <span>التقدم</span>
            <span>{project.progress}%</span>
          </div>
          <div className="h-1 rounded-full" style={{ background: 'rgba(255,255,255,0.05)' }}>
            <div
              className="h-1 rounded-full transition-all"
              style={{
                width: `${project.progress}%`,
                background: project.status === 'done'
                  ? '#34d399'
                  : 'linear-gradient(to right, #f43f5e, #fb7185)',
              }}
            />
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-xs" style={{ color: '#555' }}>
          <Clock size={11} />
          {project.due}
        </div>
        <span
          className="text-xs px-2 py-0.5 rounded"
          style={{
            background: `${priorityColors[project.priority]}15`,
            color: priorityColors[project.priority],
            fontSize: '10px',
          }}
        >
          {priorityLabels[project.priority]}
        </span>
      </div>
    </motion.div>
  );
}

export default function ProjectsPage() {
  const [data, setData] = useState(initialData);
  const [view, setView] = useState<'kanban' | 'list'>('kanban');

  return (
    <div className="p-6 h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 flex-shrink-0">
        <div>
          <h1 className="text-xl font-semibold mb-0.5" style={{ fontFamily: 'var(--font-display)', color: '#f5f5f5' }}>
            المشاريع
          </h1>
          <p className="text-xs" style={{ color: '#555' }}>
            {Object.values(data).flat().length} مشروع إجمالاً
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* View toggle */}
          <div
            className="flex rounded-lg overflow-hidden text-xs"
            style={{ border: '1px solid rgba(255,255,255,0.07)' }}
          >
            {[{ id: 'kanban', label: 'كانبان' }, { id: 'list', label: 'قائمة' }].map((v) => (
              <button
                key={v.id}
                onClick={() => setView(v.id as 'kanban' | 'list')}
                className="px-3 py-1.5 transition-all"
                style={{
                  background: view === v.id ? 'rgba(255,255,255,0.08)' : 'transparent',
                  color: view === v.id ? '#f5f5f5' : '#666',
                }}
              >
                {v.label}
              </button>
            ))}
          </div>

          <button
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs"
            style={{
              background: 'rgba(244,63,94,0.1)',
              border: '1px solid rgba(244,63,94,0.2)',
              color: '#fb7185',
            }}
          >
            <Plus size={13} />
            مشروع جديد
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="mb-5 flex-shrink-0">
        <div
          className="flex items-center gap-3 px-4 py-2.5 rounded-xl max-w-sm text-sm"
          style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}
        >
          <Search size={14} style={{ color: '#555' }} />
          <input
            placeholder="بحث في المشاريع..."
            className="flex-1 bg-transparent outline-none text-xs"
            style={{ color: '#f5f5f5' }}
          />
        </div>
      </div>

      {/* Kanban Board */}
      <div className="flex-1 overflow-x-auto">
        <div className="flex gap-4 h-full min-w-max pb-4">
          {columns.map((col) => (
            <div key={col.id} className="flex flex-col w-72 flex-shrink-0">
              {/* Column header */}
              <div
                className="flex items-center justify-between px-3 py-2.5 rounded-xl mb-3"
                style={{ background: col.bg, border: `1px solid ${col.color}18` }}
              >
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ background: col.color }} />
                  <span className="text-sm font-medium" style={{ color: col.color }}>{col.label}</span>
                  <span
                    className="text-xs px-1.5 py-0.5 rounded-full"
                    style={{ background: 'rgba(255,255,255,0.05)', color: '#555' }}
                  >
                    {data[col.id].length}
                  </span>
                </div>
                <button className="text-gray-700 hover:text-gray-400 transition-colors">
                  <Plus size={14} />
                </button>
              </div>

              {/* Cards */}
              <div className="flex flex-col gap-3 flex-1 overflow-y-auto">
                {data[col.id].map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}

                {/* Empty state */}
                {data[col.id].length === 0 && (
                  <div
                    className="h-24 rounded-xl flex items-center justify-center text-xs border-2 border-dashed"
                    style={{ borderColor: 'rgba(255,255,255,0.04)', color: '#333' }}
                  >
                    لا توجد مشاريع
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
