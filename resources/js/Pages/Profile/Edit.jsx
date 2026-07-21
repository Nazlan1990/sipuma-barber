import React, { useState } from 'react';
import { Head, useForm, usePage } from '@inertiajs/react';
import MainLayout from '@/Components/MainLayout';

export default function Edit({ mustVerifyEmail, status }) {
    const { auth, flash } = usePage().props;
    const user = auth?.user || {};

    // State untuk toggle icon mata (Lihat Password)
    const [showCurrentPassword, setShowCurrentPassword] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    // Form Update Profil
    const { data: profileData, setData: setProfileData, post: postProfile, errors: profileErrors, processing: profileProcessing } = useForm({
        _method: 'patch',
        name: user.name || '',
        email: user.email || '',
        no_hp: user.no_hp || '',
        foto: null,
    });

    // Form Update Password
    const { data: pwdData, setData: setPwdData, put: putPassword, errors: pwdErrors, processing: pwdProcessing, reset: resetPwd } = useForm({
        current_password: '',
        password: '',
        password_confirmation: '',
    });

    const submitProfile = (e) => {
        e.preventDefault();
        postProfile(route('profile.update'));
    };

    const submitPassword = (e) => {
        e.preventDefault();
        putPassword(route('password.update'), {
            preserveScroll: true,
            onSuccess: () => {
                resetPwd();
                // Sembunyikan kembali password setelah berhasil
                setShowCurrentPassword(false);
                setShowNewPassword(false);
                setShowConfirmPassword(false);
            },
        });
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

    return (
        <MainLayout>
            <Head title="Profil Saya - SIPUMA" />

            <div className="space-y-8 animate-fade-in pb-10 max-w-4xl mx-auto">
                {/* HEADER */}
                <div className="bg-[#161616] rounded-3xl p-8 border border-zinc-800 shadow-lg">
                    <h1 className="text-3xl font-black text-white uppercase tracking-widest flex items-center gap-3">
                        <span className="text-[#F2CA50] mr-1">|</span>
                        PROFIL SAYA
                    </h1>
                    <p className="text-zinc-500 mt-2 ml-6 font-medium">Perbarui informasi pribadi dan kata sandi Anda.</p>
                </div>

                {/* NOTIFIKASI */}
                {flash?.message && (
                    <div className="bg-green-500/10 border border-green-500/50 text-green-400 p-4 rounded-xl font-bold">
                        {flash.message}
                    </div>
                )}
                {status === 'password-updated' && (
                    <div className="bg-green-500/10 border border-green-500/50 text-green-400 p-4 rounded-xl font-bold">
                        Kata sandi berhasil diubah!
                    </div>
                )}

                <div className="grid grid-cols-1 gap-8">
                    {/* CARD: INFORMASI PROFIL */}
                    <div className="bg-[#161616] border border-zinc-800 rounded-3xl p-8 shadow-lg">
                        <h2 className="text-xl font-bold text-white mb-6 border-b border-zinc-800 pb-4">Informasi Profil</h2>
                        <form onSubmit={submitProfile} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-zinc-400 text-xs font-bold mb-2 uppercase tracking-wide">Nama Lengkap</label>
                                    <input type="text" value={profileData.name} onChange={(e) => setProfileData('name', e.target.value)} className="w-full bg-[#101010] border border-zinc-800 text-white rounded-xl p-3 focus:outline-none focus:border-[#F2CA50]" />
                                    {profileErrors.name && <p className="text-red-500 text-xs mt-1">{profileErrors.name}</p>}
                                </div>
                                <div>
                                    <label className="block text-zinc-400 text-xs font-bold mb-2 uppercase tracking-wide">Email</label>
                                    <input type="email" value={profileData.email} onChange={(e) => setProfileData('email', e.target.value)} className="w-full bg-[#101010] border border-zinc-800 text-white rounded-xl p-3 focus:outline-none focus:border-[#F2CA50]" />
                                    {profileErrors.email && <p className="text-red-500 text-xs mt-1">{profileErrors.email}</p>}
                                </div>
                                <div>
                                    <label className="block text-zinc-400 text-xs font-bold mb-2 uppercase tracking-wide">Nomor HP</label>
                                    <input type="text" value={profileData.no_hp} onChange={(e) => setProfileData('no_hp', e.target.value)} className="w-full bg-[#101010] border border-zinc-800 text-white rounded-xl p-3 focus:outline-none focus:border-[#F2CA50]" />
                                </div>
                                <div>
                                    <label className="block text-zinc-400 text-xs font-bold mb-2 uppercase tracking-wide">Ganti Foto Profil</label>
                                    <input type="file" accept="image/*" onChange={(e) => setProfileData('foto', e.target.files[0])} className="w-full bg-[#101010] border border-zinc-800 text-zinc-400 rounded-xl p-2 focus:outline-none focus:border-[#F2CA50] file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-zinc-800 file:text-zinc-300 hover:file:bg-zinc-700 cursor-pointer" />
                                </div>
                            </div>
                            <button type="submit" disabled={profileProcessing} className="bg-[#F2CA50] hover:bg-[#d4aa3b] text-black font-black uppercase tracking-wider py-3 px-8 rounded-xl transition-colors">
                                Simpan Profil
                            </button>
                        </form>
                    </div>

                    {/* CARD: UBAH PASSWORD */}
                    <div className="bg-[#161616] border border-zinc-800 rounded-3xl p-8 shadow-lg">
                        <h2 className="text-xl font-bold text-white mb-6 border-b border-zinc-800 pb-4">Ubah Kata Sandi</h2>
                        <form onSubmit={submitPassword} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {/* KATA SANDI SAAT INI */}
                                <div>
                                    <label className="block text-zinc-400 text-xs font-bold mb-2 uppercase tracking-wide">Kata Sandi Saat Ini</label>
                                    <div className="relative">
                                        <input
                                            type={showCurrentPassword ? "text" : "password"}
                                            value={pwdData.current_password}
                                            onChange={(e) => setPwdData('current_password', e.target.value)}
                                            className="w-full bg-[#101010] border border-zinc-800 text-white rounded-xl p-3 pr-10 focus:outline-none focus:border-[#F2CA50]"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                                            className="absolute inset-y-0 right-0 pr-3 flex items-center text-zinc-500 hover:text-zinc-300 transition-colors"
                                        >
                                            {showCurrentPassword ? <EyeSlashIcon /> : <EyeIcon />}
                                        </button>
                                    </div>
                                    {pwdErrors.current_password && <p className="text-red-500 text-xs mt-1">{pwdErrors.current_password}</p>}
                                </div>

                                {/* KATA SANDI BARU */}
                                <div>
                                    <label className="block text-zinc-400 text-xs font-bold mb-2 uppercase tracking-wide">Kata Sandi Baru</label>
                                    <div className="relative">
                                        <input
                                            type={showNewPassword ? "text" : "password"}
                                            value={pwdData.password}
                                            onChange={(e) => setPwdData('password', e.target.value)}
                                            className="w-full bg-[#101010] border border-zinc-800 text-white rounded-xl p-3 pr-10 focus:outline-none focus:border-[#F2CA50]"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowNewPassword(!showNewPassword)}
                                            className="absolute inset-y-0 right-0 pr-3 flex items-center text-zinc-500 hover:text-zinc-300 transition-colors"
                                        >
                                            {showNewPassword ? <EyeSlashIcon /> : <EyeIcon />}
                                        </button>
                                    </div>
                                    {pwdErrors.password && <p className="text-red-500 text-xs mt-1">{pwdErrors.password}</p>}
                                </div>

                                {/* KONFIRMASI SANDI BARU */}
                                <div>
                                    <label className="block text-zinc-400 text-xs font-bold mb-2 uppercase tracking-wide">Konfirmasi Sandi Baru</label>
                                    <div className="relative">
                                        <input
                                            type={showConfirmPassword ? "text" : "password"}
                                            value={pwdData.password_confirmation}
                                            onChange={(e) => setPwdData('password_confirmation', e.target.value)}
                                            className="w-full bg-[#101010] border border-zinc-800 text-white rounded-xl p-3 pr-10 focus:outline-none focus:border-[#F2CA50]"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                            className="absolute inset-y-0 right-0 pr-3 flex items-center text-zinc-500 hover:text-zinc-300 transition-colors"
                                        >
                                            {showConfirmPassword ? <EyeSlashIcon /> : <EyeIcon />}
                                        </button>
                                    </div>
                                    {pwdErrors.password_confirmation && <p className="text-red-500 text-xs mt-1">{pwdErrors.password_confirmation}</p>}
                                </div>
                            </div>
                            <button type="submit" disabled={pwdProcessing} className="bg-zinc-800 hover:bg-zinc-700 text-white font-bold uppercase tracking-wider py-3 px-8 rounded-xl border border-zinc-700 transition-colors">
                                Perbarui Kata Sandi
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
