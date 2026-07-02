import React, { useState } from 'react';
import { Link, usePage, router } from '@inertiajs/react';

const MainLayout = ({ children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { url, props } = usePage();

  const user = props.auth?.user;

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
    return 'Manajemen Sistem';
  };

  return (
    // TAMBAHAN: print:bg-[#101010] agar warna latar tetap hitam saat di-print
    <div className="flex h-screen bg-[#101010] text-gray-200 font-sans print:h-auto print:bg-[#101010]">

      {/* SIDEBAR - TAMBAHAN: print:hidden agar tidak ikut ter-print */}
      <aside className={`w-64 bg-[#161616] border-r border-zinc-800 flex flex-col fixed md:relative z-20 h-full transition-transform print:hidden ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
        <div className="h-20 flex items-center px-6 border-b border-zinc-800">
          <h2 className="text-2xl font-bold text-[#F2CA50] flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
            SIPUMA
          </h2>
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
        {/* HEADER ATAS - TAMBAHAN: print:hidden */}
        <header className="h-20 bg-[#161616] border-b border-zinc-800 flex items-center justify-between px-8 print:hidden">
            <button className="md:hidden text-[#F2CA50]" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" /></svg>
            </button>
            <h1 className="text-white font-bold text-lg hidden md:block">{getPageTitle()}</h1>
            <div className="text-sm text-zinc-400 flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 bg-zinc-800 rounded-full p-1.5 text-[#F2CA50]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                <span>{user.name} <span className="text-[#F2CA50]">({user.role})</span></span>
            </div>
        </header>

        {/* BUNGKUSAN KONTEN - TAMBAHAN: print:p-0 agar halaman PDF penuh */}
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
