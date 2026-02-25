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
  Send,
  FileText,
  X,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';

// --- DATA PERSYARATAN (Untuk Pop-up Modal) ---
const requirements = [
  'Mahasiswa aktif Telkom University (S1/D3).',
  'Curriculum Vitae (CV) & Portfolio (Creative/Tech) terbaru.',
  'KHS & Transkrip Nilai terakhir.',
  'Surat Keterangan Mahasiswa Aktif (Igracias).',
  'Memiliki passion yang kuat di bidang teknologi dan inovasi.',
  'Berkomitmen tinggi untuk mengikuti seluruh rangkaian kegiatan lab.',
];

export default function RegistrationPage() {
  const [isReqModalOpen, setIsReqModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });
  const headerY = useTransform(scrollYProgress, [0, 0.5], ['0%', '20%']);
  const headerOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  const fadeUpVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  // Simulasi Submit Form
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulasi loading 2 detik lalu sukses
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 2000);
  };

  return (
    <div
      ref={containerRef}
      className='min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-[#f08519] selection:text-white overflow-x-hidden relative pb-20'
    >
      {/* NOISE BACKGROUND & ORBS */}
      <div className="fixed inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none mix-blend-overlay z-0"></div>
      <div className='fixed top-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-[#f08519] rounded-full blur-[150px] opacity-10 mix-blend-screen pointer-events-none z-0'></div>
      <div className='fixed bottom-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-orange-600 rounded-full blur-[150px] opacity-10 mix-blend-screen pointer-events-none z-0'></div>

      {/* NAVBAR */}
      <nav className='relative z-40 flex items-center justify-between px-4 sm:px-6 py-6 max-w-7xl mx-auto border-b border-white/10'>
        <a
          href='/'
          className='flex items-center gap-2 font-black text-xl tracking-tighter cursor-pointer hover:opacity-80 transition-opacity drop-shadow-md'
        >
          <Layers className='w-6 h-6 text-[#f08519]' />
          <span className='hidden sm:inline'>CHEVALIER LAB</span>
        </a>
        <a
          href='/join'
          className='flex items-center gap-2 text-sm font-bold text-slate-400 hover:text-white transition-colors bg-white/5 px-4 py-2 rounded-full border border-white/10 backdrop-blur-md'
        >
          <ArrowLeft className='w-4 h-4' /> Back to Route Map
        </a>
      </nav>

      <main className='relative z-10 max-w-4xl mx-auto px-4 sm:px-6 pt-12 md:pt-16'>
        {/* HEADER SECTION */}
        <motion.div
          style={{ y: headerY, opacity: headerOpacity }}
          className='text-center mb-12'
        >
          <span className='text-[#f08519] font-bold text-sm tracking-widest uppercase mb-4 block'>
            Forms
          </span>
          <h1 className='text-4xl md:text-6xl font-black tracking-tighter mb-8 leading-tight'>
            Complete your{' '}
            <span className='text-transparent bg-clip-text bg-gradient-to-r from-[#f08519] to-orange-400'>
              registration
            </span>
          </h1>

          <button
            onClick={() => setIsReqModalOpen(true)}
            className='inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#f08519] text-[#f08519] font-bold text-sm hover:bg-[#f08519] hover:text-white transition-all shadow-[0_0_15px_rgba(240,133,25,0.2)] hover:shadow-[0_0_30px_rgba(240,133,25,0.4)] bg-[#f08519]/5 backdrop-blur-sm'
          >
            <AlertCircle className='w-4 h-4' /> Lihat Persyaratan
          </button>
        </motion.div>

        {/* FORM SECTION */}
        <motion.div
          variants={fadeUpVariant}
          initial='hidden'
          animate='visible'
          className='bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-6 md:p-12 shadow-2xl relative overflow-hidden'
        >
          {/* Form Content */}
          <AnimatePresence mode='wait'>
            {!isSuccess ? (
              <motion.form
                key='form'
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                onSubmit={handleSubmit}
                className='space-y-6 md:space-y-8'
              >
                <div className='grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8'>
                  {/* Nama Lengkap */}
                  <div className='flex flex-col gap-2'>
                    <label className='text-sm font-bold text-slate-300'>
                      Nama Lengkap <span className='text-[#f08519]'>*</span>
                    </label>
                    <input
                      type='text'
                      required
                      placeholder='Masukkan Nama...'
                      className='w-full bg-black/50 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-[#f08519] text-white transition-all focus:shadow-[0_0_20px_rgba(240,133,25,0.2)] placeholder:text-slate-600'
                    />
                  </div>

                  {/* NIM */}
                  <div className='flex flex-col gap-2'>
                    <label className='text-sm font-bold text-slate-300'>
                      NIM <span className='text-[#f08519]'>*</span>
                    </label>
                    <input
                      type='number'
                      required
                      placeholder='Masukkan NIM...'
                      className='w-full bg-black/50 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-[#f08519] text-white transition-all focus:shadow-[0_0_20px_rgba(240,133,25,0.2)] placeholder:text-slate-600 appearance-none m-0'
                    />
                  </div>

                  {/* Program Studi */}
                  <div className='flex flex-col gap-2'>
                    <label className='text-sm font-bold text-slate-300'>
                      Program Studi (ex: D3 RPLA){' '}
                      <span className='text-[#f08519]'>*</span>
                    </label>
                    <input
                      type='text'
                      required
                      placeholder='Program Studi...'
                      className='w-full bg-black/50 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-[#f08519] text-white transition-all focus:shadow-[0_0_20px_rgba(240,133,25,0.2)] placeholder:text-slate-600'
                    />
                  </div>

                  {/* Link CV */}
                  <div className='flex flex-col gap-2'>
                    <label className='text-sm font-bold text-slate-300'>
                      CV <span className='text-[#f08519]'>*</span>
                    </label>
                    <div className='relative'>
                      <div className='absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none'>
                        <FileText className='h-5 w-5 text-slate-500' />
                      </div>
                      <input
                        type='url'
                        required
                        placeholder='Masukkan link CV (Gdrive/Drive)...'
                        className='w-full bg-black/50 border border-white/10 rounded-2xl pl-12 pr-5 py-4 outline-none focus:border-[#f08519] text-white transition-all focus:shadow-[0_0_20px_rgba(240,133,25,0.2)] placeholder:text-slate-600'
                      />
                    </div>
                  </div>

                  {/* Semester */}
                  <div className='flex flex-col gap-2'>
                    <label className='text-sm font-bold text-slate-300'>
                      Semester <span className='text-[#f08519]'>*</span>
                    </label>
                    <select
                      required
                      className='w-full bg-black/50 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-[#f08519] text-slate-300 transition-all focus:shadow-[0_0_20px_rgba(240,133,25,0.2)] cursor-pointer appearance-none'
                    >
                      <option value='' disabled selected hidden>
                        Pilih Semester
                      </option>
                      <option value='1'>Semester 1</option>
                      <option value='2'>Semester 2</option>
                      <option value='3'>Semester 3</option>
                      <option value='4'>Semester 4</option>
                      <option value='5'>Semester 5</option>
                      <option value='6'>Semester 6</option>
                    </select>
                  </div>

                  {/* Portofolio */}
                  <div className='flex flex-col gap-2'>
                    <label className='text-sm font-bold text-slate-300'>
                      Portofolio (opsional)
                    </label>
                    <input
                      type='url'
                      placeholder='Masukkan link Portofolio...'
                      className='w-full bg-black/50 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-[#f08519] text-white transition-all focus:shadow-[0_0_20px_rgba(240,133,25,0.2)] placeholder:text-slate-600'
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <div className='pt-6 border-t border-white/5'>
                  <button
                    type='submit'
                    disabled={isSubmitting}
                    className='w-full bg-[#f08519] hover:bg-orange-500 text-white font-black py-5 rounded-2xl transition-all duration-300 shadow-[0_0_30px_rgba(240,133,25,0.4)] hover:shadow-[0_0_50px_rgba(240,133,25,0.6)] flex items-center justify-center gap-3 text-lg disabled:opacity-70 disabled:cursor-not-allowed group relative overflow-hidden'
                  >
                    {isSubmitting ? (
                      <span className='flex items-center gap-2'>
                        <div className='w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin'></div>{' '}
                        Processing...
                      </span>
                    ) : (
                      <>
                        <span className='relative z-10'>
                          SUBMIT APPLICATION
                        </span>
                        <Send className='w-5 h-5 relative z-10 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform' />
                      </>
                    )}
                  </button>
                </div>
              </motion.form>
            ) : (
              // Success State
              <motion.div
                key='success'
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className='flex flex-col items-center justify-center text-center py-12'
              >
                <div className='w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mb-6 border border-green-500/50 shadow-[0_0_50px_rgba(34,197,94,0.3)]'>
                  <CheckCircle2 className='w-12 h-12 text-green-500' />
                </div>
                <h2 className='text-3xl font-black mb-4'>
                  Application Submitted!
                </h2>
                <p className='text-slate-400 mb-8 max-w-md'>
                  Terima kasih telah mendaftar. Kami telah menerima datamu dan
                  akan segera mengirimkan informasi tahap selanjutnya melalui
                  email.
                </p>
                <a
                  href='/'
                  className='bg-white/10 hover:bg-white/20 text-white font-bold py-3 px-8 rounded-full transition-colors border border-white/10'
                >
                  Kembali ke Beranda
                </a>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </main>

      {/* POP-UP MODAL PERSYARATAN */}
      <AnimatePresence>
        {isReqModalOpen && (
          <div className='fixed inset-0 z-[100] flex items-center justify-center px-4'>
            {/* Backdrop Blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsReqModalOpen(false)}
              className='absolute inset-0 bg-black/60 backdrop-blur-md'
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className='relative w-full max-w-lg bg-[#0a0a0a] border border-white/10 rounded-[2rem] p-6 md:p-8 shadow-[0_0_50px_rgba(0,0,0,0.5)] z-10'
            >
              <button
                onClick={() => setIsReqModalOpen(false)}
                className='absolute top-6 right-6 p-2 bg-white/5 hover:bg-white/10 rounded-full text-slate-400 hover:text-white transition-colors'
              >
                <X className='w-5 h-5' />
              </button>

              <h3 className='text-2xl font-black mb-6 flex items-center gap-3'>
                <FileText className='text-[#f08519]' /> Requirements
              </h3>

              <ul className='space-y-4'>
                {requirements.map((req, index) => (
                  <li
                    key={index}
                    className='flex items-start gap-4 text-slate-300 bg-white/5 p-4 rounded-xl border border-white/5'
                  >
                    <CheckCircle2 className='w-5 h-5 text-[#f08519] shrink-0 mt-0.5' />
                    <span className='text-sm md:text-base'>{req}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => setIsReqModalOpen(false)}
                className='w-full mt-8 bg-white/10 hover:bg-white/20 text-white font-bold py-4 rounded-xl transition-colors'
              >
                Saya Mengerti
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
