'use client';

import React, { use } from 'react';
import { motion } from 'framer-motion';
import {
  Layers,
  ArrowLeft,
  Calendar,
  User,
  Share2,
  Twitter,
  Linkedin,
  Trophy,
  Sparkles,
} from 'lucide-react';

// --- MOCK DATA CMS NEWS ---
const newsData = {
  'zte-business-plan': {
    title: 'Presentasi Final ZTE Indonesia Business Plan Competition',
    category: 'Achievement',
    date: 'Oct 19, 2025',
    author: 'Lab PR Team',
    desc: 'Membawa inovasi startup di kancah nasional, tim Chevalier Lab sukses melakukan presentasi final.',
    img: 'https://images.unsplash.com/photo-1556761175-5973dc0f32b7?q=80&w=1600&auto=format&fit=crop',
    // Tambahan data tim yang terlibat untuk diapresiasi
    team: [
      {
        name: 'Joan Orlando',
        role: 'Team Leader / Startup',
        img: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=400&auto=format&fit=crop',
      },
      {
        name: 'Jane Smith',
        role: 'Hustler / Web Dev',
        img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&auto=format&fit=crop',
      },
      {
        name: 'Leo Pratama',
        role: 'Hipster / UI/UX',
        img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop',
      },
    ],
    content: `
      <p>Kabar membanggakan datang dari divisi Startup Chevalier Lab. Tim kami yang terdiri dari tiga asisten luar biasa baru saja menyelesaikan tahap akhir dari <strong>ZTE Indonesia Business Plan Competition</strong> yang diselenggarakan bekerja sama dengan Nubia.</p>
      
      <h3>Inovasi yang Dibawa</h3>
      <p>Pada kompetisi bergengsi ini, tim Chevalier membawa proposal bisnis yang memadukan ekosistem Internet of Things (IoT) dengan manajemen operasional kampus. Solusi ini berhasil memukau para dewan juri di babak penyisihan dan membawa kami ke panggung final.</p>
      
      <img src="https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?q=80&w=1000&auto=format&fit=crop" alt="Dokumentasi Acara" style="border-radius: 1.5rem; margin-top: 2rem; margin-bottom: 2rem;" />

      <blockquote>"Berdiri di depan para eksekutif ZTE adalah pengalaman yang luar biasa. Ini membuktikan bahwa ide dari dalam laboratorium kampus bisa di-scale-up menjadi bisnis riil." - Joan Orlando, Coordinator</blockquote>
      
      <h3>Apa Selanjutnya?</h3>
      <p>Pengumuman pemenang akan dilaksanakan pada akhir bulan ini. Terlepas dari apapun hasilnya, mencapai tahap final tingkat nasional ini adalah bukti kualitas pembinaan di dalam Chevalier Lab.</p>
      <p>Kami mengucapkan terima kasih kepada seluruh member lab, dosen pembimbing, dan Telkom University yang terus mendukung inovasi mahasiswa.</p>
    `,
  },
};

export default function NewsDetailPage({ params }) {
  const resolvedParams = use(params);
  const newsSlug = resolvedParams?.slug || 'zte-business-plan';
  const news = newsData[newsSlug];

  if (!news) {
    return (
      <div className='min-h-screen bg-[#0a0a0a] text-white flex flex-col items-center justify-center'>
        <h1 className='text-4xl font-black text-[#f08519] mb-4'>
          News Not Found
        </h1>
        <a href='/radar' className='text-slate-400 hover:text-white'>
          Back to Radar
        </a>
      </div>
    );
  }

  return (
    <div className='min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-[#f08519] selection:text-white overflow-x-hidden relative pb-32'>
      <div className="fixed inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none mix-blend-overlay z-0"></div>

      {/* NAVBAR */}
      <nav className='relative z-50 flex items-center justify-between px-4 sm:px-6 py-6 max-w-4xl mx-auto border-b border-white/10'>
        <a
          href='/radar'
          className='flex items-center gap-2 text-sm font-bold text-slate-400 hover:text-white transition-colors bg-white/5 px-4 py-2 rounded-full border border-white/10'
        >
          <ArrowLeft className='w-4 h-4' /> Back to Radar
        </a>
        <div className='flex items-center gap-2 font-black text-lg tracking-tighter opacity-50'>
          <Layers className='w-5 h-5' /> CHEVALIER
        </div>
      </nav>

      <main className='relative z-10 max-w-3xl mx-auto px-4 sm:px-6 pt-12'>
        {/* HERO HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className='mb-10 text-center'
        >
          <span className='inline-block px-4 py-2 rounded-full bg-[#f08519]/20 text-[#f08519] text-xs font-bold tracking-widest uppercase border border-[#f08519]/20 mb-6'>
            {news.category}
          </span>

          <h1 className='text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter mb-8 leading-tight'>
            {news.title}
          </h1>

          <div className='flex flex-wrap items-center justify-center gap-4 md:gap-6 text-slate-400 text-sm font-medium border-t border-b border-white/5 py-4 mb-10'>
            <span className='flex items-center gap-2'>
              <Calendar className='w-4 h-4 text-[#f08519]' /> {news.date}
            </span>
            <span className='flex items-center gap-2'>
              <User className='w-4 h-4 text-[#f08519]' /> By {news.author}
            </span>
          </div>
        </motion.div>

        {/* FEATURE IMAGE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className='w-full aspect-video rounded-[2rem] overflow-hidden mb-16 border border-white/10 shadow-2xl'
        >
          <img
            src={news.img}
            alt={news.title}
            className='w-full h-full object-cover'
          />
        </motion.div>

        {/* CONTENT CMS AREA */}
        <div className='prose prose-invert prose-lg max-w-none prose-headings:font-black prose-headings:text-white prose-p:text-slate-300 prose-p:leading-relaxed prose-blockquote:border-[#f08519] prose-blockquote:bg-white/5 prose-blockquote:py-2 prose-blockquote:px-8 prose-blockquote:rounded-r-2xl prose-blockquote:font-medium prose-blockquote:text-white prose-blockquote:text-xl'>
          <div dangerouslySetInnerHTML={{ __html: news.content }} />
        </div>

        {/* APPRECIATION SECTION: Highlight Orang yang Terlibat */}
        {news.team && news.team.length > 0 && (
          <div className='mt-20 relative bg-gradient-to-br from-[#f08519]/10 via-white/5 to-transparent border border-white/10 rounded-[2.5rem] p-8 md:p-10 overflow-hidden shadow-xl'>
            {/* Dekorasi Glow di dalam box apresiasi */}
            <div className='absolute top-0 right-0 w-64 h-64 bg-[#f08519]/20 rounded-full blur-[80px] pointer-events-none' />

            <div className='relative z-10'>
              <div className='flex items-center gap-3 mb-8'>
                <div className='bg-[#f08519] p-3 rounded-2xl shadow-[0_0_20px_rgba(240,133,25,0.4)]'>
                  <Trophy className='w-6 h-6 text-white' />
                </div>
                <div>
                  <h3 className='text-2xl font-black text-white flex items-center gap-2'>
                    The Masterminds{' '}
                    <Sparkles className='w-5 h-5 text-amber-400' />
                  </h3>
                  <p className='text-slate-400 text-sm'>
                    Apresiasi tertinggi untuk tim dibalik layar.
                  </p>
                </div>
              </div>

              <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4'>
                {news.team.map((member, i) => (
                  <div
                    key={i}
                    className='flex items-center gap-4 bg-black/40 backdrop-blur-md p-4 rounded-2xl border border-white/5 hover:border-[#f08519]/50 hover:bg-white/5 transition-all duration-300 group cursor-pointer hover:-translate-y-1'
                  >
                    <img
                      src={member.img}
                      alt={member.name}
                      className='w-14 h-14 rounded-full object-cover border-2 border-[#f08519]/30 group-hover:border-[#f08519] transition-colors'
                    />
                    <div>
                      <h4 className='font-bold text-sm text-white group-hover:text-[#f08519] transition-colors'>
                        {member.name}
                      </h4>
                      <p className='text-xs text-slate-400 mt-0.5'>
                        {member.role}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* SHARE SECTION */}
        <div className='mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6'>
          <div className='font-bold text-white flex items-center gap-2'>
            <Share2 className='w-5 h-5 text-[#f08519]' /> Share this news
          </div>
          <div className='flex gap-4'>
            <button className='bg-white/5 hover:bg-[#1DA1F2] text-white p-3 rounded-full transition-all duration-300 border border-white/10 hover:border-[#1DA1F2] hover:shadow-[0_0_15px_rgba(29,161,242,0.4)] group'>
              <Twitter className='w-5 h-5 group-hover:scale-110 transition-transform' />
            </button>
            <button className='bg-white/5 hover:bg-[#0A66C2] text-white p-3 rounded-full transition-all duration-300 border border-white/10 hover:border-[#0A66C2] hover:shadow-[0_0_15px_rgba(10,102,194,0.4)] group'>
              <Linkedin className='w-5 h-5 group-hover:scale-110 transition-transform' />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
