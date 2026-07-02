import React from 'react';

export default function AuthLayout({ children }) {
    return (
        <div className="flex min-h-screen bg-[#101010]">

            {/* === BAGIAN KIRI: GAMBAR BACKGROUND === */}
            <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-black">
                <img
                    src="/images/bg-login.jpg"
                    alt="Barbershop Background"
                    className="absolute inset-0 w-full h-full object-cover opacity-60 grayscale-[20%]"
                />

                {/* Efek Gradasi agar menyatu dengan form di sebelah kanan */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-[#101010]"></div>

                {/* Teks Slogan Keren di atas gambar */}
                <div className="absolute bottom-20 left-16 right-16 z-10 animate-fade-in">
                    <h2 className="text-5xl font-black text-white mb-6 tracking-wide leading-tight">
                        SISTEM PENCATATAN UANG<br/> DAN MANAJEMEN PERALATAN <span className="text-[#F2CA50]"> BARBERSHOP</span>
                    </h2>
                    <div className="w-16 h-1.5 bg-[#F2CA50] mb-6 rounded-full"></div>
                    <p className="text-zinc-400 text-lg leading-relaxed max-w-md">
                        Sistem Manajemen Kasir & Inventaris eksklusif untuk menjaga kualitas pelayanan Barbershop Anda tetap di level tertinggi.
                    </p>
                </div>
            </div>

            {/* === BAGIAN KANAN: AREA FORM LOGIN === */}
            <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-8 sm:p-12 relative overflow-hidden">
                {/* Cahaya berpendar di pojok */}
                <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-[#F2CA50] opacity-10 blur-[100px] rounded-full pointer-events-none"></div>

                {/* Judul & Logo */}
                <div className="mb-8 text-center relative z-10 w-full max-w-md animate-fade-in-down">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-[#F2CA50] to-[#c29b2b] shadow-[0_0_30px_rgba(242,202,80,0.3)] mb-6">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="black" className="w-8 h-8">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                        </svg>
                    </div>
                    <h1 className="text-3xl font-black text-white tracking-widest uppercase">SIPUMA</h1>
                    <p className="text-[#F2CA50] text-sm tracking-widest mt-1 font-medium">Barbershop System</p>
                </div>

                {/* Di sinilah form Login.jsx akan dimunculkan */}
                <div className="w-full max-w-md relative z-10">
                    {children}
                </div>

                <p className="text-zinc-600 text-xs mt-12 relative z-10 tracking-wider">
                    &copy; 2026 SIPUMA Barbershop. All rights reserved.
                </p>
            </div>

        </div>
    );
}
