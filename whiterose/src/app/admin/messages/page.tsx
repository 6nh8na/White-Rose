'use client';

export const dynamic = 'force-dynamic';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Clock, Check, Archive, Star, Search, Filter } from 'lucide-react';

const messages = [
  { id: 1, name: 'فهد المطيري', email: 'fahad@example.com', phone: '+966 55 111 2233', message: 'السلام عليكم، أريد الاستفسار عن خدمات تصميم الهوية البصرية لشركتي الناشئة. هل تقدمون عروضاً خاصة للشركات الجديدة؟', status: 'unread', time: 'منذ ساعتين' },
  { id: 2, name: 'لينا الأحمد', email: 'lena@fashion.co', phone: '+966 50 444 7788', message: 'أريد مونتاج ريلز لمنتجاتنا الجديدة. الكمية حوالي ١٠ فيديوهات قصيرة.', status: 'unread', time: 'منذ ٤ ساعات' },
  { id: 3, name: 'خالد العمري', email: 'khalid@biz.sa', phone: '+966 56 999 0011', message: 'شكراً على العمل الرائع! أريد الاستمرار بحزمة السوشال ميديا الشهرية.', status: 'read', time: 'أمس' },
  { id: 4, name: 'منى الزهراني', email: 'mona@store.com', phone: '+966 54 222 5566', message: 'كم تكلفة حزمة التصميم الشاملة؟ وما هي المدة الزمنية للتنفيذ؟', status: 'replied', time: 'قبل يومين' },
  { id: 5, name: 'تركي السبيعي', email: 'turki@co.sa', phone: '+966 59 888 3344', message: 'أرغب في عمل كامل للهوية البصرية بما يشمل الشعار والألوان والخطوط الرسمية.', status: 'unread', time: 'منذ ٣ أيام' },
];

const statusConfig = {
  unread: { label: 'غير مقروء', color: '#f43f5e', bg: 'rgba(244,63,94,0.1)' },
  read: { label: 'مقروء', color: '#888', bg: 'rgba(255,255,255,0.05)' },
  replied: { label: 'تم الرد', color: '#34d399', bg: 'rgba(52,211,153,0.1)' },
  archived: { label: 'مؤرشف', color: '#555', bg: 'rgba(255,255,255,0.03)' },
};

export default function MessagesPage() {
  const [selected, setSelected] = useState<number | null>(null);
  const [msgs, setMsgs] = useState(messages);

  const selectedMsg = msgs.find((m) => m.id === selected);

  const markRead = (id: number) => {
    setMsgs(msgs.map((m) => m.id === id ? { ...m, status: 'read' } : m));
  };

  return (
    <div className="p-6 h-full">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-semibold mb-0.5" style={{ fontFamily: 'var(--font-display)', color: '#f5f5f5' }}>
            الرسائل
          </h1>
          <p className="text-xs" style={{ color: '#555' }}>
            {msgs.filter((m) => m.status === 'unread').length} رسائل غير مقروءة
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 h-full" style={{ maxHeight: 'calc(100vh - 160px)' }}>
        {/* Message List */}
        <div className="lg:col-span-2 dashboard-card rounded-2xl overflow-hidden flex flex-col">
          {/* Search */}
          <div className="p-3" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
            <div
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs"
              style={{ background: 'rgba(255,255,255,0.03)' }}
            >
              <Search size={12} style={{ color: '#555' }} />
              <input placeholder="بحث..." className="bg-transparent outline-none flex-1 text-xs" style={{ color: '#f5f5f5' }} />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            {msgs.map((msg, i) => {
              const s = statusConfig[msg.status as keyof typeof statusConfig];
              const isSelected = selected === msg.id;
              return (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  onClick={() => { setSelected(msg.id); markRead(msg.id); }}
                  className="p-4 cursor-pointer transition-all border-r-2"
                  style={{
                    background: isSelected ? 'rgba(244,63,94,0.05)' : 'transparent',
                    borderColor: isSelected ? '#f43f5e' : 'transparent',
                    borderBottom: '1px solid rgba(255,255,255,0.03)',
                  }}
                  onMouseEnter={(e) => !isSelected && (e.currentTarget.style.background = 'rgba(255,255,255,0.02)')}
                  onMouseLeave={(e) => !isSelected && (e.currentTarget.style.background = 'transparent')}
                >
                  <div className="flex items-start justify-between mb-1">
                    <span className="text-sm font-medium" style={{ color: msg.status === 'unread' ? '#f5f5f5' : '#888' }}>
                      {msg.name}
                    </span>
                    <div className="flex items-center gap-2">
                      {msg.status === 'unread' && (
                        <span className="w-2 h-2 rounded-full shrink-0" style={{ background: '#f43f5e' }} />
                      )}
                      <span className="text-xs" style={{ color: '#444' }}>{msg.time}</span>
                    </div>
                  </div>
                  <p
                    className="text-xs leading-relaxed line-clamp-2"
                    style={{ color: '#555', lineHeight: 1.7 }}
                  >
                    {msg.message}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Message Detail */}
        <div className="lg:col-span-3 dashboard-card rounded-2xl flex flex-col overflow-hidden">
          {selectedMsg ? (
            <>
              {/* Header */}
              <div className="p-5 flex items-start justify-between" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold"
                    style={{ background: 'rgba(244,63,94,0.15)', color: '#fb7185' }}
                  >
                    {selectedMsg.name[0]}
                  </div>
                  <div>
                    <p className="text-sm font-semibold" style={{ color: '#f5f5f5' }}>{selectedMsg.name}</p>
                    <p className="text-xs" style={{ color: '#555' }}>{selectedMsg.email}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    className="w-8 h-8 rounded-lg flex items-center justify-center transition-all hover:text-white"
                    style={{ background: 'rgba(255,255,255,0.03)', color: '#555' }}
                    title="أرشفة"
                  >
                    <Archive size={14} />
                  </button>
                </div>
              </div>

              {/* Contact info */}
              <div className="px-5 py-3 flex items-center gap-5" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <div className="flex items-center gap-1.5 text-xs" style={{ color: '#666' }}>
                  <Mail size={11} />
                  {selectedMsg.email}
                </div>
                <div className="flex items-center gap-1.5 text-xs" style={{ color: '#666' }}>
                  <Phone size={11} />
                  {selectedMsg.phone}
                </div>
                <div className="flex items-center gap-1.5 text-xs" style={{ color: '#555' }}>
                  <Clock size={11} />
                  {selectedMsg.time}
                </div>
              </div>

              {/* Message */}
              <div className="flex-1 p-5 overflow-y-auto">
                <p className="text-sm leading-relaxed" style={{ color: '#aaa', lineHeight: 2 }}>
                  {selectedMsg.message}
                </p>
              </div>

              {/* Reply */}
              <div className="p-5" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                <textarea
                  rows={3}
                  placeholder="اكتب ردك هنا..."
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none resize-none mb-3"
                  style={{
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.07)',
                    color: '#f5f5f5',
                  }}
                />
                <button
                  className="btn-primary text-sm px-5 py-2.5 w-full justify-center"
                >
                  إرسال الرد
                </button>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <Mail size={32} style={{ color: '#2a2a2a', margin: '0 auto 12px' }} />
                <p className="text-sm" style={{ color: '#444' }}>اختر رسالة للعرض</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
