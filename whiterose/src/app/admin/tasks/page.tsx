'use client';

export const dynamic = 'force-dynamic';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Check, Clock, AlertCircle, CheckSquare, Circle, Filter } from 'lucide-react';

const tasks = [
  { id: 1, title: 'مراجعة تصاميم الهوية البصرية', project: 'TechStart SA', priority: 'urgent', status: 'todo', due: 'اليوم', assignee: 'خ' },
  { id: 2, title: 'تعديل الألوان في فيديو المنتج', project: 'E-commerce Store', priority: 'high', status: 'in_progress', due: 'غداً', assignee: 'م' },
  { id: 3, title: 'كتابة كابشن منشورات الأسبوع', project: 'مطعم الأصالة', priority: 'medium', status: 'todo', due: '25 مايو', assignee: 'س' },
  { id: 4, title: 'إرسال الفاتورة للعميل', project: 'Fashion Brand', priority: 'high', status: 'todo', due: '26 مايو', assignee: 'خ' },
  { id: 5, title: 'تصدير ملفات الشعار بالصيغ المطلوبة', project: 'TechStart SA', priority: 'medium', status: 'in_progress', due: '27 مايو', assignee: 'م' },
  { id: 6, title: 'اجتماع مراجعة المشروع مع العميل', project: 'Startup XYZ', priority: 'high', status: 'done', due: '20 مايو', assignee: 'خ' },
  { id: 7, title: 'نشر منشورات إنستغرام هذا الأسبوع', project: 'Local Brand', priority: 'low', status: 'done', due: '19 مايو', assignee: 'س' },
];

const priorityConfig: Record<string, { label: string; color: string; bg: string }> = {
  urgent: { label: 'عاجل', color: '#f43f5e', bg: 'rgba(244,63,94,0.1)' },
  high: { label: 'عالي', color: '#f97316', bg: 'rgba(249,115,22,0.1)' },
  medium: { label: 'متوسط', color: '#60a5fa', bg: 'rgba(96,165,250,0.1)' },
  low: { label: 'منخفض', color: '#888', bg: 'rgba(255,255,255,0.05)' },
};

export default function TasksPage() {
  const [taskList, setTaskList] = useState(tasks);
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' ? taskList : taskList.filter((t) => t.status === filter);

  const toggleDone = (id: number) => {
    setTaskList(taskList.map((t) =>
      t.id === id ? { ...t, status: t.status === 'done' ? 'todo' : 'done' } : t
    ));
  };

  const counts = {
    all: taskList.length,
    todo: taskList.filter((t) => t.status === 'todo').length,
    in_progress: taskList.filter((t) => t.status === 'in_progress').length,
    done: taskList.filter((t) => t.status === 'done').length,
  };

  const filters = [
    { id: 'all', label: 'الكل', count: counts.all },
    { id: 'todo', label: 'قيد الانتظار', count: counts.todo },
    { id: 'in_progress', label: 'جاري', count: counts.in_progress },
    { id: 'done', label: 'مكتملة', count: counts.done },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-semibold mb-0.5" style={{ fontFamily: 'var(--font-display)', color: '#f5f5f5' }}>
            المهام
          </h1>
          <p className="text-xs" style={{ color: '#555' }}>
            {counts.todo} مهمة معلقة • {counts.in_progress} جارية
          </p>
        </div>
        <button
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs"
          style={{ background: 'rgba(244,63,94,0.1)', border: '1px solid rgba(244,63,94,0.2)', color: '#fb7185' }}
        >
          <Plus size={13} />
          مهمة جديدة
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 mb-5 flex-wrap">
        {filters.map((f) => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            className="px-3 py-1.5 rounded-lg text-xs flex items-center gap-1.5 transition-all"
            style={{
              background: filter === f.id ? 'rgba(244,63,94,0.1)' : 'rgba(255,255,255,0.03)',
              border: filter === f.id ? '1px solid rgba(244,63,94,0.3)' : '1px solid rgba(255,255,255,0.06)',
              color: filter === f.id ? '#fb7185' : '#666',
            }}
          >
            {f.label}
            <span
              className="px-1.5 py-0.5 rounded-full text-xs"
              style={{
                background: filter === f.id ? 'rgba(244,63,94,0.2)' : 'rgba(255,255,255,0.05)',
                color: filter === f.id ? '#f43f5e' : '#555',
                fontSize: '10px',
              }}
            >
              {f.count}
            </span>
          </button>
        ))}
      </div>

      {/* Task List */}
      <div className="dashboard-card rounded-2xl overflow-hidden">
        {filtered.map((task, i) => {
          const p = priorityConfig[task.priority];
          const isDone = task.status === 'done';

          return (
            <motion.div
              key={task.id}
              layout
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              className="flex items-center gap-4 px-5 py-3.5 group transition-all"
              style={{
                borderBottom: '1px solid rgba(255,255,255,0.03)',
                opacity: isDone ? 0.5 : 1,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.02)')}
              onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
            >
              {/* Checkbox */}
              <button
                onClick={() => toggleDone(task.id)}
                className="shrink-0 transition-all"
              >
                {isDone
                  ? <CheckSquare size={18} style={{ color: '#34d399' }} />
                  : <Circle size={18} style={{ color: '#333' }} />
                }
              </button>

              {/* Priority dot */}
              <div className="w-2 h-2 rounded-full shrink-0" style={{ background: p.color }} />

              {/* Title & Project */}
              <div className="flex-1 min-w-0">
                <p
                  className="text-sm font-medium"
                  style={{
                    color: isDone ? '#555' : '#e0e0e0',
                    textDecoration: isDone ? 'line-through' : 'none',
                  }}
                >
                  {task.title}
                </p>
                <p className="text-xs mt-0.5" style={{ color: '#444' }}>{task.project}</p>
              </div>

              {/* Priority badge */}
              <span
                className="text-xs px-2 py-0.5 rounded shrink-0 hidden sm:inline"
                style={{ background: p.bg, color: p.color, fontSize: '10px' }}
              >
                {p.label}
              </span>

              {/* Assignee */}
              <div
                className="w-6 h-6 rounded-full flex items-center justify-center text-xs shrink-0 hidden md:flex"
                style={{ background: 'rgba(244,63,94,0.15)', color: '#fb7185' }}
              >
                {task.assignee}
              </div>

              {/* Due date */}
              <div
                className="flex items-center gap-1 text-xs shrink-0 hidden sm:flex"
                style={{ color: task.due === 'اليوم' ? '#f43f5e' : '#555' }}
              >
                <Clock size={11} />
                {task.due}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
