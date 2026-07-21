import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AuthLayout from '@/Components/AuthLayout';

export default function ForgotPassword({ status }) {
    // Menggunakan useForm dari Inertia menggantikan useState biasa
    const { data, setData, post, processing, errors } = useForm({
        email: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        // Mengirim data ke route Laravel yang sudah kita buat
        post(route('password.request.admin'));
    };

    return (
        <AuthLayout>
            <Head title="Lupa Password - SIPUMA" />

            <div className="bg-[#161616]/80 backdrop-blur-xl p-8 rounded-2xl border border-white/10 shadow-2xl">
                <h2 className="text-2xl font-bold text-white mb-2">Lupa Password?</h2>
                <p className="text-zinc-500 text-sm mb-8">
                    Masukkan email Anda dan kami akan mengirimkan instruksi untuk mengatur ulang kata sandi Anda.
                </p>

                {/* Menampilkan pesan sukses dari server */}
                {status && (
                    <div className="bg-green-500/10 border border-green-500/50 text-green-400 p-4 rounded-xl flex items-center mb-6 text-sm">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {status}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-zinc-400 text-xs font-bold mb-2 uppercase tracking-wider">Alamat Email</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-zinc-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                                </svg>
                            </div>
                            <input
                                type="email"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                placeholder="nama@sipuma.com"
                                className={`w-full bg-[#0a0a0a] border ${errors.email ? 'border-red-500' : 'border-zinc-800'} text-white rounded-xl py-3 pl-11 pr-4 focus:outline-none focus:border-[#F2CA50] focus:ring-1 focus:ring-[#F2CA50] transition-colors placeholder-zinc-700`}
                                required
                            />
                        </div>
                        {/* Menampilkan pesan error validasi email dari server */}
                        {errors.email && (
                            <p className="text-red-500 text-xs mt-2">{errors.email}</p>
                        )}
                    </div>

                    <button
                        type="submit"
                        disabled={processing}
                        className="w-full bg-[#F2CA50] hover:bg-[#d4aa3b] disabled:bg-zinc-700 disabled:text-zinc-500 text-black font-black uppercase tracking-widest py-4 rounded-xl shadow-[0_0_15px_rgba(242,202,80,0.2)] transition-all duration-300"
                    >
                        {processing ? 'Mengirim...' : 'Kirim Permintaan'}
                    </button>
                </form>

                <div className="mt-8 text-center">
                    <Link href="/login" className="text-zinc-500 hover:text-white text-sm transition-colors">
                        &larr; Kembali ke Login
                    </Link>
                </div>
            </div>
        </AuthLayout>
    );
}
