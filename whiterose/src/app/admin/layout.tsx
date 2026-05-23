'use client';

export const dynamic = 'force-dynamic';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import NextImage from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Users, FolderKanban, CheckSquare, UserCog,
  Wallet, FileText, BarChart3, Activity, MessageSquare, HardDrive,
  Image as ImageIcon, Calendar, Bell, Settings, LogOut, ChevronRight,
  Menu, X, Sparkles, Search, Plus
} from 'lucide-react';

const navSections = [
  {
    label: 'الرئيسية',
    items: [
      { href: '/admin', label: 'النظرة العامة', icon: LayoutDashboard, exact: true },
      { href: '/admin/activity', label: 'سجل النشاط', icon: Activity },
      { href: '/admin/notifications', label: 'الإشعارات', icon: Bell, badge: 3 },
    ],
  },
  {
    label: 'إدارة الأعمال',
    items: [
      { href: '/admin/customers', label: 'العملاء', icon: Users },
      { href: '/admin/projects', label: 'المشاريع', icon: FolderKanban },
      { href: '/admin/tasks', label: 'المهام', icon: CheckSquare },
      { href: '/admin/calendar', label: 'التقويم', icon: Calendar },
    ],
  },
  {
    label: 'الفريق والملفات',
    items: [
      { href: '/admin/team', label: 'أعضاء الفريق', icon: UserCog },
      { href: '/admin/files', label: 'الملفات والأصول', icon: HardDrive },
      { href: '/admin/messages', label: 'الرسائل', icon: MessageSquare, badge: 5 },
    ],
  },
  {
    label: 'المالية',
    items: [
      { href: '/admin/finance', label: 'المالية', icon: Wallet },
      { href: '/admin/invoices', label: 'الفواتير', icon: FileText },
      { href: '/admin/reports', label: 'التقارير', icon: BarChart3 },
    ],
  },
  {
    label: 'الموقع',
    items: [
      { href: '/admin/portfolio', label: 'إدارة البورتفوليو', icon: ImageIcon },
    ],
  },
  {
    label: 'الإعدادات',
    items: [
      { href: '/admin/settings', label: 'الإعدادات', icon: Settings },
    ],
  },
];

function Sidebar({ onClose }: { onClose?: () => void }) {
  const pathname = usePathname();
  const router = useRouter();

  const isActive = (href: string, exact?: boolean) => {
    if (exact) return pathname === href;
    return pathname.startsWith(href) && href !== '/admin';
  };

  const handleLogout = async () => {
    try {
      const { createClient } = await import('@/lib/supabase/client');
      const supabase = createClient();
      await supabase.auth.signOut();
    } catch {}
    router.push('/login');
  };

  return (
    <div className="dashboard-sidebar h-full flex flex-col overflow-hidden" style={{ width: '240px', minWidth: '240px' }}>
      {/* Logo */}
      <div className="p-5 flex items-center justify-between" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <Link href="/" className="flex items-center gap-2.5 group">
          <NextImage src="/logo-icon.png" alt="WR" width={30} height={30} className="object-contain transition-transform group-hover:scale-110" />
          <div>
            <NextImage src="/logo-full.png" alt="وايت روز" width={90} height={30} className="object-contain" />
            <div style={{ color: '#444', fontSize: '10px', marginTop: '1px' }}>Dashboard</div>
          </div>
        </Link>
        {onClose && (
          <button onClick={onClose} className="lg:hidden text-gray-600 hover:text-white transition-colors">
            <X size={16} />
          </button>
        )}
      </div>

      {/* Search */}
      <div className="px-3 py-3">
        <div className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs cursor-pointer transition-all hover:bg-white/5"
          style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)', color: '#555' }}>
          <Search size={13} />
          <span>بحث...</span>
          <span className="mr-auto text-xs" style={{ color: '#333' }}>⌘K</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-2 pb-4 flex flex-col gap-4">
        {navSections.map((section) => (
          <div key={section.label}>
            <p className="px-3 mb-1 font-medium uppercase tracking-widest"
              style={{ color: '#2a2a2a', fontSize: '10px' }}>{section.label}</p>
            <div className="flex flex-col gap-0.5">
              {section.items.map((item) => {
                const active = isActive(item.href, item.exact);
                return (
                  <Link key={item.href} href={item.href} className="nav-item"
                    style={{ background: active ? 'rgba(244,63,94,0.08)' : 'transparent', color: active ? '#fb7185' : '#666' }}
                    onClick={onClose}>
                    <item.icon size={15} style={{ color: active ? '#f43f5e' : '#444', flexShrink: 0 }} />
                    <span className="flex-1">{item.label}</span>
                    {'badge' in item && item.badge && (
                      <span className="text-xs px-1.5 py-0.5 rounded-full"
                        style={{ background: '#f43f5e', color: 'white', fontSize: '10px' }}>{item.badge}</span>
                    )}
                    {active && <ChevronRight size={12} style={{ color: '#f43f5e', opacity: 0.6 }} />}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* User */}
      <div className="p-3" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg" style={{ background: 'rgba(255,255,255,0.02)' }}>
          <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
            style={{ background: 'linear-gradient(135deg, #f43f5e, #fb7185)', color: 'white' }}>W</div>
          <div className="flex-1 min-w-0">
            <div className="text-xs font-medium truncate" style={{ color: '#ccc' }}>White Rose</div>
            <div className="text-xs truncate" style={{ color: '#444' }}>Owner</div>
          </div>
          <button onClick={handleLogout} className="text-gray-600 hover:text-red-400 transition-colors" title="تسجيل الخروج">
            <LogOut size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMobileSidebarOpen(false);
  }, [pathname]);

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: '#080808' }}>
      {/* Desktop Sidebar */}
      <div className="hidden lg:flex flex-shrink-0">
        <Sidebar />
      </div>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {mobileSidebarOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 lg:hidden"
              style={{ background: 'rgba(0,0,0,0.7)' }}
              onClick={() => setMobileSidebarOpen(false)} />
            <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30 }}
              className="fixed right-0 top-0 h-full z-50 lg:hidden">
              <Sidebar onClose={() => setMobileSidebarOpen(false)} />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <div className="flex items-center justify-between px-5 py-3.5 flex-shrink-0"
          style={{ background: 'rgba(8,8,8,0.95)', borderBottom: '1px solid rgba(255,255,255,0.05)', backdropFilter: 'blur(20px)' }}>
          <button className="lg:hidden text-gray-500 hover:text-white transition-colors" onClick={() => setMobileSidebarOpen(true)}>
            <Menu size={20} />
          </button>
          <div className="hidden lg:flex items-center gap-2" style={{ color: '#333', fontSize: '12px' }}>
            <Sparkles size={12} style={{ color: '#f43f5e' }} />
            <span>White Rose Studio</span>
          </div>
          <div className="flex items-center gap-2 mr-auto">
            <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs transition-all hover:text-white"
              style={{ background: 'rgba(244,63,94,0.08)', border: '1px solid rgba(244,63,94,0.2)', color: '#fb7185' }}>
              <Plus size={13} />
              <span className="hidden sm:inline">جديد</span>
            </button>
            <button className="w-8 h-8 rounded-lg flex items-center justify-center transition-all hover:text-white relative"
              style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', color: '#555' }}>
              <Bell size={15} />
              <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full" style={{ background: '#f43f5e' }} />
            </button>
          </div>
        </div>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto">
          <motion.div key={pathname} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }} className="h-full">
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  );
}
