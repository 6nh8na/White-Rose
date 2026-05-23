'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight, Play, Sparkles, Code2, PenTool, Video,
  FileText, ChevronDown, Instagram, Twitter, ExternalLink,
  Menu, X, Check, Star, Zap, Globe, Mail, Phone, MessageSquare
} from 'lucide-react';

// ============================================
// SMOOTH SCROLL (disabled as per checklist)
// ============================================
export function SmoothScroll() {
  return null;
}

// ============================================
// ANIMATED BACKGROUND
// ============================================
function AnimatedBackground() {
  return (
    <>
      <div className="animated-bg">
        <div className="orb-3" />
      </div>
      <div className="noise-overlay" />
      <div className="grid-bg" />
    </>
  );
}

// ============================================
// NAVBAR
// ============================================
function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { href: '#about', label: 'من نحن' },
    { href: '#services', label: 'خدماتنا' },
    { href: '#portfolio', label: 'أعمالنا' },
    { href: '#faq', label: 'الأسئلة' },
    { href: '#contact', label: 'تواصل' },
  ];

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 inset-x-0 z-50"
    >
      <div
        className="mx-4 mt-4 rounded-xl"
        style={{
          background: 'rgba(8,8,8,0.85)',
          backdropFilter: 'blur(24px)',
          border: '1px solid rgba(255,255,255,0.07)',
        }}
      >
        <div className="flex items-center justify-between px-6 py-3.5">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <Image src="/logo-icon.png" alt="White Rose" width={38} height={38} className="object-contain" />
            <Image src="/logo-full.png" alt="وايت روز" width={130} height={44} className="object-contain hidden sm:block" />
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="px-3.5 py-2 text-sm rounded-lg transition-all duration-200 hover:text-white"
                style={{ color: '#888' }}
                onMouseEnter={(e) => {
                  (e.target as HTMLElement).style.background = 'rgba(255,255,255,0.05)';
                  (e.target as HTMLElement).style.color = '#f5f5f5';
                }}
                onMouseLeave={(e) => {
                  (e.target as HTMLElement).style.background = 'transparent';
                  (e.target as HTMLElement).style.color = '#888';
                }}
              >
                {l.label}
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a href="#contact" className="btn-primary text-xs px-4 py-2.5">
              ابدأ مشروعك
              <ArrowRight size={14} />
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-gray-400 hover:text-white transition-colors"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden px-6 pb-4 flex flex-col gap-1"
            style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}
          >
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-2.5 text-sm"
                style={{ color: '#888' }}
              >
                {l.label}
              </a>
            ))}
            <a href="#contact" className="btn-primary text-xs mt-2 justify-center">
              ابدأ مشروعك
            </a>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
}

// ============================================
// HERO SECTION
// ============================================
function HeroSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref });
  const y = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const words = ['الإبداع', 'التصميم', 'المونتاج', 'الهوية'];
  const [wordIdx] = useState(0);

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-24 pb-16 overflow-hidden"
    >
      {/* Glow behind heading */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse, rgba(244,63,94,0.1) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />

      <motion.div style={{ y, opacity }} className="relative z-10 text-center max-w-5xl mx-auto">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full text-xs"
          style={{
            background: 'rgba(244,63,94,0.08)',
            border: '1px solid rgba(244,63,94,0.2)',
            color: '#fb7185',
          }}
        >
          <Sparkles size={12} />
          استوديو مونتاج وتصميم إبداعي
          <span
            className="w-1.5 h-1.5 rounded-full animate-pulse"
            style={{ background: '#f43f5e' }}
          />
        </motion.div>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.8 }}
          className="mb-6 leading-tight"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          <span
            className="block text-5xl md:text-7xl lg:text-8xl font-light"
            style={{ color: '#f5f5f5', letterSpacing: '-0.02em' }}
          >
            نحوّل أفكارك
          </span>
          <span
            className="block text-5xl md:text-7xl lg:text-8xl font-semibold italic mt-1"
            style={{
              background: 'linear-gradient(135deg, #f43f5e 0%, #fb7185 50%, #fda4af 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              letterSpacing: '-0.02em',
            }}
          >
            إلى إبداع
          </span>
        </motion.h1>

        {/* Sub */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-base md:text-lg mb-10 max-w-xl mx-auto leading-relaxed"
          style={{ color: '#888', lineHeight: 1.9 }}
        >
          نصنع هويات بصرية، مقاطع مونتاج احترافية، ومحتوى تسويقي يُحدث أثراً حقيقياً.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-3 justify-center items-center"
        >
          <a href="#portfolio" className="btn-primary text-sm">
            <Play size={15} fill="white" />
            شاهد أعمالنا
          </a>
          <a href="#contact" className="btn-secondary text-sm">
            ابدأ مشروعك الآن
            <ArrowRight size={15} />
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="flex flex-wrap gap-8 justify-center mt-16"
        >
          {[
            { num: '50+', label: 'مشروع منجز' },
            { num: '30+', label: 'عميل راضٍ' },
            { num: '3', label: 'سنوات خبرة' },
            { num: '100%', label: 'جودة مضمونة' },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <div
                className="text-2xl md:text-3xl font-bold mb-1"
                style={{ fontFamily: 'var(--font-display)', color: '#f5f5f5' }}
              >
                {s.num}
              </div>
              <div className="text-xs" style={{ color: '#555' }}>
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{ color: '#333' }}
      >
        <span className="text-xs tracking-widest uppercase">scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <ChevronDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  );
}

// ============================================
// ABOUT SECTION
// ============================================
function AboutSection() {
  const values = [
    { icon: Zap, title: 'الإبداع أولاً', desc: 'نؤمن أن الإبداع هو جوهر كل عمل ناجح' },
    { icon: Star, title: 'الجودة دائماً', desc: 'لا تسوية في الجودة، كل تفصيل يهم' },
    { icon: Globe, title: 'فهم عميق', desc: 'نفهم احتياجاتك قبل أن نبدأ التنفيذ' },
  ];

  return (
    <section id="about" className="py-28 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div
              className="text-xs font-medium tracking-widest uppercase mb-4"
              style={{ color: '#f43f5e' }}
            >
              من نحن
            </div>
            <h2
              className="text-4xl md:text-5xl font-light mb-6 leading-tight"
              style={{ fontFamily: 'var(--font-display)', color: '#f5f5f5', letterSpacing: '-0.02em' }}
            >
              استوديو يضع
              <span className="italic"> الإبداع </span>
              في القلب
            </h2>
            <p className="text-sm leading-relaxed mb-6" style={{ color: '#777', lineHeight: 2 }}>
              White Rose Studio هو استوديو مونتاج وتصميم إبداعي متخصص في تحويل الأفكار إلى أعمال
              بصرية جذابة. نقدم خدمات التصميم الجرافيكي، المونتاج الإبداعي، وكتابة المحتوى
              التسويقي باستخدام أحدث الأدوات الاحترافية.
            </p>
            <p className="text-sm leading-relaxed" style={{ color: '#666', lineHeight: 2 }}>
              نؤمن بأن كل مشروع يحمل قصة تستحق أن تُروى بأجمل صورة. لذا نعمل بشغف حقيقي
              ونلتزم بأعلى معايير الجودة في كل ما نقدمه.
            </p>
          </motion.div>

          {/* Values */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex flex-col gap-4"
          >
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                className="glass glass-hover p-5 rounded-xl flex items-start gap-4"
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                  style={{ background: 'rgba(244,63,94,0.1)', border: '1px solid rgba(244,63,94,0.2)' }}
                >
                  <v.icon size={18} style={{ color: '#f43f5e' }} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold mb-1" style={{ color: '#f5f5f5' }}>
                    {v.title}
                  </h3>
                  <p className="text-xs" style={{ color: '#666', lineHeight: 1.8 }}>
                    {v.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ============================================
// SERVICES SECTION
// ============================================
function ServicesSection() {
  const services = [
    {
      icon: PenTool,
      title: 'التصميم الجرافيكي',
      desc: 'هويات بصرية كاملة، شعارات، مطبوعات، ومواد تسويقية تعكس روح علامتك التجارية.',
      features: ['تصميم الهوية البصرية', 'الشعارات والـ Branding', 'منشورات السوشال ميديا', 'المطبوعات والإعلانات'],
    },
    {
      icon: Video,
      title: 'المونتاج الإبداعي',
      desc: 'مونتاج احترافي لمقاطع الفيديو، الريلز، والمحتوى الرقمي بأعلى جودة.',
      features: ['مونتاج الفيديو الإبداعي', 'تعديل الألوان والإضاءة', 'الموشن غرافيك', 'ريلز وتيك توك'],
    },
    {
      icon: FileText,
      title: 'كتابة المحتوى',
      desc: 'محتوى تسويقي إبداعي يتحدث بلسان علامتك ويصل لجمهورك بالطريقة الصحيحة.',
      features: ['كتابة السكريبت', 'كابشن السوشال ميديا', 'المحتوى التسويقي', 'قصص العلامة التجارية'],
    },
  ];

  return (
    <section id="services" className="py-28 px-6 relative">
      {/* Section glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(244,63,94,0.04) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-6xl mx-auto relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="text-xs font-medium tracking-widest uppercase mb-4" style={{ color: '#f43f5e' }}>
            خدماتنا
          </div>
          <h2
            className="text-4xl md:text-5xl font-light"
            style={{ fontFamily: 'var(--font-display)', color: '#f5f5f5', letterSpacing: '-0.02em' }}
          >
            ماذا نقدم لك؟
          </h2>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="glass glass-hover rounded-2xl p-6 group"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110"
                style={{
                  background: 'rgba(244,63,94,0.08)',
                  border: '1px solid rgba(244,63,94,0.15)',
                }}
              >
                <s.icon size={22} style={{ color: '#f43f5e' }} />
              </div>

              <h3
                className="text-lg font-semibold mb-3"
                style={{ fontFamily: 'var(--font-display)', color: '#f5f5f5' }}
              >
                {s.title}
              </h3>

              <p className="text-sm mb-5" style={{ color: '#666', lineHeight: 1.9 }}>
                {s.desc}
              </p>

              <ul className="flex flex-col gap-2">
                {s.features.map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-xs" style={{ color: '#888' }}>
                    <Check size={12} style={{ color: '#f43f5e', flexShrink: 0 }} />
                    {f}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================
// PORTFOLIO SECTION
// ============================================
function PortfolioSection() {
  const items = [
    { title: 'Brand Identity', client: 'TechStart', cat: 'تصميم', color: '#1a1a2e' },
    { title: 'Social Campaign', client: 'مطعم محلي', cat: 'محتوى', color: '#0d1b2a' },
    { title: 'Product Video', client: 'متجر إلكتروني', cat: 'مونتاج', color: '#1a0a0f' },
    { title: 'Visual Identity', client: 'Fashion Brand', cat: 'تصميم', color: '#0a1a0a' },
    { title: 'Motion Reel', client: 'Content Creator', cat: 'مونتاج', color: '#1a1500' },
    { title: 'Marketing Kit', client: 'Startup', cat: 'محتوى', color: '#15001a' },
  ];

  return (
    <section id="portfolio" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6"
        >
          <div>
            <div className="text-xs font-medium tracking-widest uppercase mb-4" style={{ color: '#f43f5e' }}>
              أعمالنا
            </div>
            <h2
              className="text-4xl md:text-5xl font-light"
              style={{ fontFamily: 'var(--font-display)', color: '#f5f5f5', letterSpacing: '-0.02em' }}
            >
              البورتفوليو
            </h2>
          </div>
          <Link
            href="/portfolio"
            className="btn-secondary text-sm self-start md:self-auto"
          >
            عرض الكل
            <ExternalLink size={14} />
          </Link>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="group relative rounded-xl overflow-hidden cursor-pointer"
              style={{ aspectRatio: '4/3', background: item.color, border: '1px solid rgba(255,255,255,0.05)' }}
              whileHover={{ scale: 1.02 }}
            >
              {/* Placeholder visual */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div
                  className="w-16 h-16 rounded-full opacity-20"
                  style={{
                    background: 'radial-gradient(circle, rgba(244,63,94,0.8), transparent)',
                  }}
                />
              </div>

              {/* Overlay */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-5"
                style={{ background: 'linear-gradient(to top, rgba(8,8,8,0.95) 0%, transparent 100%)' }}
              >
                <span className="text-xs mb-1.5 px-2 py-0.5 rounded-full self-start"
                  style={{ background: 'rgba(244,63,94,0.2)', color: '#fb7185' }}>
                  {item.cat}
                </span>
                <h3 className="text-base font-semibold" style={{ color: '#f5f5f5' }}>{item.title}</h3>
                <p className="text-xs mt-0.5" style={{ color: '#888' }}>{item.client}</p>
              </div>

              {/* Category badge always visible */}
              <div className="absolute top-3 right-3">
                <span className="text-xs px-2 py-1 rounded-full"
                  style={{ background: 'rgba(0,0,0,0.5)', color: '#888', backdropFilter: 'blur(8px)' }}>
                  {item.cat}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Coming soon note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-xs mt-8"
          style={{ color: '#444' }}
        >
          * يتم تحديث البورتفوليو بأعمال جديدة باستمرار
        </motion.p>
      </div>
    </section>
  );
}

// ============================================
// FAQ SECTION
// ============================================
function FAQSection() {
  const [open, setOpen] = useState<number | null>(null);

  const faqs = [
    {
      q: 'ما هي الخدمات التي تقدمها White Rose؟',
      a: 'نقدم التصميم الجرافيكي، المونتاج الإبداعي، وكتابة المحتوى التسويقي. كل خدمة مصممة لتلبية احتياجاتك الرقمية بأعلى جودة.',
    },
    {
      q: 'كيف أبدأ مشروعي مع الاستوديو؟',
      a: 'تواصل معنا عبر نموذج التواصل أو السوشال ميديا. فريقنا سيتواصل معك خلال يوم عمل لمناقشة التفاصيل والبدء.',
    },
    {
      q: 'ما هي مدة تنفيذ المشاريع؟',
      a: 'تختلف المدة حسب نوع المشروع وحجمه. التصاميم تأخذ ٣-٧ أيام، المونتاج ٢-٥ أيام، والمشاريع الكبيرة يتم الاتفاق على مدتها مسبقاً.',
    },
    {
      q: 'هل يمكن طلب تعديلات بعد التسليم؟',
      a: 'نعم، نتيح عدداً من التعديلات المتفق عليها قبل بدء المشروع. هدفنا رضاك التام عن النتيجة النهائية.',
    },
    {
      q: 'كيف تتحدد أسعار المشاريع؟',
      a: 'الأسعار تعتمد على نوع الخدمة، حجم المشروع، والمتطلبات. بعد مراجعة احتياجاتك نرسل لك عرضاً واضحاً ومفصلاً.',
    },
    {
      q: 'هل تعملون مع عملاء خارج المملكة؟',
      a: 'نعم، نعمل مع عملاء من كافة أنحاء العالم العربي. التواصل يتم عبر الإنترنت بشكل كامل.',
    },
  ];

  return (
    <section id="faq" className="py-28 px-6">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <div className="text-xs font-medium tracking-widest uppercase mb-4" style={{ color: '#f43f5e' }}>
            الأسئلة الشائعة
          </div>
          <h2
            className="text-4xl md:text-5xl font-light"
            style={{ fontFamily: 'var(--font-display)', color: '#f5f5f5', letterSpacing: '-0.02em' }}
          >
            لديك سؤال؟
          </h2>
        </motion.div>

        <div className="flex flex-col gap-2">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="rounded-xl overflow-hidden"
              style={{ border: '1px solid rgba(255,255,255,0.06)', background: '#0d0d0d' }}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-4 text-right"
              >
                <span className="text-sm font-medium" style={{ color: open === i ? '#f5f5f5' : '#aaa' }}>
                  {faq.q}
                </span>
                <ChevronDown
                  size={16}
                  style={{
                    color: '#555',
                    transform: open === i ? 'rotate(180deg)' : 'rotate(0)',
                    transition: 'transform 0.2s',
                    flexShrink: 0,
                    marginRight: '12px',
                  }}
                />
              </button>

              {open === i && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="px-6 pb-5"
                >
                  <p className="text-sm" style={{ color: '#666', lineHeight: 1.9 }}>
                    {faq.a}
                  </p>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================
// CONTACT SECTION
// ============================================
function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.MouseEvent) => {
    e.preventDefault();
    setLoading(true);
    // Will integrate with Supabase
    await new Promise((r) => setTimeout(r, 1200));
    setSent(true);
    setLoading(false);
  };

  return (
    <section id="contact" className="py-28 px-6 relative">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 50% 40% at 50% 100%, rgba(244,63,94,0.05) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-5xl mx-auto relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <div className="text-xs font-medium tracking-widest uppercase mb-4" style={{ color: '#f43f5e' }}>
            تواصل معنا
          </div>
          <h2
            className="text-4xl md:text-5xl font-light mb-4"
            style={{ fontFamily: 'var(--font-display)', color: '#f5f5f5', letterSpacing: '-0.02em' }}
          >
            لنبدأ مشروعك
          </h2>
          <p className="text-sm" style={{ color: '#666' }}>
            نرد خلال ١-٢ يوم عمل
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 flex flex-col gap-4"
          >
            {[
              { icon: Mail, label: 'البريد الإلكتروني', val: 'hello@whiterose.sa' },
              { icon: Instagram, label: 'إنستغرام', val: '@whiterose_team' },
              { icon: Twitter, label: 'تويتر/إكس', val: '@whiterose_team' },
            ].map((c) => (
              <div
                key={c.label}
                className="glass rounded-xl p-5 flex items-start gap-4"
              >
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                  style={{ background: 'rgba(244,63,94,0.08)' }}
                >
                  <c.icon size={16} style={{ color: '#f43f5e' }} />
                </div>
                <div>
                  <p className="text-xs mb-0.5" style={{ color: '#555' }}>{c.label}</p>
                  <p className="text-sm" style={{ color: '#ddd' }}>{c.val}</p>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-3 glass rounded-2xl p-7"
          >
            {sent ? (
              <div className="flex flex-col items-center justify-center h-full py-12 gap-4">
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center"
                  style={{ background: 'rgba(244,63,94,0.1)', border: '1px solid rgba(244,63,94,0.3)' }}
                >
                  <Check size={24} style={{ color: '#f43f5e' }} />
                </div>
                <h3 className="text-xl font-semibold" style={{ fontFamily: 'var(--font-display)', color: '#f5f5f5' }}>
                  تم الإرسال!
                </h3>
                <p className="text-sm text-center" style={{ color: '#666' }}>
                  سنتواصل معك قريباً
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { key: 'name', label: 'الاسم', placeholder: 'اسمك الكريم', type: 'text' },
                    { key: 'email', label: 'البريد الإلكتروني', placeholder: 'email@example.com', type: 'email' },
                  ].map((f) => (
                    <div key={f.key}>
                      <label className="block text-xs mb-2" style={{ color: '#666' }}>{f.label}</label>
                      <input
                        type={f.type}
                        placeholder={f.placeholder}
                        value={form[f.key as keyof typeof form]}
                        onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg text-sm outline-none transition-all"
                        style={{
                          background: 'rgba(255,255,255,0.03)',
                          border: '1px solid rgba(255,255,255,0.07)',
                          color: '#f5f5f5',
                        }}
                        onFocus={(e) => e.target.style.borderColor = 'rgba(244,63,94,0.4)'}
                        onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.07)'}
                      />
                    </div>
                  ))}
                </div>

                <div>
                  <label className="block text-xs mb-2" style={{ color: '#666' }}>رقم الجوال</label>
                  <input
                    type="tel"
                    placeholder="+966 5X XXX XXXX"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg text-sm outline-none"
                    style={{
                      background: 'rgba(255,255,255,0.03)',
                      border: '1px solid rgba(255,255,255,0.07)',
                      color: '#f5f5f5',
                    }}
                    onFocus={(e) => e.target.style.borderColor = 'rgba(244,63,94,0.4)'}
                    onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.07)'}
                  />
                </div>

                <div>
                  <label className="block text-xs mb-2" style={{ color: '#666' }}>رسالتك</label>
                  <textarea
                    rows={4}
                    placeholder="أخبرنا عن مشروعك..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg text-sm outline-none resize-none"
                    style={{
                      background: 'rgba(255,255,255,0.03)',
                      border: '1px solid rgba(255,255,255,0.07)',
                      color: '#f5f5f5',
                    }}
                    onFocus={(e) => e.target.style.borderColor = 'rgba(244,63,94,0.4)'}
                    onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.07)'}
                  />
                </div>

                <button
                  onClick={handleSubmit}
                  disabled={loading}
                  className="btn-primary justify-center text-sm"
                  style={{ opacity: loading ? 0.7 : 1 }}
                >
                  {loading ? 'جاري الإرسال...' : 'إرسال الرسالة'}
                  {!loading && <ArrowRight size={15} />}
                </button>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ============================================
// FOOTER
// ============================================
function Footer() {
  return (
    <footer className="px-6 pb-8" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
      <div className="max-w-6xl mx-auto pt-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          {/* Logo & desc */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Image src="/logo-icon.png" alt="White Rose" width={36} height={36} className="object-contain" />
              <Image src="/logo-full.png" alt="وايت روز" width={120} height={40} className="object-contain" />
            </div>
            <p className="text-xs max-w-xs" style={{ color: '#444', lineHeight: 1.8 }}>
              استوديو مونتاج وتصميم إبداعي — نصنع أعمالاً تروي قصتك
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-wrap gap-6">
            {['من نحن', 'خدماتنا', 'أعمالنا', 'تواصل'].map((l) => (
              <a key={l} href="#" className="text-xs transition-colors hover:text-white" style={{ color: '#444' }}>
                {l}
              </a>
            ))}
          </div>

          {/* Social */}
          <div className="flex items-center gap-3">
            {[
              { href: 'https://instagram.com/whiterose_team', label: 'Instagram' },
              { href: 'https://x.com/whiterose_team', label: 'X / Twitter' },
              { href: 'https://tiktok.com/@whiterose_team', label: 'TikTok' },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg flex items-center justify-center text-xs transition-all hover:text-white"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  color: '#555',
                }}
                title={s.label}
              >
                {s.label[0]}
              </a>
            ))}
          </div>
        </div>

        <div
          className="mt-10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ borderTop: '1px solid rgba(255,255,255,0.04)' }}
        >
          <p className="text-xs" style={{ color: '#333' }}>
            © {new Date().getFullYear()} White Rose Studio. جميع الحقوق محفوظة.
          </p>
          <Link href="/login" className="text-xs transition-colors hover:text-white" style={{ color: '#222' }}>
            لوحة التحكم
          </Link>
        </div>
      </div>
    </footer>
  );
}

// ============================================
// MAIN PAGE
// ============================================
export default function HomePage() {
  return (
    <>
      <AnimatedBackground />
      <div className="relative z-10">
        <Navbar />
        <main>
          <HeroSection />
          <AboutSection />
          <ServicesSection />
          <PortfolioSection />
          <FAQSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </>
  );
}
