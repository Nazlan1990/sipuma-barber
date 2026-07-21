import React, { useState } from 'react';
import { Head, router, Link, useForm } from '@inertiajs/react';
import AuthLayout from '@/Components/AuthLayout';

export default function Login() {
    // State untuk toggle icon mata (Lihat Password)
    const [showPassword, setShowPassword] = useState(false);

    // Menggunakan hook useForm agar otomatis terkoneksi ke proses Autentikasi Laravel
    const { data, setData, post, processing, errors } = useForm({
        email: '',
        password: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/login');
    };

    // Komponen SVG untuk Ikon Mata (Reusable)
    const EyeIcon = () => (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
    );

    const EyeSlashIcon = () => (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
        </svg>
    );

    // Menampilkan pesan error jika email/password salah
    const errorInfo = errors.email ? (
        <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-4 rounded-xl flex items-center mb-6 animate-shake">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <span className="text-sm font-medium">{errors.email}</span>
        </div>
    ) : null;

    const loadingInfo = processing ? (
        <div className="bg-zinc-800/50 border border-zinc-700 text-zinc-300 p-4 rounded-xl flex items-center justify-center mb-6">
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-[#F2CA50]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span className="text-sm font-medium tracking-widest uppercase">Otentikasi Berjalan...</span>
        </div>
    ) : null;

    return (
        <AuthLayout>
            <Head title="Login - SIPUMA" />

            <div className="bg-[#161616]/80 backdrop-blur-xl p-8 rounded-2xl border border-white/10 shadow-2xl">
                <h2 className="text-2xl font-bold text-white mb-2">Welcome Back</h2>
                <p className="text-zinc-500 text-sm mb-8">Silakan masuk menggunakan akun karyawan Anda.</p>

                {errorInfo}
                {loadingInfo}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-zinc-400 text-xs font-bold mb-2 uppercase tracking-wider">Alamat Email</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-zinc-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" /></svg>
                            </div>
                            <input
                                type="email"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                placeholder="nama@sipuma.com"
                                className="w-full bg-[#0a0a0a] border border-zinc-800 text-white rounded-xl py-3 pl-11 pr-4 focus:outline-none focus:border-[#F2CA50] focus:ring-1 focus:ring-[#F2CA50] transition-colors placeholder-zinc-700"
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-zinc-400 text-xs font-bold mb-2 uppercase tracking-wider">Kata Sandi</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-zinc-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                            </div>
                            <input
                                type={showPassword ? "text" : "password"}
                                value={data.password}
                                onChange={(e) => setData('password', e.target.value)}
                                placeholder="••••••••"
                                className="w-full bg-[#0a0a0a] border border-zinc-800 text-white rounded-xl py-3 pl-11 pr-12 focus:outline-none focus:border-[#F2CA50] focus:ring-1 focus:ring-[#F2CA50] transition-colors placeholder-zinc-700"
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute inset-y-0 right-0 pr-4 flex items-center text-zinc-500 hover:text-[#F2CA50] transition-colors"
                            >
                                {showPassword ? <EyeSlashIcon /> : <EyeIcon />}
                            </button>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={processing}
                        className="w-full bg-[#F2CA50] hover:bg-[#d4aa3b] disabled:bg-zinc-700 disabled:text-zinc-500 text-black font-black uppercase tracking-widest py-4 rounded-xl shadow-[0_0_15px_rgba(242,202,80,0.2)] hover:shadow-[0_0_20px_rgba(242,202,80,0.4)] transition-all duration-300 transform hover:-translate-y-1 active:translate-y-0"
                    >
                        Masuk Sistem
                    </button>
                    <div className="mt-4 text-center">
                        <Link href="/forgot-password" className="text-zinc-500 hover:text-[#F2CA50] text-xs transition-colors">
                            Lupa password Anda?
                        </Link>
                    </div>
                </form>
            </div>
        </AuthLayout>
    );
}
