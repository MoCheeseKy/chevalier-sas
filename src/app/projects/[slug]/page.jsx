'use client';

import React, { use } from 'react';
import { motion } from 'framer-motion';
import {
  Layers,
  ArrowLeft,
  Calendar,
  Globe,
  Github,
  Users,
  Code2,
} from 'lucide-react';

// --- MOCK DATA CMS PROJECT ---
const projectsData = {
  'pandai-lms': {
    title: 'Pandai LMS',
    category: 'Web App',
    date: 'November 2025',
    desc: 'AI-based Learning Management System interaktif untuk siswa SMA dengan fitur tracking performa.',
    img: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1600&auto=format&fit=crop',
    techStack: ['Next.js', 'Tailwind CSS', 'PostgreSQL', 'OpenAI API'],
    links: { web: 'https://pandai.example.com', github: '#' },
    team: [
      {
        name: 'Joan Orlando',
        role: 'Project Manager',
        img: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=400&auto=format&fit=crop',
      },
      {
        name: 'Jane Smith',
        role: 'Lead Frontend Engineer',
        img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&auto=format&fit=crop',
      },
      {
        name: 'Leo Pratama',
        role: 'UI/UX Designer',
        img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop',
      },
    ],
    // Konten ala Blog/CMS
    content: `
      <p>Pendidikan di tingkat Sekolah Menengah Atas (SMA) seringkali dihadapkan pada tantangan pemerataan pemahaman materi. Pandai LMS hadir sebagai solusi inovatif yang menggabungkan kecerdasan buatan (AI) dengan manajemen pembelajaran interaktif.</p>
      
      <h3>Problem Statement</h3>
      <p>Banyak siswa kesulitan memahami materi secara otodidak karena kurangnya umpan balik yang personal. Guru juga kewalahan dalam melacak perkembangan masing-masing siswa secara mendetail.</p>
      
      <h3>The Solution</h3>
      <p>Platform kami menganalisis kelemahan belajar siswa melalui kuis dinamis dan memberikan rekomendasi materi secara otomatis menggunakan <strong>OpenAI API</strong>. Dashboard guru juga dirancang khusus untuk memberikan analitik real-time mengenai performa kelas.</p>
      
      <blockquote>"Membangun Pandai LMS mengajarkan kami bagaimana mengolah data mentah menjadi wawasan pendidikan yang berdampak nyata." - Tim Pandai</blockquote>
      
      <h3>Future Development</h3>
      <p>Ke depannya, kami berencana mengintegrasikan fitur gamifikasi untuk meningkatkan retensi dan motivasi belajar siswa SMA di seluruh Indonesia.</p>
    `,
  },
};

export default function ProjectDetailPage({ params }) {
  const resolvedParams = use(params);
  // Default ke 'pandai-lms' jika slug tidak ditemukan untuk keperluan demo
  const projectSlug = resolvedParams?.slug || 'pandai-lms';
  const project = projectsData[projectSlug];

  if (!project) {
    return (
      <div className='min-h-screen bg-[#0a0a0a] text-white flex flex-col items-center justify-center'>
        <h1 className='text-4xl font-black text-[#f08519] mb-4'>
          Project Not Found
        </h1>
        <a href='/projects' className='text-slate-400 hover:text-white'>
          Back to Projects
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
          href='/projects'
          className='flex items-center gap-2 text-sm font-bold text-slate-400 hover:text-white transition-colors bg-white/5 px-4 py-2 rounded-full border border-white/10'
        >
          <ArrowLeft className='w-4 h-4' /> Back to Projects
        </a>
        <div className='flex items-center gap-2 font-black text-lg tracking-tighter opacity-50'>
          <Layers className='w-5 h-5' /> CHEVALIER
        </div>
      </nav>

      <main className='relative z-10 max-w-4xl mx-auto px-4 sm:px-6 pt-12'>
        {/* HERO HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className='mb-12'
        >
          <div className='flex items-center gap-3 mb-6'>
            <span className='inline-block px-3 py-1.5 rounded-full bg-[#f08519]/20 text-[#f08519] text-xs font-bold tracking-wider uppercase border border-[#f08519]/20'>
              {project.category}
            </span>
            <span className='text-slate-500 text-sm font-medium flex items-center gap-1.5'>
              <Calendar className='w-4 h-4' /> {project.date}
            </span>
          </div>

          <h1 className='text-4xl md:text-6xl font-black tracking-tighter mb-6 leading-tight'>
            {project.title}
          </h1>
          <p className='text-slate-400 text-lg md:text-xl leading-relaxed mb-8'>
            {project.desc}
          </p>

          <div className='flex gap-4'>
            <a
              href={project.links.web}
              className='flex items-center gap-2 bg-white text-black px-6 py-3 rounded-full font-bold text-sm hover:bg-[#f08519] hover:text-white transition-all shadow-[0_0_20px_rgba(240,133,25,0.2)]'
            >
              <Globe className='w-4 h-4' /> Live Preview
            </a>
            <a
              href={project.links.github}
              className='flex items-center gap-2 bg-white/10 text-white px-6 py-3 rounded-full font-bold text-sm hover:bg-white/20 transition-all border border-white/10'
            >
              <Github className='w-4 h-4' /> Source Code
            </a>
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
            src={project.img}
            alt={project.title}
            className='w-full h-full object-cover'
          />
        </motion.div>

        <div className='grid grid-cols-1 md:grid-cols-3 gap-12'>
          {/* CONTENT CMS AREA (kiri, 2/3) */}
          <div className='md:col-span-2 prose prose-invert prose-lg max-w-none prose-headings:font-black prose-headings:text-white prose-a:text-[#f08519] prose-p:text-slate-300 prose-p:leading-relaxed prose-blockquote:border-[#f08519] prose-blockquote:bg-white/5 prose-blockquote:py-1 prose-blockquote:px-6 prose-blockquote:rounded-r-2xl'>
            <div dangerouslySetInnerHTML={{ __html: project.content }} />
          </div>

          {/* SIDEBAR: TEAM & TECH STACK (kanan, 1/3) */}
          <div className='md:col-span-1 space-y-12'>
            {/* The Masterminds */}
            <div>
              <div className='flex items-center gap-2 font-bold text-white mb-6 uppercase tracking-widest text-sm pb-2 border-b border-white/10'>
                <Users className='w-4 h-4 text-[#f08519]' /> The Masterminds
              </div>
              <div className='space-y-4'>
                {project.team.map((member, i) => (
                  <div
                    key={i}
                    className='flex items-center gap-4 bg-white/5 p-3 rounded-2xl border border-white/5 hover:border-[#f08519]/50 transition-colors'
                  >
                    <img
                      src={member.img}
                      alt={member.name}
                      className='w-12 h-12 rounded-full object-cover border-2 border-[#f08519]/20'
                    />
                    <div>
                      <h4 className='font-bold text-sm text-white'>
                        {member.name}
                      </h4>
                      <p className='text-xs text-[#f08519]'>{member.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tech Stack */}
            <div>
              <div className='flex items-center gap-2 font-bold text-white mb-6 uppercase tracking-widest text-sm pb-2 border-b border-white/10'>
                <Code2 className='w-4 h-4 text-[#f08519]' /> Tech Stack
              </div>
              <div className='flex flex-wrap gap-2'>
                {project.techStack.map((tech, i) => (
                  <span
                    key={i}
                    className='bg-white/10 text-slate-300 text-xs font-bold px-3 py-1.5 rounded-md border border-white/5'
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
