import React, { useState, useEffect } from 'react';
import { Link, usePage, router } from '@inertiajs/react';
// 1. Import Transition dari Headless UI
import { Transition } from '@headlessui/react';

const MainLayout = ({ children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { url, props } = usePage();
  const user = props.auth?.user;
  const { flash } = props; // Ambil pesan flash dari Laravel

  // 2. State untuk mengatur muncul/hilangnya Toast Notifikasi
  const [showToast, setShowToast] = useState(false);

  // 3. useEffect untuk memicu Toast jika ada pesan baru
  useEffect(() => {
      if (flash?.message) {
          setShowToast(true);
          // Toast akan hilang otomatis dalam 3 detik
          const timer = setTimeout(() => setShowToast(false), 3000);
          return () => clearTimeout(timer);
      }
  }, [flash]);

  const handleLogout = (e) => {
    e.preventDefault();
    router.post('/logout');
  };

  if (!user) return null;

  const getPageTitle = () => {
    if (url === '/kasir') return 'Menu Kasir Pekerja';
    if (url === '/inventaris') return 'Inventaris Alat';
    if (url === '/dashboard-admin') return 'Dashboard Keuangan';
    if (url === '/laporan-bulanan') return 'Laporan Bulanan';
    if (url === '/inventaris-admin') return 'Manajemen Peralatan';
    if (url === '/staf-barber') return 'Data Staf';
    if (url === '/profile') return 'Profil Saya';
    if (url === '/layanan-admin') return 'Manajemen Layanan';
    return 'Manajemen Sistem';
  };

  return (
    <div className="flex h-screen bg-[#101010] text-gray-200 font-sans print:h-auto print:bg-[#101010] relative">

      {/* --- GLOBAL TOAST NOTIFICATION (MODUL 13) --- */}
      <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-3">
          <Transition
              show={showToast}
              enter="transform transition duration-300 ease-out"
              enterFrom="translate-y-10 opacity-0"
              enterTo="translate-y-0 opacity-100"
              leave="transform transition duration-200 ease-in"
              leaveFrom="translate-y-0 opacity-100"
              leaveTo="translate-y-10 opacity-0"
          >
              <div className="bg-green-500/10 border border-green-500/50 text-green-400 p-4 rounded-xl shadow-[0_0_20px_rgba(34,197,94,0.2)] flex items-center min-w-[300px] backdrop-blur-md">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p className="font-bold text-sm">{flash?.message}</p>
              </div>
          </Transition>
      </div>

      {/* SIDEBAR */}
      <aside className={`w-64 bg-[#161616] border-r border-zinc-800 flex flex-col fixed md:relative z-20 h-full transition-transform print:hidden ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>

        {/* HEADER SIDEBAR & LOGO SIPUMA BARBER */}
        <div className="h-20 flex items-center px-6 border-b border-zinc-800 shrink-0">
            <div className="flex items-center gap-3">
                <div className="w-11 h-11 bg-gradient-to-br from-[#F2CA50]/20 to-transparent rounded-xl flex items-center justify-center border border-[#F2CA50]/30 shadow-[0_0_15px_rgba(242,202,80,0.15)] shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#F2CA50" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 transform -rotate-12 hover:rotate-0 transition-transform duration-300">
                        <circle cx="6" cy="6" r="3"></circle>
                        <circle cx="6" cy="18" r="3"></circle>
                        <line x1="20" y1="4" x2="8.12" y2="15.88"></line>
                        <line x1="14.47" y1="14.48" x2="20" y2="20"></line>
                        <line x1="8.12" y1="8.12" x2="12" y2="12"></line>
                        <path d="M18 10l1-2 2-1-2-1-1-2-1 2-2 1 2 1z" fill="#F2CA50" stroke="none"></path>
                    </svg>
                </div>
                <div>
                    <h1 className="text-[17px] font-black text-white tracking-widest uppercase flex items-center gap-1.5">
                        SIPUMA <span className="text-[#F2CA50]">BARBER</span>
                    </h1>
                    <p className="text-[8px] text-zinc-500 font-bold uppercase tracking-[0.15em] mt-0.5">
                        Management System
                    </p>
                </div>
            </div>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto custom-scrollbar">
          {user.role === 'PEKERJA' && (
            <>
              <NavItem href="/kasir" active={url === '/kasir'} label="Kasir Transaksi" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>} />
              <NavItem href="/inventaris" active={url === '/inventaris'} label="Inventaris Alat" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>} />
            </>
          )}

          {user.role === 'PEMILIK' && (
            <>
              <div className="text-[10px] text-zinc-500 uppercase tracking-widest px-4 mt-6 mb-2">Manajemen Keuangan</div>
              <NavItem href="/dashboard-admin" active={url === '/dashboard-admin'} label="Dashboard Keuangan" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" /><path strokeLinecap="round" strokeLinejoin="round" d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" /></svg>} />
              <NavItem href="/laporan-bulanan" active={url === '/laporan-bulanan'} label="Laporan Bulanan" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>} />

              <div className="text-[10px] text-zinc-500 uppercase tracking-widest px-4 mt-6 mb-2">Manajemen Aset & SDM</div>
              <NavItem href="/inventaris-admin" active={url === '/inventaris-admin'} label="Manajemen Peralatan" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>} />
              <NavItem href="/layanan-admin" active={url === '/layanan-admin'} label="Manajemen Layanan" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M14.121 14.121L19 19m-7-7l-7-7m7 7l-2.828 2.829M7 7l2.828-2.829M14.121 14.121A3 3 0 1017 17a3 3 0 00-2.879-2.879M7 7a3 3 0 10-2.828 2.829A3 3 0 007 7z" /></svg>} />
              <NavItem href="/staf-barber" active={url === '/staf-barber'} label="Data Staf" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>} />
            </>
          )}
        </nav>

        <div className="p-4 border-t border-zinc-800">
          <button onClick={handleLogout} className="w-full flex items-center gap-3 text-zinc-500 hover:text-red-400 text-sm font-medium p-3 transition-colors group">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 transform group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            Keluar Aplikasi
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col overflow-hidden print:overflow-visible">
        {/* HEADER ATAS */}
        <header className="h-20 bg-[#161616] border-b border-zinc-800 flex items-center justify-between px-8 print:hidden shrink-0">
            <button className="md:hidden text-[#F2CA50]" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" /></svg>
            </button>
            <h1 className="text-white font-bold text-lg hidden md:block">{getPageTitle()}</h1>

            {/* LINK MENUJU PROFIL */}
            <Link href="/profile" className="flex items-center gap-3 group cursor-pointer">
                <div className="text-right hidden sm:block">
                    <p className="text-white font-bold text-sm group-hover:text-[#F2CA50] transition-colors leading-tight">{user.name}</p>
                    <p className="text-[#F2CA50] text-[10px] font-black uppercase tracking-widest">{user.role}</p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-zinc-800 flex items-center justify-center overflow-hidden border border-zinc-700 group-hover:border-[#F2CA50] transition-colors shadow-inner">
                    {user.foto ? (
                        <img src={user.foto} alt="Profile" className="w-full h-full object-cover" />
                    ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-zinc-400 group-hover:text-[#F2CA50] transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                    )}
                </div>
            </Link>
        </header>

        {/* BUNGKUSAN KONTEN */}
        <main className="flex-1 overflow-y-auto p-8 print:p-0 print:overflow-visible">{children}</main>
      </div>
    </div>
  );
};

const NavItem = ({ href, active, label, icon }) => (
  <Link href={href} className={`flex items-center px-4 py-3.5 mb-1 rounded-xl transition-all duration-300 group ${active ? 'bg-[#F2CA50] text-black font-bold shadow-[0_0_15px_rgba(242,202,80,0.2)]' : 'text-zinc-400 hover:bg-zinc-800 hover:text-white'}`}>
    <span className={`mr-3 flex items-center justify-center transition-colors duration-300 ${active ? 'text-black' : 'text-zinc-500 group-hover:text-[#F2CA50]'}`}>{icon}</span>
    {label}
  </Link>
);

export default MainLayout;
