'use client';

import React, { useState, useRef } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from 'framer-motion';
import { Layers, Terminal, ArrowLeft, ArrowUpRight, Radio } from 'lucide-react';

// --- MOCK DATA NEWS ---
const newsData = [
  {
    id: 1,
    title: 'Persiapan Final DINACOM di UDINUS Semarang',
    category: 'Competition',
    date: 'Jan 24, 2026',
    desc: 'Tim perwakilan Chevalier Lab berhasil melaju ke babak final DINACOM. Mohon doa dan dukungan untuk presentasi di Semarang pada akhir bulan ini.',
    img: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 2,
    title: 'Presentasi Final ZTE Indonesia Business Plan',
    category: 'Achievement',
    date: 'Oct 19, 2025',
    desc: 'Membawa inovasi startup di kancah nasional, tim Chevalier Lab sukses melakukan presentasi final bersama para eksekutif ZTE Nubia.',
    img: 'https://images.unsplash.com/photo-1556761175-5973dc0f32b7?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 3,
    title: 'Open Recruitment Asisten Chevalier Lab',
    category: 'Announcement',
    date: 'Aug 10, 2025',
    desc: 'Pendaftaran asisten lab batch terbaru telah resmi dibuka. Siapkan portofoliomu dan jadilah bagian dari Software Artist Studio.',
    img: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 4,
    title: 'Workshop Internal: Mastering Next.js 15',
    category: 'Event',
    date: 'Jul 05, 2025',
    desc: 'Sesi sharing knowledge rutin bulanan membahas fitur-fitur terbaru App Router dan Server Actions di Next.js.',
    img: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=800&auto=format&fit=crop',
  },
];

const categories = [
  'All',
  'Achievement',
  'Competition',
  'Event',
  'Announcement',
];

export default function RadarPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });
  const headerY = useTransform(scrollYProgress, [0, 0.3], ['0%', '50%']);
  const headerOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  const filteredNews =
    activeCategory === 'All'
      ? newsData
      : newsData.filter((n) => n.category === activeCategory);

  return (
    <div
      ref={containerRef}
      className='min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-[#f08519] selection:text-white overflow-x-hidden relative pb-32'
    >
      <div className="fixed inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none mix-blend-overlay z-0"></div>
      <div className='fixed top-[-10%] right-[-10%] w-[40vw] h-[40vw] bg-[#f08519] rounded-full blur-[150px] opacity-10 mix-blend-screen pointer-events-none z-0'></div>

      <nav className='relative z-50 flex items-center justify-between px-4 sm:px-6 py-6 max-w-7xl mx-auto border-b border-white/10'>
        <a
          href='/'
          className='flex items-center gap-2 font-black text-xl tracking-tighter hover:opacity-80 transition-opacity'
        >
          <Layers className='w-6 h-6 text-[#f08519]' />
          <span className='hidden sm:inline'>CHEVALIER LAB</span>
        </a>
        <a
          href='/'
          className='flex items-center gap-2 text-sm font-bold text-slate-400 hover:text-white transition-colors bg-white/5 px-4 py-2 rounded-full border border-white/10'
        >
          <ArrowLeft className='w-4 h-4' /> Back to Home
        </a>
      </nav>

      <main className='relative z-10 max-w-5xl mx-auto px-4 sm:px-6 pt-12 md:pt-20'>
        <motion.div
          style={{ y: headerY, opacity: headerOpacity }}
          className='text-center mb-16 md:mb-24'
        >
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className='inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/5 border border-white/10 text-[#f08519] font-bold text-xs uppercase tracking-widest mb-6 backdrop-blur-md'
          >
            <Radio className='w-4 h-4' /> News & Updates
          </motion.div>
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className='text-5xl md:text-7xl font-black tracking-tighter mb-6'
          >
            Lab's{' '}
            <span className='text-transparent bg-clip-text bg-gradient-to-r from-[#f08519] to-orange-400'>
              Radar.
            </span>
          </motion.h1>
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className='text-slate-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed'
          >
            Kabar terbaru, pencapaian tim, dan event internal langsung dari
            dapur Chevalier Lab.
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className='flex justify-start md:justify-center mb-12 overflow-x-auto pb-4 hide-scrollbar sticky top-4 z-40'
        >
          <div className='bg-[#0a0a0a]/80 p-1.5 rounded-full border border-white/10 flex backdrop-blur-xl w-max shadow-2xl'>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 md:px-8 py-2.5 rounded-full font-bold text-xs md:text-sm transition-all duration-300 whitespace-nowrap ${activeCategory === cat ? 'bg-[#f08519] text-white shadow-[0_0_20px_rgba(240,133,25,0.4)]' : 'text-slate-500 hover:text-white hover:bg-white/5'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div layout className='space-y-6'>
          <AnimatePresence>
            {filteredNews.map((news) => (
              <motion.div
                key={news.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className='group flex flex-col md:flex-row gap-6 bg-white/5 border border-white/10 hover:border-[#f08519]/50 rounded-[2rem] p-6 transition-all duration-500 hover:shadow-lg cursor-pointer hover:-translate-y-1'
              >
                <div className='w-full md:w-1/3 aspect-video md:aspect-square lg:aspect-video rounded-2xl overflow-hidden relative shrink-0'>
                  <img
                    src={news.img}
                    alt={news.title}
                    className='absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-transform duration-700'
                  />
                  <div className='absolute top-4 left-4 inline-block px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md text-[#f08519] text-[10px] font-bold tracking-wider uppercase border border-white/10 z-10'>
                    {news.category}
                  </div>
                </div>

                <div className='flex flex-col justify-center flex-grow py-2'>
                  <div className='flex justify-between items-start mb-3 gap-4'>
                    <h3 className='text-2xl md:text-3xl font-bold leading-tight group-hover:text-[#f08519] transition-colors'>
                      {news.title}
                    </h3>
                    <div className='bg-white/5 p-3 rounded-full group-hover:bg-[#f08519] transition-colors shrink-0'>
                      <ArrowUpRight className='text-slate-400 group-hover:text-white w-5 h-5 transition-colors' />
                    </div>
                  </div>
                  <p className='text-slate-400 text-base leading-relaxed mb-6 line-clamp-2 md:line-clamp-none'>
                    {news.desc}
                  </p>
                  <p className='text-[#f08519] text-sm font-bold mt-auto tracking-widest uppercase'>
                    {news.date}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredNews.length === 0 && (
          <div className='text-center py-20 text-slate-500'>
            <Terminal className='w-12 h-12 mx-auto mb-4 opacity-50' />
            <p>Belum ada kabar di radar untuk kategori ini.</p>
          </div>
        )}
      </main>
    </div>
  );
}
