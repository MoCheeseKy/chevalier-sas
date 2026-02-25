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
  Instagram,
  Linkedin,
  ArrowLeft,
  Users,
  Crown,
} from 'lucide-react';

// --- MOCK DATA ASLAB (Total 15+ Orang Dummy untuk contoh) ---
const aslabData = [
  // Coordinators / Core
  {
    id: 1,
    name: 'Joan Orlando Purba',
    nickname: 'Joan',
    role: 'Coordinator',
    category: 'Core',
    program: 'S1 Rekayasa Perangkat Lunak',
    img: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=600&auto=format&fit=crop',
  },
  {
    id: 2,
    name: 'Diana Rose',
    nickname: 'Diana',
    role: 'Co-Coordinator',
    category: 'Core',
    program: 'S1 Informatika',
    img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop',
  },

  // Web Dev
  {
    id: 3,
    name: 'Jane Smith',
    nickname: 'Jane',
    role: 'Web Dev',
    category: 'Web Dev',
    program: 'S1 Rekayasa Perangkat Lunak',
    img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=600&auto=format&fit=crop',
  },
  {
    id: 4,
    name: 'Alex Rahman',
    nickname: 'Alex',
    role: 'Web Dev',
    category: 'Web Dev',
    program: 'S1 Informatika',
    img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600&auto=format&fit=crop',
  },
  {
    id: 5,
    name: 'David Chen',
    nickname: 'David',
    role: 'Web Dev',
    category: 'Web Dev',
    program: 'S1 Sistem Informasi',
    img: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=600&auto=format&fit=crop',
  },

  // UI/UX
  {
    id: 6,
    name: 'Leo Pratama',
    nickname: 'Leo',
    role: 'UI/UX',
    category: 'UI/UX',
    program: 'S1 Desain Komunikasi Visual',
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop',
  },
  {
    id: 7,
    name: 'Nadia Putri',
    nickname: 'Nadia',
    role: 'UI/UX',
    category: 'UI/UX',
    program: 'S1 Rekayasa Perangkat Lunak',
    img: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=600&auto=format&fit=crop',
  },

  // Startup
  {
    id: 8,
    name: 'Budi Santoso',
    nickname: 'Budi',
    role: 'Startup',
    category: 'Startup',
    program: 'S1 Bisnis Digital',
    img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=600&auto=format&fit=crop',
  },
  {
    id: 9,
    name: 'Siti Aminah',
    nickname: 'Siti',
    role: 'Startup',
    category: 'Startup',
    program: 'S1 Rekayasa Perangkat Lunak',
    img: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=600&auto=format&fit=crop',
  },

  // Android Dev
  {
    id: 10,
    name: 'Reza Pahlevi',
    nickname: 'Reza',
    role: 'Android Dev',
    category: 'Android Dev',
    program: 'S1 Informatika',
    img: 'https://images.unsplash.com/photo-1488161628813-04466f872507?q=80&w=600&auto=format&fit=crop',
  },
  {
    id: 11,
    name: 'Kirana Maharani',
    nickname: 'Kirana',
    role: 'Android Dev',
    category: 'Android Dev',
    program: 'S1 Rekayasa Perangkat Lunak',
    img: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&w=600&auto=format&fit=crop',
  },

  // Game Dev
  {
    id: 12,
    name: 'Kevin Wijaya',
    nickname: 'Kevin',
    role: 'Game Dev',
    category: 'Game Dev',
    program: 'S1 Informatika',
    img: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?q=80&w=600&auto=format&fit=crop',
  },
  {
    id: 13,
    name: 'Sarah W.',
    nickname: 'Sarah',
    role: 'Game Dev',
    category: 'Game Dev',
    program: 'S1 Rekayasa Perangkat Lunak',
    img: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=600&auto=format&fit=crop',
  },
];

// Daftar Kategori Filter
const categories = [
  'All',
  'Core',
  'Web Dev',
  'UI/UX',
  'Startup',
  'Android Dev',
  'Game Dev',
];

export default function TeamPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const headerY = useTransform(scrollYProgress, [0, 0.3], ['0%', '50%']);
  const headerOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  // Filter Data Aslab
  const filteredAslab =
    activeCategory === 'All'
      ? aslabData
      : aslabData.filter((person) => person.category === activeCategory);

  return (
    <div
      ref={containerRef}
      className='min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-[#f08519] selection:text-white overflow-x-hidden relative pb-32'
    >
      {/* NOISE BACKGROUND & ORBS */}
      <div className="fixed inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none mix-blend-overlay z-0"></div>
      <div className='fixed top-[-10%] right-[-10%] w-[40vw] h-[40vw] bg-[#f08519] rounded-full blur-[150px] opacity-10 mix-blend-screen pointer-events-none z-0'></div>

      {/* NAVBAR */}
      <nav className='relative z-50 flex items-center justify-between px-4 sm:px-6 py-6 max-w-7xl mx-auto border-b border-white/10'>
        <a
          href='/'
          className='flex items-center gap-2 font-black text-xl tracking-tighter cursor-pointer hover:opacity-80 transition-opacity'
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
        {/* HEADER SECTION DYNAMIC DENGAN PARALLAX */}
        <motion.div
          style={{ y: headerY, opacity: headerOpacity }}
          className='text-center mb-16 md:mb-24'
        >
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className='inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/5 border border-white/10 text-[#f08519] font-bold text-xs uppercase tracking-widest mb-6 backdrop-blur-md'
          >
            <Users className='w-4 h-4' /> The Masterminds
          </motion.div>
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className='text-5xl md:text-7xl font-black tracking-tighter mb-6'
          >
            Meet Our{' '}
            <span className='text-transparent bg-clip-text bg-gradient-to-r from-[#f08519] to-orange-400'>
              Squad.
            </span>
          </motion.h1>
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className='text-slate-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed'
          >
            Lebih dari 20+ asisten berbakat yang siap membimbing dan
            berkolaborasi menciptakan inovasi masa depan.
          </motion.p>
        </motion.div>

        {/* FILTER CATEGORIES */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className='flex justify-start md:justify-center mb-12 overflow-x-auto pb-4 hide-scrollbar sticky top-4 z-40'
        >
          <div className='bg-[#0a0a0a]/80 p-1.5 rounded-full border border-white/10 flex backdrop-blur-xl w-max shadow-2xl'>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 md:px-8 py-2.5 rounded-full font-bold text-xs md:text-sm transition-all duration-300 whitespace-nowrap ${
                  activeCategory === category
                    ? 'bg-[#f08519] text-white shadow-[0_0_20px_rgba(240,133,25,0.4)]'
                    : 'text-slate-500 hover:text-white hover:bg-white/5'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </motion.div>

        {/* GRID ASLAB DENGAN ANIMASI LAYOUT */}
        <motion.div
          layout
          className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6'
        >
          <AnimatePresence>
            {filteredAslab.map((aslab) => {
              const isKoor = aslab.role.includes('Coordinator');

              return (
                <motion.div
                  key={aslab.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                  className='group flex flex-col text-left'
                >
                  <div className='relative rounded-[1.5rem] md:rounded-[2rem] overflow-hidden aspect-[3/4] mb-4 md:mb-5 border border-white/5 group-hover:border-[#f08519]/50 transition-colors shadow-lg bg-white/5'>
                    <img
                      src={aslab.img}
                      alt={aslab.name}
                      className='absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105'
                    />

                    {/* Gradient Overlay */}
                    <div className='absolute bottom-0 w-full h-1/2 bg-gradient-to-t from-[#f08519] via-[#f08519]/60 to-transparent opacity-90 transition-opacity duration-300' />

                    {/* Badge Coordinator */}
                    {isKoor && (
                      <div className='absolute top-4 right-4 bg-gradient-to-r from-[#f08519] to-orange-500 text-white px-3 py-1.5 rounded-full text-[10px] font-black tracking-widest uppercase flex items-center gap-1.5 shadow-[0_0_15px_rgba(240,133,25,0.5)] z-10'>
                        <Crown className='w-3 h-3' /> Core
                      </div>
                    )}

                    {/* Role text */}
                    <span className='absolute bottom-3 right-4 text-white font-semibold text-xs md:text-sm drop-shadow-md'>
                      {aslab.role}
                    </span>

                    {/* Socials Hover */}
                    <div className='absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3 backdrop-blur-[2px]'>
                      <a
                        href='#'
                        className='bg-white/20 p-3 rounded-full hover:bg-white hover:text-[#f08519] text-white transition-all'
                      >
                        <Instagram className='w-5 h-5' />
                      </a>
                      <a
                        href='#'
                        className='bg-white/20 p-3 rounded-full hover:bg-white hover:text-[#f08519] text-white transition-all'
                      >
                        <Linkedin className='w-5 h-5' />
                      </a>
                    </div>
                  </div>

                  {/* Info Aslab */}
                  <h3 className='font-bold text-lg md:text-xl text-white mb-0.5 leading-tight'>
                    {aslab.name}
                  </h3>
                  <p className='text-[#f08519] font-medium text-sm mb-0.5'>
                    {aslab.nickname}
                  </p>
                  <p className='text-slate-500 text-xs md:text-sm font-medium'>
                    {aslab.program}
                  </p>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* EMPTY STATE */}
        {filteredAslab.length === 0 && (
          <div className='text-center py-20 text-slate-500'>
            <Terminal className='w-12 h-12 mx-auto mb-4 opacity-50' />
            <p>Data asisten belum tersedia untuk kategori ini.</p>
          </div>
        )}
      </main>
    </div>
  );
}
