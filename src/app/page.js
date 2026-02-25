'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  MonitorSmartphone,
  Figma,
  Code2,
  Smartphone,
  Gamepad2,
  ArrowUpRight,
  ArrowRight,
  Layers,
  Terminal,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  ChevronRight,
  UserPlus,
} from 'lucide-react';

export default function ChevalierLabProfile() {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const heroY = useTransform(scrollYProgress, [0, 0.2], ['0%', '40%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const bgTextX = useTransform(scrollYProgress, [0, 1], ['0%', '-50%']);
  const bgTextXReverse = useTransform(scrollYProgress, [0, 1], ['-20%', '20%']);

  const divisions = [
    {
      title: 'Startup',
      icon: <MonitorSmartphone className='w-6 h-6 text-[#f08519]' />,
      desc: 'Belajar mencari ide bisnis brilian dan mengubahnya menjadi startup yang impactful.',
      colSpan: 'md:col-span-2',
    },
    {
      title: 'UI/UX Design',
      icon: <Figma className='w-6 h-6 text-[#f08519]' />,
      desc: 'Rancang pengalaman pengguna dan antarmuka yang memukau.',
      colSpan: 'md:col-span-1',
    },
    {
      title: 'Web Development',
      icon: <Code2 className='w-6 h-6 text-[#f08519]' />,
      desc: 'Bangun website dinamis, interaktif, dan portfolio memukau milikmu sendiri.',
      colSpan: 'md:col-span-1',
    },
    {
      title: 'Android Dev',
      icon: <Smartphone className='w-6 h-6 text-[#f08519]' />,
      desc: 'Ciptakan aplikasi smartphone dari nol hingga siap rilis.',
      colSpan: 'md:col-span-1',
    },
    {
      title: 'Game Dev',
      icon: <Gamepad2 className='w-6 h-6 text-[#f08519]' />,
      desc: 'Wujudkan imajinasi duniamu dengan membuat game yang seru.',
      colSpan: 'md:col-span-1',
    },
  ];

  const projects = [
    {
      title: 'Pandai LMS',
      desc: 'AI-based Learning Management System untuk siswa SMA.',
      tag: 'Web App',
    },
    {
      title: 'Notery',
      desc: 'Platform komunitas jual-beli ringkasan mata kuliah mahasiswa.',
      tag: 'Platform',
    },
    {
      title: 'C-Learn',
      desc: 'Platform e-learning internal untuk kolaborasi asisten lab.',
      tag: 'Internal Tool',
    },
  ];

  // News di-update dengan penambahan URL gambar (menggunakan dummy Unsplash)
  const news = [
    {
      title: 'Persiapan Final DINACOM di UDINUS',
      date: 'Jan 24, 2026',
      category: 'Competition',
      img: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=800&auto=format&fit=crop',
    },
    {
      title: 'Presentasi Final ZTE Business Plan',
      date: 'Oct 19, 2025',
      category: 'Achievement',
      img: 'https://images.unsplash.com/photo-1556761175-5973dc0f32b7?q=80&w=800&auto=format&fit=crop',
    },
    {
      title: 'Open Recruitment Asisten Chevalier Lab',
      date: 'Aug 10, 2025',
      category: 'Event',
      img: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?q=80&w=800&auto=format&fit=crop',
    },
  ];

  const previewAslabs = [
    {
      name: 'Joan Orlando Purba',
      nickname: 'Joan',
      role: 'Coordinator',
      program: 'S1 Rekayasa Perangkat Lunak',
      img: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=600&auto=format&fit=crop',
    },
    {
      name: 'Jane Smith',
      nickname: 'Jane',
      role: 'Web Dev',
      program: 'S1 Rekayasa Perangkat Lunak',
      img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=600&auto=format&fit=crop',
    },
    {
      name: 'Alex R.',
      nickname: 'Alex',
      role: 'UI/UX',
      program: 'S1 Informatika',
      img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop',
    },
    {
      name: 'Sarah W.',
      nickname: 'Sarah',
      role: 'Game Dev',
      program: 'S1 Rekayasa Perangkat Lunak',
      img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop',
    },
  ];

  const fadeUpVariant = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  return (
    <div
      ref={containerRef}
      className='min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-[#f08519] selection:text-white overflow-hidden relative'
    >
      <style
        dangerouslySetInnerHTML={{
          __html: `
        .text-outline { -webkit-text-stroke: 1px rgba(255,255,255,0.05); color: transparent; }
        .text-outline-orange { -webkit-text-stroke: 2px rgba(240, 133, 25, 0.2); color: transparent; }
      `,
        }}
      />

      {/* NOISE BACKGROUND & ORBS */}
      <div className="fixed inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none mix-blend-overlay z-0"></div>
      <div className='fixed top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-[#f08519] rounded-full blur-[150px] opacity-10 mix-blend-screen pointer-events-none z-0'></div>

      {/* FLOATING NAVBAR */}
      <motion.div
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
        className='fixed top-6 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none'
      >
        <nav className='pointer-events-auto bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl rounded-full px-5 md:px-6 py-3 flex items-center justify-between w-full max-w-6xl'>
          <div className='flex items-center gap-2 font-black text-lg md:text-xl tracking-tighter'>
            <Layers className='w-5 h-5 md:w-6 md:h-6 text-[#f08519]' />
            <span className='text-white hidden sm:block'>CHEVALIER LAB</span>
          </div>
          <div className='hidden md:flex gap-8 font-semibold text-sm text-slate-300'>
            <a href='#about' className='hover:text-[#f08519] transition-colors'>
              About
            </a>
            <a
              href='#divisions'
              className='hover:text-[#f08519] transition-colors'
            >
              Divisions
            </a>
            <a
              href='#projects'
              className='hover:text-[#f08519] transition-colors'
            >
              Projects
            </a>
            <a href='#aslab' className='hover:text-[#f08519] transition-colors'>
              Team
            </a>
            {/* Contact dipindah ke menu item biasa */}
            <a
              href='#contact'
              className='hover:text-[#f08519] transition-colors'
            >
              Contact
            </a>
          </div>
          {/* Tombol Utama Navbar diubah menjadi Join Us */}
          <a
            href='#join'
            className='bg-[#f08519] text-white px-5 md:px-6 py-2 rounded-full font-bold text-xs md:text-sm hover:bg-orange-500 transition-all shadow-[0_0_20px_rgba(240,133,25,0.4)] flex items-center gap-2'
          >
            <UserPlus className='w-3 h-3 md:w-4 md:h-4' /> Join Us
          </a>
        </nav>
      </motion.div>

      {/* HERO SECTION WITH PARALLAX */}
      <section className='relative min-h-[100svh] flex flex-col items-center justify-center text-center px-4 overflow-hidden border-b border-white/5 pt-24 md:pt-0'>
        <div className='absolute top-1/2 left-0 -translate-y-1/2 w-[200vw] pointer-events-none z-0 flex flex-col gap-4'>
          <motion.h1
            style={{ x: bgTextX }}
            className='text-[18vw] md:text-[15vw] font-black whitespace-nowrap text-outline select-none'
          >
            SOFTWARE ARTIST STUDIO • SOFTWARE ARTIST STUDIO
          </motion.h1>
          <motion.h1
            style={{ x: bgTextXReverse }}
            className='text-[18vw] md:text-[15vw] font-black whitespace-nowrap text-outline-orange select-none -ml-[50vw]'
          >
            CHEVALIER LAB • CHEVALIER LAB • CHEVALIER LAB
          </motion.h1>
        </div>

        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className='relative z-10 flex flex-col items-center max-w-5xl mx-auto mt-10 md:mt-0'
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className='inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-[#f08519] font-bold text-[10px] md:text-xs uppercase tracking-widest mb-6 md:mb-8 backdrop-blur-md'
          >
            <Terminal className='w-3 h-3 md:w-4 md:h-4' /> Welcome to the core
          </motion.div>
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className='text-5xl md:text-7xl lg:text-[7.5rem] font-black tracking-tighter mb-6 md:mb-8 leading-[1.1] md:leading-[0.95] text-white'
          >
            Empowering the <br />
            <span className='text-transparent bg-clip-text bg-gradient-to-r from-[#f08519] via-orange-400 to-amber-300'>
              Learners of Tomorrow
            </span>
          </motion.h1>
          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className='text-slate-400 text-base md:text-2xl max-w-3xl mb-8 font-medium leading-relaxed px-4'
          >
            Ekosistem kreatif di mana{' '}
            <span className='text-white'>baris kode</span> bertemu dengan{' '}
            <span className='text-white'>estetika desain</span>.
          </motion.p>

          {/* Tombol CTA Tambahan di Hero */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className='flex flex-col sm:flex-row gap-4 mt-4'
          >
            <a
              href='#join'
              className='bg-[#f08519] hover:bg-orange-500 text-white font-bold py-4 px-8 md:px-10 rounded-full transition-all duration-300 shadow-[0_0_30px_rgba(240,133,25,0.4)] flex items-center justify-center gap-2 group text-sm md:text-base'
            >
              Join The Squad{' '}
              <ArrowRight className='w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform' />
            </a>
            <a
              href='#about'
              className='bg-white/5 border border-white/10 hover:bg-white/10 text-white font-bold py-4 px-8 md:px-10 rounded-full transition-all duration-300 flex items-center justify-center text-sm md:text-base'
            >
              Explore Lab
            </a>
          </motion.div>
        </motion.div>
      </section>

      {/* ABOUT US */}
      <section id='about' className='py-20 md:py-32 px-4 sm:px-6 relative z-10'>
        <div className='max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 md:gap-20'>
          <motion.div
            variants={fadeUpVariant}
            initial='hidden'
            whileInView='visible'
            viewport={{ once: true }}
            className='w-full lg:w-1/2 relative group flex justify-center'
          >
            <div className='relative w-full aspect-square md:aspect-[4/3]'>
              <div className='absolute inset-0 bg-gradient-to-br from-[#f08519] to-orange-900 rounded-[2rem] translate-x-4 translate-y-4 md:translate-x-6 md:translate-y-6 opacity-50 transition-transform duration-500 group-hover:translate-x-8 group-hover:translate-y-8 blur-2xl' />
              <img
                src='https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop'
                alt='Chevalier Lab Team'
                className='absolute inset-0 w-full h-full object-cover rounded-[2rem] shadow-2xl border-2 border-white/10 grayscale group-hover:grayscale-0 transition-all duration-700 z-10'
              />
            </div>
          </motion.div>
          <motion.div
            variants={fadeUpVariant}
            initial='hidden'
            whileInView='visible'
            viewport={{ once: true }}
            className='w-full lg:w-1/2'
          >
            <div className='inline-block bg-[#f08519]/20 text-[#f08519] px-4 py-2 rounded-full font-bold text-xs md:text-sm mb-6 border border-[#f08519]/30'>
              WHO ARE WE
            </div>
            <h2 className='text-4xl md:text-6xl font-black mb-6 md:mb-8 leading-tight'>
              More Than Just <br />A Laboratory.
            </h2>
            <p className='text-slate-400 text-lg md:text-xl leading-relaxed mb-6 font-light'>
              Chevalier Lab adalah komunitas **Software Artist Studio** yang
              memadukan logika teknikal dengan estetika visual. Kami percaya
              bahwa setiap baris kode adalah seni yang mampu menyelesaikan
              masalah dunia nyata.
            </p>
            <p className='text-slate-400 text-lg md:text-xl leading-relaxed font-light'>
              Di sini, ide gila bukan untuk ditertawakan, melainkan untuk
              dieksekusi menjadi *masterpiece* digital.
            </p>
          </motion.div>
        </div>
      </section>

      {/* DIVISIONS */}
      <section
        id='divisions'
        className='py-20 md:py-32 px-4 sm:px-6 relative z-10 bg-white/5 border-y border-white/5'
      >
        <div className='max-w-7xl mx-auto'>
          <motion.div
            variants={fadeUpVariant}
            initial='hidden'
            whileInView='visible'
            viewport={{ once: true }}
            className='mb-12 md:mb-20'
          >
            <h2 className='text-4xl md:text-7xl font-black mb-4 md:mb-6 tracking-tight'>
              Our <span className='text-[#f08519]'>Divisions.</span>
            </h2>
            <p className='text-slate-400 text-lg md:text-xl max-w-2xl'>
              Pilar utama yang mendefinisikan arah gerak inovasi kami.
            </p>
          </motion.div>

          <div className='grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 items-stretch'>
            {divisions.map((div, index) => (
              <motion.div
                key={index}
                variants={fadeUpVariant}
                initial='hidden'
                whileInView='visible'
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`group relative bg-white/5 backdrop-blur-xl rounded-[2rem] md:rounded-[2.5rem] overflow-hidden border border-white/10 hover:border-[#f08519] transition-all duration-500 ${div.colSpan} flex flex-col hover:-translate-y-2 hover:shadow-[0_0_40px_-10px_rgba(240,133,25,0.3)]`}
              >
                <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'40\' height=\'40\' viewBox=\'0 0 40 40\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M0 0h40v40H0V0zm1 1h38v38H1V1zm1 1h36v36H2V2zm1 1h34v34H3V3zm1 1h32v32H4V4zm1 1h30v30H5V5zm1 1h28v28H6V6zm1 1h26v26H7V7zm1 1h24v24H8V8zm1 1h22v22H9V9zm1 1h20v20H10V10zm1 1h18v18H11V11zm1 1h16v16H12V12zm1 1h14v14H13V13zm1 1h12v12H14V14zm1 1h10v10H15V15zm1 1h8v8H16V16zm1 1h6v6H17V17zm1 1h4v4H18V18zm1 1h2v2H19V19z\' fill=\'%23f08519\' fill-opacity=\'0.05\' fill-rule=\'evenodd\'/%3E%3C/svg%3E')] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className='absolute inset-0 bg-gradient-to-br from-[#f08519]/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0' />

                <div className='relative z-10 p-6 md:p-8 flex flex-col h-full justify-between'>
                  <div>
                    <div className='bg-white/10 w-14 h-14 md:w-16 md:h-16 rounded-2xl flex items-center justify-center mb-6 md:mb-8 border border-white/10 group-hover:bg-[#f08519] group-hover:shadow-[0_0_30px_rgba(240,133,25,0.6)] transition-all duration-500 relative'>
                      <div className='absolute inset-0 bg-[#f08519] rounded-2xl blur-md opacity-0 group-hover:opacity-70 animate-pulse transition-opacity'></div>
                      <div className='relative z-10'>{div.icon}</div>
                    </div>
                    <h3 className='text-2xl md:text-3xl font-black mb-3 md:mb-4'>
                      {div.title}
                    </h3>
                    <p className='text-slate-400 text-base md:text-lg leading-relaxed'>
                      {div.desc}
                    </p>
                  </div>
                  <div className='flex justify-end mt-6 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0'>
                    <ArrowUpRight className='text-[#f08519] w-8 h-8 md:w-10 md:h-10' />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section
        id='projects'
        className='py-20 md:py-32 px-4 sm:px-6 relative z-10'
      >
        <div className='max-w-7xl mx-auto'>
          <motion.div
            variants={fadeUpVariant}
            initial='hidden'
            whileInView='visible'
            viewport={{ once: true }}
            className='flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-20 gap-6'
          >
            <div>
              <h2 className='text-4xl md:text-7xl font-black mb-2 md:mb-4 tracking-tight'>
                Featured <br className='hidden md:block' />
                <span className='text-[#f08519]'>Projects.</span>
              </h2>
            </div>
            <button className='flex items-center gap-2 md:gap-3 px-6 md:px-8 py-3 md:py-4 rounded-full bg-white/5 hover:bg-[#f08519] font-bold transition-all border border-white/10 text-sm md:text-base w-full md:w-auto justify-center'>
              View All Showcase <ArrowRight className='w-4 h-4 md:w-5 md:h-5' />
            </button>
          </motion.div>

          <div className='grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8'>
            {projects.map((project, index) => (
              <motion.div
                key={index}
                variants={fadeUpVariant}
                initial='hidden'
                whileInView='visible'
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className='group cursor-pointer'
              >
                <div className='w-full h-64 md:h-80 bg-white/5 rounded-[2rem] md:rounded-[2.5rem] mb-6 md:mb-8 overflow-hidden relative border border-white/10 group-hover:border-[#f08519]/50 transition-all duration-500'>
                  <div className='absolute inset-0 bg-[#f08519] mix-blend-overlay opacity-0 group-hover:opacity-40 transition-opacity duration-500 z-10' />
                  <img
                    src={`https://placehold.co/800x600/1a1a1a/f08519?text=${project.title.replace(' ', '+')}`}
                    alt={project.title}
                    className='w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 grayscale group-hover:grayscale-0'
                  />
                  <div className='absolute top-5 left-5 z-20 bg-black/50 backdrop-blur-md px-4 py-2 rounded-full text-xs md:text-sm font-bold border border-white/10'>
                    {project.tag}
                  </div>
                </div>
                <h3 className='text-2xl md:text-3xl font-bold mb-2 md:mb-3 group-hover:text-[#f08519] transition-colors'>
                  {project.title}
                </h3>
                <p className='text-slate-400 text-base md:text-lg'>
                  {project.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* NEWS SECTION - DENGAN GAMBAR */}
      <section
        id='news'
        className='py-20 md:py-32 px-4 sm:px-6 relative z-10 bg-white/5 border-y border-white/5'
      >
        <div className='max-w-7xl mx-auto'>
          <motion.div
            variants={fadeUpVariant}
            initial='hidden'
            whileInView='visible'
            viewport={{ once: true }}
            className='flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-16 gap-6'
          >
            <div>
              <h2 className='text-4xl md:text-7xl font-black mb-2 md:mb-4 tracking-tight'>
                Lab's <span className='text-[#f08519]'>Radar.</span>
              </h2>
              <p className='text-slate-400 text-lg md:text-xl'>
                Pencapaian dan update terbaru dari internal lab.
              </p>
            </div>
            <button className='flex items-center gap-2 md:gap-3 px-6 md:px-8 py-3 md:py-4 rounded-full bg-white/5 hover:bg-[#f08519] font-bold transition-all border border-white/10 text-sm md:text-base w-full md:w-auto justify-center'>
              View All News <ArrowRight className='w-4 h-4 md:w-5 md:h-5' />
            </button>
          </motion.div>

          <div className='grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8'>
            {news.map((item, index) => (
              <motion.div
                key={index}
                variants={fadeUpVariant}
                initial='hidden'
                whileInView='visible'
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className='group border border-white/10 hover:border-[#f08519]/50 bg-black/40 backdrop-blur-md rounded-[2rem] md:rounded-[2.5rem] transition-all duration-300 cursor-pointer hover:-translate-y-2 overflow-hidden flex flex-col shadow-lg'
              >
                {/* Image Header */}
                <div className='w-full h-48 md:h-56 relative overflow-hidden'>
                  <img
                    src={item.img}
                    alt={item.title}
                    className='absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105'
                  />
                  {/* Dark gradient overlay bottom to make transition smoother */}
                  <div className='absolute bottom-0 w-full h-1/2 bg-gradient-to-t from-black/80 to-transparent' />

                  {/* Badge */}
                  <div className='absolute top-5 left-5 inline-block px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md text-[#f08519] text-[10px] md:text-xs font-bold tracking-wider uppercase border border-white/10 z-10'>
                    {item.category}
                  </div>
                </div>

                {/* Content Box */}
                <div className='p-6 md:p-8 flex flex-col flex-grow relative bg-white/[0.02]'>
                  <div className='flex justify-between items-start mb-4 gap-4'>
                    <h3 className='text-xl md:text-2xl font-bold line-clamp-2 group-hover:text-[#f08519] transition-colors leading-snug'>
                      {item.title}
                    </h3>
                    <div className='bg-white/5 p-2 md:p-3 rounded-full group-hover:bg-[#f08519] transition-colors shrink-0'>
                      <ArrowUpRight className='text-slate-400 group-hover:text-white w-4 h-4 md:w-5 md:h-5 transition-colors' />
                    </div>
                  </div>
                  <p className='text-slate-500 text-sm md:text-base mt-auto font-medium'>
                    {item.date}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ASLAB SECTION */}
      <section id='aslab' className='py-20 md:py-32 px-4 sm:px-6 relative z-10'>
        <div className='max-w-7xl mx-auto'>
          <motion.div
            variants={fadeUpVariant}
            initial='hidden'
            whileInView='visible'
            viewport={{ once: true }}
            className='text-center mb-12 md:mb-20'
          >
            <h2 className='text-4xl md:text-7xl font-black mb-4 md:mb-6 tracking-tight'>
              Meet The <span className='text-[#f08519]'>Squad.</span>
            </h2>
            <p className='text-slate-400 text-lg md:text-xl max-w-2xl mx-auto'>
              Didukung oleh lebih dari 20+ asisten berbakat di belakang layar.
            </p>
          </motion.div>

          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6'>
            {previewAslabs.map((aslab, index) => (
              <motion.div
                key={index}
                variants={fadeUpVariant}
                initial='hidden'
                whileInView='visible'
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className='group flex flex-col text-left'
              >
                <div className='relative rounded-[1.5rem] md:rounded-[2rem] overflow-hidden aspect-[3/4] mb-4 md:mb-5 border border-white/5 group-hover:border-[#f08519]/50 transition-colors shadow-lg'>
                  <img
                    src={aslab.img}
                    alt={aslab.name}
                    className='absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105'
                  />
                  <div className='absolute bottom-0 w-full h-1/2 bg-gradient-to-t from-[#f08519] via-[#f08519]/60 to-transparent opacity-90 transition-opacity duration-300' />
                  <span className='absolute bottom-3 right-4 text-white font-semibold text-sm drop-shadow-md'>
                    {aslab.role}
                  </span>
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
                <h3 className='font-bold text-lg md:text-xl text-white mb-0.5'>
                  {aslab.name}
                </h3>
                <p className='text-slate-400 text-sm mb-0.5'>
                  {aslab.nickname}
                </p>
                <p className='text-slate-500 text-sm font-medium'>
                  {aslab.program}
                </p>
              </motion.div>
            ))}

            <motion.div
              variants={fadeUpVariant}
              initial='hidden'
              whileInView='visible'
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className='group cursor-pointer bg-gradient-to-br from-[#f08519] to-orange-700 rounded-[1.5rem] md:rounded-[2rem] aspect-[3/4] p-6 transition-all duration-300 text-center flex flex-col items-center justify-center shadow-[0_0_30px_rgba(240,133,25,0.2)] hover:scale-[1.02] hover:shadow-[0_0_50px_rgba(240,133,25,0.4)] mb-4 md:mb-5'
            >
              <div className='w-16 h-16 md:w-20 md:h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center mb-4 md:mb-6 group-hover:scale-110 transition-transform duration-300 border border-white/30'>
                <ChevronRight className='w-8 h-8 md:w-10 md:h-10 text-white' />
              </div>
              <h3 className='font-black text-2xl md:text-3xl mb-1 md:mb-2 text-white'>
                View All
              </h3>
              <p className='text-orange-200 text-xs md:text-sm font-medium px-4'>
                Meet our 20+ members
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CONTACT US FULL FORM */}
      <section
        id='contact'
        className='py-20 md:py-32 px-4 sm:px-6 relative z-10 border-t border-white/5'
      >
        <div className='max-w-6xl mx-auto'>
          <motion.div
            variants={fadeUpVariant}
            initial='hidden'
            whileInView='visible'
            viewport={{ once: true }}
            className='bg-white/5 backdrop-blur-xl rounded-[2rem] md:rounded-[3rem] border border-white/10 overflow-hidden shadow-2xl'
          >
            <div className='grid grid-cols-1 md:grid-cols-2'>
              <div className='p-8 md:p-20 bg-black/40 relative overflow-hidden'>
                <div className='absolute top-0 right-0 w-64 h-64 bg-[#f08519]/20 rounded-full blur-3xl' />
                <h2 className='text-4xl md:text-6xl font-black mb-4 md:mb-6 relative z-10'>
                  Let's Create <br />
                  <span className='text-[#f08519]'>Together.</span>
                </h2>
                <p className='text-slate-400 mb-8 md:mb-12 text-base md:text-lg font-light relative z-10'>
                  Punya ide gila? Ingin ngobrol? Sapa kami di sini.
                </p>

                <div className='space-y-6 md:space-y-8 relative z-10'>
                  <div className='flex items-start gap-4'>
                    <div className='bg-white/5 p-3 md:p-4 rounded-xl md:rounded-2xl border border-white/10'>
                      <MapPin className='text-[#f08519] w-5 h-5 md:w-6 md:h-6' />
                    </div>
                    <div>
                      <h4 className='font-bold text-base md:text-lg mb-1'>
                        Visit Us
                      </h4>
                      <p className='text-slate-400 text-sm md:text-base'>
                        Gedung Fakultas, Kampus Telkom
                        <br />
                        Bandung, Indonesia
                      </p>
                    </div>
                  </div>
                  <div className='flex items-start gap-4'>
                    <div className='bg-white/5 p-3 md:p-4 rounded-xl md:rounded-2xl border border-white/10'>
                      <Mail className='text-[#f08519] w-5 h-5 md:w-6 md:h-6' />
                    </div>
                    <div>
                      <h4 className='font-bold text-base md:text-lg mb-1'>
                        Email Us
                      </h4>
                      <p className='text-slate-400 text-sm md:text-base'>
                        hello@chevalierlab.com
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className='p-8 md:p-20 flex flex-col justify-center'>
                <form className='space-y-4 md:space-y-6'>
                  <div>
                    <label className='block text-xs md:text-sm font-bold mb-2 text-slate-300'>
                      Nama Lengkap
                    </label>
                    <input
                      type='text'
                      className='w-full bg-black/50 border border-white/10 rounded-xl md:rounded-2xl px-4 md:px-5 py-3 md:py-4 outline-none focus:border-[#f08519] text-white transition-all focus:shadow-[0_0_15px_rgba(240,133,25,0.2)] text-sm md:text-base'
                      placeholder='John Doe'
                    />
                  </div>
                  <div>
                    <label className='block text-xs md:text-sm font-bold mb-2 text-slate-300'>
                      Email Address
                    </label>
                    <input
                      type='email'
                      className='w-full bg-black/50 border border-white/10 rounded-xl md:rounded-2xl px-4 md:px-5 py-3 md:py-4 outline-none focus:border-[#f08519] text-white transition-all focus:shadow-[0_0_15px_rgba(240,133,25,0.2)] text-sm md:text-base'
                      placeholder='john@example.com'
                    />
                  </div>
                  <div>
                    <label className='block text-xs md:text-sm font-bold mb-2 text-slate-300'>
                      Pesan
                    </label>
                    <textarea
                      rows={4}
                      className='w-full bg-black/50 border border-white/10 rounded-xl md:rounded-2xl px-4 md:px-5 py-3 md:py-4 outline-none focus:border-[#f08519] text-white transition-all focus:shadow-[0_0_15px_rgba(240,133,25,0.2)] resize-none text-sm md:text-base'
                      placeholder='Ceritakan tujuanmu di sini...'
                    ></textarea>
                  </div>
                  <button
                    type='button'
                    className='w-full bg-[#f08519] hover:bg-orange-600 text-white font-bold py-4 md:py-5 rounded-xl md:rounded-2xl transition-all duration-300 shadow-[0_0_20px_rgba(240,133,25,0.3)] hover:shadow-[0_0_40px_rgba(240,133,25,0.5)] flex justify-center items-center gap-2 group text-sm md:text-base'
                  >
                    Kirim Pesan{' '}
                    <ArrowUpRight className='w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform' />
                  </button>
                </form>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className='bg-black py-12 md:py-16 border-t border-white/10 text-center flex flex-col items-center justify-center gap-4 md:gap-6 relative z-10 px-4'>
        <div className='font-black text-2xl md:text-3xl tracking-tighter flex items-center gap-2 text-white/50'>
          <Layers className='w-6 h-6 md:w-8 md:h-8 text-[#f08519]' /> CHEVALIER
          LAB
        </div>
        <div className='flex gap-4 md:gap-6 font-bold text-slate-400 text-sm md:text-base'>
          <a href='#' className='hover:text-[#f08519] transition-colors'>
            Instagram
          </a>
          <a href='#' className='hover:text-[#f08519] transition-colors'>
            LinkedIn
          </a>
          <a href='#' className='hover:text-[#f08519] transition-colors'>
            GitHub
          </a>
        </div>
        <p className='text-slate-600 text-xs md:text-sm font-medium mt-2'>
          © {new Date().getFullYear()} Software Artist Studio. All rights
          reserved.
        </p>
      </footer>
    </div>
  );
}
