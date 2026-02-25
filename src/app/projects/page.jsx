'use client';

import React, { useState, useRef } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  Layers,
  Terminal,
  ArrowLeft,
  ArrowUpRight,
  FolderOpen,
} from 'lucide-react';

// --- MOCK DATA PROJECTS ---
const projectsData = [
  {
    id: 1,
    title: 'Pandai LMS',
    category: 'Web App',
    desc: 'AI-based Learning Management System interaktif untuk siswa SMA dengan fitur tracking performa.',
    img: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 2,
    title: 'Notery',
    category: 'Platform',
    desc: 'Platform komunitas inovatif untuk jual-beli ringkasan mata kuliah khusus mahasiswa Telkom University.',
    img: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 3,
    title: 'C-Learn',
    category: 'Internal Tool',
    desc: 'Platform e-learning eksklusif internal untuk kolaborasi materi dan tracking progress asisten lab.',
    img: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 4,
    title: 'Cyclefy',
    category: 'Web App',
    desc: 'Sistem manajemen dan pelacakan modern yang dirancang khusus untuk ekosistem bersepeda.',
    img: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 5,
    title: 'Sore Coffee',
    category: 'UI/UX',
    desc: 'Desain antarmuka website company profile bergaya modern minimalis yang terinspirasi dari Fore Coffee.',
    img: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 6,
    title: 'Virtual Lab AI',
    category: 'Web App',
    desc: 'Integrasi AI pada virtual lab untuk siswa SMK jurusan Analisis Kimia dengan rekomendasi karir.',
    img: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=800&auto=format&fit=crop',
  },
];

const categories = [
  'All',
  'Web App',
  'Platform',
  'UI/UX',
  'Internal Tool',
  'Mobile App',
];

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });
  const headerY = useTransform(scrollYProgress, [0, 0.3], ['0%', '50%']);
  const headerOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  const filteredProjects =
    activeCategory === 'All'
      ? projectsData
      : projectsData.filter((p) => p.category === activeCategory);

  return (
    <div
      ref={containerRef}
      className='min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-[#f08519] selection:text-white overflow-x-hidden relative pb-32'
    >
      <div className="fixed inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none mix-blend-overlay z-0"></div>
      <div className='fixed top-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-[#f08519] rounded-full blur-[150px] opacity-10 mix-blend-screen pointer-events-none z-0'></div>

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

      <main className='relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-12 md:pt-20'>
        <motion.div
          style={{ y: headerY, opacity: headerOpacity }}
          className='text-center mb-16 md:mb-24'
        >
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className='inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/5 border border-white/10 text-[#f08519] font-bold text-xs uppercase tracking-widest mb-6 backdrop-blur-md'
          >
            <FolderOpen className='w-4 h-4' /> Showcase
          </motion.div>
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className='text-5xl md:text-7xl font-black tracking-tighter mb-6'
          >
            Our{' '}
            <span className='text-transparent bg-clip-text bg-gradient-to-r from-[#f08519] to-orange-400'>
              Masterpieces.
            </span>
          </motion.h1>
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className='text-slate-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed'
          >
            Eksplorasi karya terbaik hasil kolaborasi lintas divisi. Dari
            sekadar ide hingga menjadi solusi nyata.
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

        <motion.div
          layout
          className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'
        >
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className='group cursor-pointer flex flex-col'
              >
                <div className='w-full aspect-[4/3] bg-white/5 rounded-[2rem] mb-6 overflow-hidden relative border border-white/10 group-hover:border-[#f08519]/50 transition-all duration-500 shadow-lg'>
                  <div className='absolute inset-0 bg-[#f08519] mix-blend-overlay opacity-0 group-hover:opacity-40 transition-opacity duration-500 z-10' />
                  <img
                    src={project.img}
                    alt={project.title}
                    className='w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-transform duration-700'
                  />
                  <div className='absolute top-5 left-5 z-20 bg-black/60 backdrop-blur-md px-4 py-2 rounded-full text-xs font-bold text-white border border-white/10'>
                    {project.category}
                  </div>
                  <div className='absolute bottom-5 right-5 z-20 bg-[#f08519] p-3 rounded-full translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 shadow-[0_0_20px_rgba(240,133,25,0.5)]'>
                    <ArrowUpRight className='w-5 h-5 text-white' />
                  </div>
                </div>
                <h3 className='text-3xl font-bold mb-3 group-hover:text-[#f08519] transition-colors'>
                  {project.title}
                </h3>
                <p className='text-slate-400 text-base leading-relaxed'>
                  {project.desc}
                </p>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
          <div className='text-center py-20 text-slate-500'>
            <Terminal className='w-12 h-12 mx-auto mb-4 opacity-50' />
            <p>Belum ada project di kategori ini.</p>
          </div>
        )}
      </main>
    </div>
  );
}
