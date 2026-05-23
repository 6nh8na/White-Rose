'use client';

export const dynamic = 'force-dynamic';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { createClient } from '@/lib/supabase/client';
import { Eye, EyeOff, ArrowRight } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setError('البريد الإلكتروني أو كلمة المرور غير صحيحة');
      setLoading(false);
    } else {
      router.push('/admin');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden" style={{ background: '#080808' }}>
      <div className="animated-bg"><div className="orb-3" /></div>
      <div className="noise-overlay" />
      <div className="grid-bg" />
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-sm"
      >
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
            className="mx-auto mb-4 flex flex-col items-center gap-2"
          >
            <img src="/logo-icon.png" alt="White Rose" style={{ width: '56px', height: '56px', objectFit: 'contain' }} />
            <img src="/logo-full.png" alt="وايت روز" style={{ width: '160px', height: 'auto', objectFit: 'contain' }} />
          </motion.div>
          <p className="text-sm" style={{ color: '#555' }}>تسجيل الدخول للوحة التحكم</p>
        </div>
        <div className="p-6 rounded-2xl" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', backdropFilter: 'blur(20px)' }}>
          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <div>
              <label className="block text-xs mb-2" style={{ color: '#666' }}>البريد الإلكتروني</label>
              <input
                type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                placeholder="email@whiterose.sa" required
                className="w-full px-4 py-3 rounded-lg text-sm outline-none transition-all"
                style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', color: '#f5f5f5' }}
                onFocus={(e) => (e.target.style.borderColor = 'rgba(244,63,94,0.5)')}
                onBlur={(e) => (e.target.style.borderColor = 'rgba(255,255,255,0.07)')}
              />
            </div>
            <div>
              <label className="block text-xs mb-2" style={{ color: '#666' }}>كلمة المرور</label>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••" required
                  className="w-full px-4 py-3 rounded-lg text-sm outline-none transition-all"
                  style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', color: '#f5f5f5', paddingLeft: '44px' }}
                  onFocus={(e) => (e.target.style.borderColor = 'rgba(244,63,94,0.5)')}
                  onBlur={(e) => (e.target.style.borderColor = 'rgba(255,255,255,0.07)')}
                />
                <button type="button" onClick={() => setShowPass(!showPass)}
                  className="absolute left-3 top-1/2 -translate-y-1/2 transition-colors hover:text-white"
                  style={{ color: '#555' }}>
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
            {error && (
              <motion.div initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }}
                className="text-xs py-2.5 px-3 rounded-lg"
                style={{ background: 'rgba(244,63,94,0.1)', color: '#fb7185', border: '1px solid rgba(244,63,94,0.2)' }}>
                {error}
              </motion.div>
            )}
            <button type="submit" disabled={loading} className="btn-primary justify-center text-sm mt-1" style={{ opacity: loading ? 0.7 : 1 }}>
              {loading ? 'جاري الدخول...' : 'تسجيل الدخول'}
              {!loading && <ArrowRight size={15} />}
            </button>
          </form>
        </div>
        <div className="text-center mt-5">
          <a href="/" className="text-xs transition-colors hover:text-white" style={{ color: '#333' }}>← العودة للموقع</a>
        </div>
      </motion.div>
    </div>
  );
}
