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
  ArrowLeft,
  BrainCircuit,
  Wrench,
  Briefcase,
  Award,
  Users,
  CheckCircle2,
  FileBadge,
  Send,
  Rocket,
} from 'lucide-react';

// --- MOCK DATA BENEFITS ---
const benefits = [
  {
    id: 1,
    title: 'Knowledge & Insight',
    icon: <BrainCircuit className='w-6 h-6 text-[#f08519]' />,
    desc: 'As a member you will gain a knowledge about how to build any functional ideas with our study divisions.',
  },
  {
    id: 2,
    title: 'Practice',
    icon: <Wrench className='w-6 h-6 text-[#f08519]' />,
    desc: 'Besides learn with others, member also will get practical aspects as prepared for final project soon.',
  },
  {
    id: 3,
    title: 'Experience',
    icon: <Briefcase className='w-6 h-6 text-[#f08519]' />,
    desc: 'Through learning and practice, you will get experience in group project based on your study division.',
  },
  {
    id: 4,
    title: 'Certificate for TAK',
    icon: <Award className='w-6 h-6 text-[#f08519]' />,
    desc: 'Member who successfully complete the Study Group of Chevalier Lab will gain a colective certificate.',
  },
  {
    id: 5,
    title: 'Networking',
    icon: <Users className='w-6 h-6 text-[#f08519]' />,
    desc: 'Meet so much potential and talented person from other faculties and majors who had same vision with you.',
  },
];

// --- MOCK DATA REGISTRATION STEPS ---
const steps = [
  {
    id: 1,
    label: 'Step 1',
    title: 'Open Recruitment',
    desc: 'Tahap awal seleksi berkas dan wawancara untuk mencari kandidat terbaik yang memiliki passion, komitmen, dan visi yang sejalan dengan Chevalier Lab.',
    img: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: 2,
    label: 'Step 2',
    title: 'Study Group',
    desc: 'Kandidat terpilih akan masuk ke tahap pelatihan intensif sesuai divisi pilihan. Di sini kamu akan dibekali materi fundamental hingga advanced oleh para mentor.',
    img: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: 3,
    label: 'Step 3',
    title: 'Team Project',
    desc: 'Implementasi ilmu dari Study Group. Kamu akan dikelompokkan untuk membangun real-world project dan mempresentasikannya sebagai syarat kelulusan akhir.',
    img: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=1000&auto=format&fit=crop',
  },
];

// --- REQUIREMENTS ---
const requirements = [
  'Mahasiswa aktif Telkom University (S1/D3).',
  'Curriculum Vitae (CV) & Portfolio (Creative/Tech) terbaru.',
  'KHS & Transkrip Nilai terakhir.',
  'Surat Keterangan Mahasiswa Aktif (Igracias).',
  'Memiliki passion yang kuat di bidang teknologi dan inovasi.',
  'Berkomitmen tinggi untuk mengikuti seluruh rangkaian kegiatan lab.',
];

export default function JoinUsPage() {
  const [activeStep, setActiveStep] = useState(steps[0]);

  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const headerY = useTransform(scrollYProgress, [0, 0.5], ['0%', '50%']);
  const headerOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

  const fadeUpVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <div
      ref={containerRef}
      className='min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-[#f08519] selection:text-white overflow-x-hidden relative pb-32'
    >
      {/* NOISE BACKGROUND GLOBAL */}
      <div className="fixed inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none mix-blend-overlay z-10"></div>

      {/* NAVBAR: Dibuat absolute agar menimpa gambar background Hero */}
      <div className='absolute top-0 left-0 right-0 z-50 flex justify-center'>
        <nav className='flex items-center justify-between px-4 sm:px-6 py-6 w-full max-w-7xl border-b border-white/10'>
          <a
            href='/'
            className='flex items-center gap-2 font-black text-xl tracking-tighter cursor-pointer hover:opacity-80 transition-opacity drop-shadow-md'
          >
            <Layers className='w-6 h-6 text-[#f08519]' />
            <span className='hidden sm:inline'>CHEVALIER LAB</span>
          </a>
          <a
            href='/'
            className='flex items-center gap-2 text-sm font-bold text-white hover:text-[#f08519] transition-colors bg-white/10 px-4 py-2 rounded-full border border-white/20 backdrop-blur-md'
          >
            <ArrowLeft className='w-4 h-4' /> Back to Home
          </a>
        </nav>
      </div>

      {/* HERO SECTION DENGAN GAMBAR BACKGROUND */}
      <header className='relative min-h-[90svh] flex flex-col items-center justify-center text-center px-4 overflow-hidden'>
        {/* Gambar Background Sapaan Hangat */}
        <div className='absolute inset-0 z-0'>
          {/* Ganti URL gambar ini dengan foto kebersamaan tim/lab kalian */}
          <img
            src='https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1920&auto=format&fit=crop'
            alt='Warm Greeting Team Chevalier'
            className='w-full h-full object-cover blur-[2px] scale-105'
          />
          {/* Gradient Overlay: 
            Mulai dari transparan gelap di atas, agak gelap di tengah, 
            dan sepenuhnya sama dengan warna background utama (#0a0a0a) di bawah 
          */}
          <div className='absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/50 via-[#0a0a0a]/80 to-[#0a0a0a]' />
        </div>

        {/* Konten Hero Teks */}
        <motion.div
          style={{ y: headerY, opacity: headerOpacity }}
          className='relative z-20 mt-20 w-full max-w-4xl mx-auto'
        >
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className='inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/10 border border-white/20 text-[#f08519] font-bold text-xs uppercase tracking-widest mb-6 backdrop-blur-md shadow-lg'
          >
            <Rocket className='w-4 h-4' /> Recruitment 2026
          </motion.div>

          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className='text-5xl md:text-7xl lg:text-[6rem] font-black tracking-tighter mb-6 leading-tight drop-shadow-2xl'
          >
            Ignite Your <br className='hidden md:block' />
            <span className='text-transparent bg-clip-text bg-gradient-to-r from-[#f08519] to-orange-400'>
              Potential.
            </span>
          </motion.h1>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className='text-slate-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed drop-shadow-md'
          >
            Ambil langkah pertamamu. Bergabunglah bersama puluhan mahasiswa
            berbakat lainnya untuk membangun masa depan digital.
          </motion.p>
        </motion.div>
      </header>

      {/* KONTEN UTAMA */}
      <main className='relative z-20 max-w-6xl mx-auto px-4 sm:px-6 pt-12 md:pt-20'>
        {/* WHAT WE DO SECTION */}
        <motion.section
          variants={fadeUpVariant}
          initial='hidden'
          whileInView='visible'
          viewport={{ once: true }}
          className='mb-32 text-center max-w-4xl mx-auto'
        >
          <h2 className='text-3xl md:text-5xl font-black mb-6'>
            What We <span className='text-[#f08519]'>Do?</span>
          </h2>
          <p className='text-slate-400 text-lg md:text-xl leading-relaxed font-light'>
            Di Chevalier Lab, kami tidak hanya belajar teori. Kami{' '}
            <strong>meneliti, merancang, dan mengeksekusi</strong> ide-ide
            inovatif menjadi produk teknologi nyata. Mulai dari membangun MVP
            startup, mendesain antarmuka aplikasi, hingga merilis platform yang
            digunakan oleh banyak orang.
          </p>
        </motion.section>

        {/* BENEFITS SECTION */}
        <section className='mb-32'>
          <motion.div
            variants={fadeUpVariant}
            initial='hidden'
            whileInView='visible'
            viewport={{ once: true }}
            className='text-center mb-12'
          >
            <h2 className='text-3xl md:text-5xl font-black mb-4'>
              Membership <span className='text-[#f08519]'>Benefits</span>
            </h2>
            <p className='text-slate-400'>
              Apa yang akan kamu dapatkan selama berada di dalam lab?
            </p>
          </motion.div>

          <div className='grid grid-cols-1 md:grid-cols-3 gap-6 mb-6'>
            {benefits.slice(0, 3).map((benefit, index) => (
              <motion.div
                key={benefit.id}
                variants={fadeUpVariant}
                initial='hidden'
                whileInView='visible'
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className='bg-white/5 border border-white/10 rounded-[2rem] p-8 hover:border-[#f08519]/50 hover:-translate-y-2 transition-all duration-300 shadow-lg group'
              >
                <div className='flex items-center gap-4 mb-6 pb-6 border-b border-white/10 group-hover:border-[#f08519]/30 transition-colors'>
                  <div className='bg-white/5 p-3 rounded-2xl group-hover:bg-[#f08519]/10 transition-colors'>
                    {benefit.icon}
                  </div>
                  <h3 className='font-bold text-xl'>{benefit.title}</h3>
                </div>
                <p className='text-slate-400 leading-relaxed'>{benefit.desc}</p>
              </motion.div>
            ))}
          </div>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-6 md:w-2/3 mx-auto'>
            {benefits.slice(3, 5).map((benefit, index) => (
              <motion.div
                key={benefit.id}
                variants={fadeUpVariant}
                initial='hidden'
                whileInView='visible'
                viewport={{ once: true }}
                transition={{ delay: 0.4 + index * 0.1 }}
                className='bg-white/5 border border-white/10 rounded-[2rem] p-8 hover:border-[#f08519]/50 hover:-translate-y-2 transition-all duration-300 shadow-lg group'
              >
                <div className='flex items-center gap-4 mb-6 pb-6 border-b border-white/10 group-hover:border-[#f08519]/30 transition-colors'>
                  <div className='bg-white/5 p-3 rounded-2xl group-hover:bg-[#f08519]/10 transition-colors'>
                    {benefit.icon}
                  </div>
                  <h3 className='font-bold text-xl'>{benefit.title}</h3>
                </div>
                <p className='text-slate-400 leading-relaxed'>{benefit.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* INTERACTIVE REGISTRATION STEPS */}
        <section className='mb-32'>
          <motion.div
            variants={fadeUpVariant}
            initial='hidden'
            whileInView='visible'
            viewport={{ once: true }}
            className='text-center mb-16'
          >
            <h2 className='text-3xl md:text-5xl font-black mb-4'>
              Route <span className='text-[#f08519]'>Map</span>
            </h2>
            <p className='text-slate-400'>
              Langkah-langkah perjalananmu untuk menjadi bagian dari kami.
            </p>
          </motion.div>

          <motion.div
            variants={fadeUpVariant}
            initial='hidden'
            whileInView='visible'
            viewport={{ once: true }}
            className='flex flex-col lg:flex-row gap-8 lg:gap-12'
          >
            {/* Left Side: Step Buttons */}
            <div className='w-full lg:w-1/3 flex flex-col gap-4'>
              {steps.map((step) => {
                const isActive = activeStep.id === step.id;
                return (
                  <button
                    key={step.id}
                    onClick={() => setActiveStep(step)}
                    className={`flex items-start text-left p-6 rounded-[2rem] transition-all duration-300 border ${
                      isActive
                        ? 'bg-[#f08519] border-[#f08519] shadow-[0_0_30px_rgba(240,133,25,0.3)] scale-105 lg:translate-x-4 z-10'
                        : 'bg-white/5 border-white/10 hover:bg-white/10 text-slate-400 hover:text-white'
                    }`}
                  >
                    <div className='mr-4 mt-1'>
                      <CheckCircle2
                        className={`w-6 h-6 ${isActive ? 'text-white' : 'text-slate-500'}`}
                      />
                    </div>
                    <div>
                      <span
                        className={`text-xs font-bold uppercase tracking-widest block mb-1 ${isActive ? 'text-orange-200' : 'text-[#f08519]'}`}
                      >
                        {step.label}
                      </span>
                      <h3
                        className={`font-black text-xl ${isActive ? 'text-white' : 'text-slate-200'}`}
                      >
                        {step.title}
                      </h3>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Side: Step Content & Image (Interactive) */}
            <div className='w-full lg:w-2/3'>
              <AnimatePresence mode='wait'>
                <motion.div
                  key={activeStep.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4 }}
                  className='bg-white/5 border border-white/10 rounded-[2rem] p-6 md:p-8 h-full flex flex-col shadow-2xl'
                >
                  <div className='w-full aspect-video rounded-2xl overflow-hidden mb-8 border border-white/10 relative'>
                    <img
                      src={activeStep.img}
                      alt={activeStep.title}
                      className='w-full h-full object-cover'
                    />
                    <div className='absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent' />
                    <h3 className='absolute bottom-6 left-6 font-black text-3xl text-white drop-shadow-md'>
                      {activeStep.title}
                    </h3>
                  </div>
                  <p className='text-slate-300 text-lg leading-relaxed flex-grow'>
                    {activeStep.desc}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </section>

        {/* REQUIREMENTS & CTA */}
        <section className='mb-20'>
          <motion.div
            variants={fadeUpVariant}
            initial='hidden'
            whileInView='visible'
            viewport={{ once: true }}
            className='bg-gradient-to-br from-white/5 to-[#f08519]/10 border border-white/10 rounded-[3rem] p-8 md:p-16 relative overflow-hidden shadow-2xl'
          >
            <div className='absolute top-0 right-0 w-[400px] h-[400px] bg-[#f08519]/20 rounded-full blur-[100px] pointer-events-none' />

            <div className='flex flex-col lg:flex-row gap-12 lg:gap-20 relative z-10'>
              {/* Requirements List */}
              <div className='w-full lg:w-1/2'>
                <div className='flex items-center gap-3 mb-8'>
                  <FileBadge className='w-8 h-8 text-[#f08519]' />
                  <h2 className='text-3xl font-black'>Requirements.</h2>
                </div>
                <ul className='space-y-4'>
                  {requirements.map((req, index) => (
                    <li
                      key={index}
                      className='flex items-start gap-4 text-slate-300 bg-black/40 p-4 rounded-2xl border border-white/5 backdrop-blur-sm'
                    >
                      <CheckCircle2 className='w-5 h-5 text-[#f08519] shrink-0 mt-0.5' />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Call to Action */}
              <div className='w-full lg:w-1/2 flex flex-col justify-center text-center lg:text-left'>
                <h2 className='text-4xl md:text-5xl font-black mb-6 leading-tight'>
                  Ready to <br />
                  <span className='text-[#f08519]'>Level Up?</span>
                </h2>
                <p className='text-slate-400 mb-10 text-lg'>
                  Siapkan berkasmu, pastikan portofoliomu rapi, dan jadilah
                  bagian dari perjalanan luar biasa ini.
                </p>

                <button className='bg-[#f08519] hover:bg-orange-500 text-white font-black py-5 px-10 rounded-2xl transition-all duration-300 shadow-[0_0_30px_rgba(240,133,25,0.4)] hover:shadow-[0_0_50px_rgba(240,133,25,0.6)] flex items-center justify-center gap-3 group text-lg w-full md:w-auto'>
                  Submit Application{' '}
                  <Send className='w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform' />
                </button>
                <p className='text-slate-500 text-sm mt-4 text-center lg:text-left'>
                  *Pendaftaran akan dialihkan ke form Google Form resmi.
                </p>
              </div>
            </div>
          </motion.div>
        </section>
      </main>
    </div>
  );
}
