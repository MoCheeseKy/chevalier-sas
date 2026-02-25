'use client';

import React, { useState, use } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Layers,
  Terminal,
  PlayCircle,
  ChevronDown,
  MonitorSmartphone,
  Figma,
  Code2,
  Smartphone,
  Gamepad2,
  Lock,
  ArrowLeft,
  Crown,
  User,
} from 'lucide-react';

// --- MOCK DATA KURIKULUM ---
const curriculumData = {
  'startup': {
    title: 'Startup',
    icon: <MonitorSmartphone className='w-6 h-6 text-[#f08519]' />,
    desc: 'Pelajari cara memvalidasi ide bisnis dan membangun MVP (Minimum Viable Product) yang tepat sasaran.',
    mentors: [
      {
        name: 'Joan Orlando',
        nickname: 'Joan',
        role: 'Coordinator',
        img: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=600&auto=format&fit=crop',
      },
      {
        name: 'Budi Santoso',
        nickname: 'Budi',
        role: 'Mentor',
        img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop',
      },
    ],
    weeks: Array.from({ length: 12 }, (_, i) => ({
      week: i + 1,
      title:
        i === 0
          ? 'Ideation & Design Thinking'
          : i === 1
            ? 'Market Validation'
            : `Materi Startup Minggu ke-${i + 1}`,
      desc: 'Materi eksklusif untuk memahami lanskap bisnis digital modern.',
      videos:
        i % 2 === 0
          ? [
              'https://images.unsplash.com/photo-1556761175-5973dc0f32b7?q=80&w=800&auto=format&fit=crop',
            ]
          : [
              'https://images.unsplash.com/photo-1556761175-5973dc0f32b7?q=80&w=800&auto=format&fit=crop',
              'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=800&auto=format&fit=crop',
            ],
    })),
  },
  'web-dev': {
    title: 'Web Development',
    icon: <Code2 className='w-6 h-6 text-[#f08519]' />,
    desc: 'Kuasai ekosistem web modern dari antarmuka interaktif hingga arsitektur server yang tangguh.',
    hasSubDivisions: true, // Flag Web Dev punya sub divisi
    subDivisions: {
      'Frontend': {
        // Mentor KHUSUS Frontend
        mentors: [
          {
            name: 'Jane Smith',
            nickname: 'Jane',
            role: 'Coordinator',
            img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=600&auto=format&fit=crop',
          },
          {
            name: 'Alex Rahman',
            nickname: 'Alex',
            role: 'Mentor',
            img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600&auto=format&fit=crop',
          },
        ],
        weeks: Array.from({ length: 12 }, (_, i) => ({
          week: i + 1,
          title:
            i === 0
              ? 'HTML5, CSS3 & Accessibility'
              : i === 1
                ? 'JavaScript DOM Manipulation'
                : i === 2
                  ? 'React.js Fundamentals'
                  : `Frontend Next.js Mastery Week ${i + 1}`,
          desc: 'Pahami dasar-dasar membangun antarmuka website yang responsif, interaktif, dan modern.',
          videos: [
            'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop',
          ],
        })),
      },
      'Backend': {
        // Mentor KHUSUS Backend
        mentors: [
          {
            name: 'Sarah Wijaya',
            nickname: 'Sarah',
            role: 'Coordinator',
            img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop',
          },
          {
            name: 'David Chen',
            nickname: 'David',
            role: 'Mentor',
            img: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=600&auto=format&fit=crop',
          },
        ],
        weeks: Array.from({ length: 12 }, (_, i) => ({
          week: i + 1,
          title:
            i === 0
              ? 'Node.js & Express Basics'
              : i === 1
                ? 'RESTful API Design'
                : i === 2
                  ? 'Database Design (PostgreSQL)'
                  : `Advanced Backend Week ${i + 1}`,
          desc: 'Rancang arsitektur server, kelola database, dan buat API yang aman serta cepat.',
          videos: [
            'https://images.unsplash.com/photo-1555099962-4199c345e5dd?q=80&w=800&auto=format&fit=crop',
          ],
        })),
      },
    },
  },
  'ui-ux': {
    title: 'UI/UX Design',
    icon: <Figma className='w-6 h-6 text-[#f08519]' />,
    desc: 'Belajar merancang pengalaman pengguna dan antarmuka yang tidak hanya indah, tapi juga fungsional.',
    mentors: [
      {
        name: 'Diana Rose',
        nickname: 'Diana',
        role: 'Coordinator',
        img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop',
      },
      {
        name: 'Leo Pratama',
        nickname: 'Leo',
        role: 'Mentor',
        img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop',
      },
    ],
    weeks: Array.from({ length: 12 }, (_, i) => ({
      week: i + 1,
      title: `UX Research & UI Design Week ${i + 1}`,
      desc: 'Eksplorasi mendalam menggunakan Figma dan metodologi design thinking.',
      videos: [
        'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=800&auto=format&fit=crop',
      ],
    })),
  },
};

export default function CurriculumDynamicPage({ params }) {
  const resolvedParams = use(params);
  const currentDivisionKey = resolvedParams?.division || 'web-dev';
  const divisionData = curriculumData[currentDivisionKey];

  const [activeSubDivision, setActiveSubDivision] = useState('Frontend');
  const [expandedWeek, setExpandedWeek] = useState(1);

  if (!divisionData) {
    return (
      <div className='min-h-screen bg-[#0a0a0a] text-white flex flex-col items-center justify-center'>
        <h1 className='text-4xl font-black text-[#f08519] mb-4'>
          404 - Division Not Found
        </h1>
        <a
          href='/'
          className='text-slate-400 hover:text-white border-b border-slate-600'
        >
          Back to Home
        </a>
      </div>
    );
  }

  // LOGIKA DINAMIS: Mengambil weeks dan mentors berdasarkan sub divisi (jika ada)
  const currentWeeks = divisionData.hasSubDivisions
    ? divisionData.subDivisions[activeSubDivision].weeks
    : divisionData.weeks;

  const currentMentors = divisionData.hasSubDivisions
    ? divisionData.subDivisions[activeSubDivision].mentors
    : divisionData.mentors;

  return (
    <div className='min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-[#f08519] selection:text-white overflow-x-hidden relative pb-32'>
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
          href='/#divisions'
          className='flex items-center gap-2 text-sm font-bold text-slate-400 hover:text-white transition-colors bg-white/5 px-4 py-2 rounded-full border border-white/10'
        >
          <ArrowLeft className='w-4 h-4' /> Back to Divisions
        </a>
      </nav>

      <main className='relative z-10 max-w-5xl mx-auto px-4 sm:px-6 pt-12 md:pt-20'>
        {/* HEADER SECTION DYNAMIC */}
        <div className='text-center mb-20'>
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className='inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/5 border border-white/10 text-[#f08519] font-bold text-xs uppercase tracking-widest mb-6 backdrop-blur-md'
          >
            {divisionData.icon} C-Learn Curriculum
          </motion.div>
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className='text-5xl md:text-7xl font-black tracking-tighter mb-6'
          >
            <span className='text-transparent bg-clip-text bg-gradient-to-r from-[#f08519] to-orange-400'>
              {divisionData.title}
            </span>{' '}
            <br /> Mastery.
          </motion.h1>
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className='text-slate-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed'
          >
            {divisionData.desc}
          </motion.p>
        </div>

        {/* SUB-TABS KHUSUS WEB DEV (Frontend / Backend) dipindah ke ATAS Mentor */}
        {divisionData.hasSubDivisions && (
          <div className='flex justify-start md:justify-center mb-16 overflow-x-auto pb-4 hide-scrollbar'>
            <div className='bg-white/5 p-1.5 rounded-full border border-white/10 flex backdrop-blur-md w-max'>
              {Object.keys(divisionData.subDivisions).map((subKey) => (
                <button
                  key={subKey}
                  onClick={() => {
                    setActiveSubDivision(subKey);
                    setExpandedWeek(1);
                  }}
                  className={`px-8 py-3 rounded-full font-bold text-sm transition-all duration-300 ${
                    activeSubDivision === subKey
                      ? 'bg-white/10 text-white shadow-sm border border-white/10'
                      : 'text-slate-500 hover:text-white'
                  }`}
                >
                  {subKey} Path
                </button>
              ))}
            </div>
          </div>
        )}

        {/* MEET THE MENTORS SECTION (Dinamis berdasarkan sub divisi) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          key={`${currentDivisionKey}-${activeSubDivision}-mentors`} // Key agar animasi jalan ulang saat ganti tab
          transition={{ delay: 0.1 }}
          className='mb-24'
        >
          <div className='flex items-center gap-4 mb-8'>
            <h2 className='text-2xl md:text-3xl font-black'>
              Your{' '}
              <span className='text-[#f08519]'>
                {divisionData.hasSubDivisions ? activeSubDivision : ''} Mentors
              </span>
            </h2>
            <div className='flex-1 h-px bg-white/10'></div>
          </div>

          <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6'>
            {currentMentors.map((mentor, index) => {
              const isKoor = mentor.role === 'Coordinator';
              return (
                <div
                  key={index}
                  className='group relative rounded-[2rem] overflow-hidden aspect-square md:aspect-[4/5] border border-white/10 hover:border-[#f08519]/50 transition-colors shadow-lg bg-white/5'
                >
                  <img
                    src={mentor.img}
                    alt={mentor.name}
                    className='absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105'
                  />
                  <div className='absolute bottom-0 w-full h-2/3 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/80 to-transparent opacity-90' />

                  {isKoor && (
                    <div className='absolute top-4 right-4 bg-gradient-to-r from-[#f08519] to-orange-500 text-white px-3 py-1.5 rounded-full text-[10px] font-black tracking-widest uppercase flex items-center gap-1.5 shadow-[0_0_15px_rgba(240,133,25,0.5)] z-10'>
                      <Crown className='w-3 h-3' /> Coordinator
                    </div>
                  )}

                  <div className='absolute bottom-6 left-6 right-6 text-left'>
                    <h3 className='font-bold text-xl md:text-2xl text-white mb-1 drop-shadow-lg'>
                      {mentor.name}
                    </h3>
                    <div className='flex items-center gap-2 text-slate-300 text-sm font-medium bg-white/10 w-max px-3 py-1 rounded-full backdrop-blur-sm border border-white/10'>
                      <User className='w-3 h-3' /> {mentor.nickname}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* PEMBATAS KE KURIKULUM */}
        <div className='flex items-center gap-4 mb-10'>
          <h2 className='text-2xl md:text-3xl font-black'>
            The <span className='text-[#f08519]'>Curriculum</span>
          </h2>
          <div className='flex-1 h-px bg-white/10'></div>
        </div>

        {/* CURRICULUM ACCORDION LIST */}
        <div className='space-y-4'>
          {currentWeeks.map((item, index) => {
            const isExpanded = expandedWeek === item.week;

            return (
              <motion.div
                key={`${currentDivisionKey}-${activeSubDivision}-${item.week}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`border rounded-[2rem] overflow-hidden transition-all duration-500 ${
                  isExpanded
                    ? 'border-[#f08519]/50 bg-gradient-to-br from-[#f08519]/10 to-transparent shadow-[0_0_30px_rgba(240,133,25,0.05)]'
                    : 'border-white/10 bg-white/5 hover:border-white/20'
                }`}
              >
                <button
                  onClick={() => setExpandedWeek(isExpanded ? null : item.week)}
                  className='w-full flex items-center justify-between p-6 md:p-8 text-left outline-none group'
                >
                  <div className='flex items-center gap-6'>
                    <div
                      className={`text-3xl md:text-5xl font-black transition-colors duration-500 ${isExpanded ? 'text-[#f08519]' : 'text-white/10 group-hover:text-white/30'}`}
                    >
                      {String(item.week).padStart(2, '0')}
                    </div>
                    <div>
                      <h3
                        className={`text-xl md:text-2xl font-bold mb-1 transition-colors ${isExpanded ? 'text-white' : 'text-slate-300'}`}
                      >
                        {item.title}
                      </h3>
                      <p className='text-[#f08519] text-xs font-bold tracking-widest uppercase hidden md:block bg-[#f08519]/10 w-max px-3 py-1 rounded-full border border-[#f08519]/20'>
                        {item.videos.length} Videos Available
                      </p>
                    </div>
                  </div>
                  <div
                    className={`p-3 rounded-full transition-all duration-500 ${isExpanded ? 'bg-[#f08519] rotate-180' : 'bg-white/5 group-hover:bg-white/10'}`}
                  >
                    <ChevronDown
                      className={`w-5 h-5 ${isExpanded ? 'text-white' : 'text-slate-400'}`}
                    />
                  </div>
                </button>

                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: 'easeInOut' }}
                      className='overflow-hidden'
                    >
                      <div className='px-6 pb-8 md:px-8 md:pb-8 pt-0 border-t border-white/5 mt-4'>
                        <p className='text-slate-400 mb-8 text-base md:text-lg leading-relaxed mt-6'>
                          {item.desc}
                        </p>

                        <div
                          className={`grid gap-4 md:gap-6 ${
                            item.videos.length === 1
                              ? 'grid-cols-1 md:w-3/4 mx-auto'
                              : 'grid-cols-1 md:grid-cols-2'
                          }`}
                        >
                          {item.videos.map((vidUrl, vidIndex) => (
                            <div
                              key={vidIndex}
                              className='group/vid relative aspect-video bg-[#0a0a0a] rounded-[1.5rem] overflow-hidden border border-white/10 cursor-pointer shadow-lg hover:border-[#f08519]/50 transition-colors'
                            >
                              <img
                                src={vidUrl}
                                alt={`Materi ${vidIndex}`}
                                className='absolute inset-0 w-full h-full object-cover opacity-60 group-hover/vid:opacity-40 group-hover/vid:scale-105 transition-all duration-700'
                              />

                              <div className='absolute inset-0 flex items-center justify-center'>
                                <div className='w-16 h-16 bg-[#f08519]/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(240,133,25,0.5)] group-hover/vid:scale-110 transition-transform duration-300 border border-white/30'>
                                  <PlayCircle className='w-8 h-8 text-white ml-1' />
                                </div>
                              </div>

                              <div className='absolute bottom-0 w-full p-5 bg-gradient-to-t from-black to-transparent'>
                                <span className='bg-black/60 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-bold text-white border border-white/10'>
                                  Part {vidIndex + 1}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>

                        {item.week > 4 && (
                          <div className='mt-8 flex items-center justify-center gap-3 text-slate-400 bg-black/40 py-4 rounded-2xl border border-white/5 backdrop-blur-sm'>
                            <Lock className='w-5 h-5 text-[#f08519]' />
                            <span className='text-sm font-medium'>
                              Selesaikan kuis minggu sebelumnya untuk membuka
                              materi penuh.
                            </span>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
