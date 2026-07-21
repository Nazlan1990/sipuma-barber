import React, { useState, useEffect, useRef } from 'react';
import { Head, router } from '@inertiajs/react';
import MainLayout from '@/Components/MainLayout';

export default function DataStaf({ staf = [], filters = {} }) {

    // === FITUR SEARCH ===
    const [search, setSearch] = useState(filters.search || '');
    const isFirstRender = useRef(true);

    useEffect(() => {
        if (isFirstRender.current) {
            isFirstRender.current = false;
            return;
        }

        const delaySearch = setTimeout(() => {
            router.get('/staf-barber', { search: search }, {
                preserveState: true,
                preserveScroll: true,
                replace: true,
                only: ['staf']
            });
        }, 500);

        return () => clearTimeout(delaySearch);
    }, [search]);

    // === STATE UNTUK TOGGLE PASSWORD ===
    const [showAddPassword, setShowAddPassword] = useState(false);
    const [showEditPassword, setShowEditPassword] = useState(false);

    // === KOMPONEN IKON MATA ===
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

    // === FITUR TAMBAH STAF ===
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [addData, setAddData] = useState({ name: '', email: '', no_hp: '', role: 'PEKERJA', password: '', foto: null });

    const handleAdd = () => {
        if (!addData.name || !addData.email || !addData.password) {
            alert("Nama, Email, dan Password wajib diisi!");
            return;
        }

        router.post('/staf-barber', {
            name: addData.name,
            email: addData.email,
            no_hp: addData.no_hp,
            role: addData.role,
            password: addData.password,
            foto: addData.foto
        }, {
            forceFormData: true,
            onSuccess: () => {
                setIsAddModalOpen(false);
                setAddData({ name: '', email: '', no_hp: '', role: 'PEKERJA', password: '', foto: null });
                setShowAddPassword(false); // Reset ikon mata
            }
        });
    };

    // === FITUR EDIT STAF ===
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [editData, setEditData] = useState({ id: '', name: '', email: '', no_hp: '', role: '', password: '', foto: null });

    const openEditModal = (user) => {
        setEditData({
            id: user.id,
            name: user.name,
            email: user.email,
            no_hp: user.no_hp || '',
            role: user.role,
            password: '',
            foto: null
        });
        setShowEditPassword(false); // Reset ikon mata setiap kali modal edit dibuka
        setIsEditModalOpen(true);
    };

    const handleUpdate = () => {
        if (!editData.name || !editData.email) {
            alert("Nama dan Email tidak boleh kosong!");
            return;
        }

        router.post(`/staf-barber/${editData.id}`, {
            _method: 'put',
            name: editData.name,
            email: editData.email,
            no_hp: editData.no_hp,
            role: editData.role,
            password: editData.password,
            foto: editData.foto
        }, {
            forceFormData: true,
            onSuccess: () => {
                setIsEditModalOpen(false);
            }
        });
    };

    // === FITUR HAPUS STAF ===
    const handleDelete = (id, name) => {
        if (confirm(`Peringatan: Apakah Anda yakin ingin menghapus akun staf "${name}"?`)) {
            router.delete(`/staf-barber/${id}`);
        }
    };

    // === FITUR APPROVE RESET PASSWORD ===
    const handleApproveReset = (id) => {
        if (confirm('Yakin ingin mereset password staf ini menjadi: Sipuma123! ?')) {
            router.post(`/staf-barber/${id}/approve-reset`);
        }
    };

    return (
        <MainLayout>
            <Head title="Manajemen Data Staf - SIPUMA" />

            <div className="space-y-8 animate-fade-in pb-10 max-w-7xl mx-auto">

                {/* --- HEADER & PENCARIAN --- */}
                <div className="bg-[#161616] rounded-3xl p-8 border border-zinc-800 shadow-lg flex flex-col md:flex-row justify-between items-start md:items-center relative overflow-hidden gap-6">
                    <div className="relative z-10">
                        <h1 className="text-3xl font-black text-white uppercase tracking-widest flex items-center gap-3">
                            <span className="text-[#F2CA50] mr-1">|</span>
                            MANAJEMEN DATA STAF
                        </h1>
                        <p className="text-zinc-500 mt-2 ml-6 font-medium">Kelola data pekerja, role, dan info kontak mereka.</p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto relative z-10">
                        <div className="relative w-full sm:w-64">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-zinc-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </div>
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Cari nama staf..."
                                className="w-full bg-[#101010] border border-zinc-700 text-white rounded-xl py-3 pl-10 pr-4 focus:outline-none focus:border-[#F2CA50] transition-colors"
                            />
                        </div>

                        <button
                            onClick={() => setIsAddModalOpen(true)}
                            className="bg-[#F2CA50] hover:bg-[#d4aa3b] text-black font-bold py-3 px-6 rounded-xl transition-colors whitespace-nowrap"
                        >
                            + Tambah Staf
                        </button>
                    </div>
                </div>

                {/* --- GRID KARTU DATA STAF --- */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {staf.length > 0 ? (
                        staf.map((user, index) => {
                            const dummyImage = index % 2 === 0 ? '/images/barber1.jpg' : '/images/barber2.jpg';

                            return (
                                <div key={user.id || index} className="bg-[#161616] border border-zinc-800 rounded-3xl p-6 flex flex-col hover:border-zinc-600 transition-colors">

                                    <div className="flex items-center gap-4 mb-6">
                                        <div className="w-16 h-16 rounded-2xl bg-zinc-800 flex items-center justify-center border border-zinc-700 shrink-0 overflow-hidden shadow-inner">
                                            <img
                                                src={user.foto || dummyImage}
                                                alt={user.name}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>

                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-3 mb-1">
                                                <h3 className="text-white font-bold text-xl truncate">{user.name}</h3>
                                                <span className="px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-widest bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 shrink-0">
                                                    Aktif
                                                </span>
                                            </div>
                                            <p className="text-[#F2CA50] text-xs font-black uppercase tracking-widest">
                                                {user.role === 'PEMILIK' ? 'MASTER BARBER (ADMIN)' : 'JUNIOR BARBER'}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="bg-[#101010] border border-zinc-800/50 rounded-2xl p-4 flex items-center gap-4 mb-6">
                                        <div className="p-3 bg-zinc-800/50 rounded-xl text-zinc-400">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                            </svg>
                                        </div>
                                        <div className="min-w-0">
                                            <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest mb-0.5">Informasi Akun</p>
                                            <p className="text-white font-bold text-sm truncate">{user.email}</p>
                                        </div>
                                    </div>

                                    {/* === NOTIFIKASI MINTA RESET PASSWORD === */}
                                    {user.reset_status === 'pending' && (
                                        <div className="bg-yellow-500/10 border border-yellow-500/30 p-4 mb-6 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                                            <div className="flex items-center gap-3">
                                                <div className="p-2 bg-yellow-500/20 rounded-lg text-yellow-500">
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                                    </svg>
                                                </div>
                                                <div>
                                                    <p className="text-yellow-500 font-bold text-sm">Minta Reset Password!</p>
                                                    <p className="text-yellow-500/70 text-[10px] uppercase tracking-wider mt-0.5">Butuh Persetujuan</p>
                                                </div>
                                            </div>
                                            <button
                                                onClick={() => handleApproveReset(user.id)}
                                                className="w-full sm:w-auto bg-yellow-500 hover:bg-yellow-600 text-black px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-colors"
                                            >
                                                Setujui & Reset
                                            </button>
                                        </div>
                                    )}

                                    <div className="flex gap-3 mt-auto">
                                        <button
                                            onClick={() => openEditModal(user)}
                                            className="flex-1 py-3 bg-zinc-800/50 hover:bg-zinc-800 text-white font-bold rounded-xl border border-zinc-700 transition-colors text-sm"
                                        >
                                            Edit Profil
                                        </button>
                                        <button
                                            onClick={() => handleDelete(user.id, user.name)}
                                            className="p-3 bg-red-500/10 hover:bg-red-500/20 text-red-500 rounded-xl border border-red-500/20 transition-colors"
                                            title="Hapus Staf"
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            );
                        })
                    ) : (
                        <div className="col-span-full py-12 text-center text-zinc-500 bg-[#161616] rounded-3xl border border-zinc-800">
                            Belum ada data staf ditemukan.
                        </div>
                    )}
                </div>
            </div>

            {/* === MODAL: TAMBAH STAF === */}
            {isAddModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setIsAddModalOpen(false)}></div>
                    <div className="bg-[#161616] border border-zinc-800 rounded-3xl w-full max-w-md relative z-10 overflow-hidden shadow-2xl">
                        <div className="p-6 border-b border-zinc-800 flex justify-between items-center bg-[#101010]">
                            <h3 className="text-white font-black uppercase tracking-wider text-lg">Tambah Staf Baru</h3>
                            <button onClick={() => setIsAddModalOpen(false)} className="text-zinc-500 hover:text-white">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                            </button>
                        </div>

                        <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto custom-scrollbar">
                            <div>
                                <label className="block text-zinc-400 text-xs font-bold mb-2 uppercase tracking-wide">Nama Lengkap <span className="text-red-500">*</span></label>
                                <input type="text" value={addData.name} onChange={(e) => setAddData({...addData, name: e.target.value})} className="w-full bg-[#101010] border border-zinc-800 text-white rounded-xl p-3 focus:outline-none focus:border-[#F2CA50]" />
                            </div>
                            <div>
                                <label className="block text-zinc-400 text-xs font-bold mb-2 uppercase tracking-wide">Email (Untuk Login) <span className="text-red-500">*</span></label>
                                <input type="email" value={addData.email} onChange={(e) => setAddData({...addData, email: e.target.value})} className="w-full bg-[#101010] border border-zinc-800 text-white rounded-xl p-3 focus:outline-none focus:border-[#F2CA50]" />
                            </div>
                            <div>
                                <label className="block text-zinc-400 text-xs font-bold mb-2 uppercase tracking-wide">Nomor HP</label>
                                <input type="text" value={addData.no_hp} onChange={(e) => setAddData({...addData, no_hp: e.target.value})} className="w-full bg-[#101010] border border-zinc-800 text-white rounded-xl p-3 focus:outline-none focus:border-[#F2CA50]" />
                            </div>
                            <div>
                                <label className="block text-zinc-400 text-xs font-bold mb-2 uppercase tracking-wide">Role Akses <span className="text-red-500">*</span></label>
                                <select value={addData.role} onChange={(e) => setAddData({...addData, role: e.target.value})} className="w-full bg-[#101010] border border-zinc-800 text-white rounded-xl p-3 focus:outline-none focus:border-[#F2CA50] appearance-none">
                                    <option value="PEKERJA">PEKERJA (Kasir & Inventaris)</option>
                                    <option value="PEMILIK">PEMILIK (Full Akses Laporan)</option>
                                </select>
                            </div>

                            {/* BAGIAN PASSWORD DENGAN IKON MATA */}
                            <div>
                                <label className="block text-zinc-400 text-xs font-bold mb-2 uppercase tracking-wide">Password Default <span className="text-red-500">*</span></label>
                                <div className="relative">
                                    <input
                                        type={showAddPassword ? "text" : "password"}
                                        value={addData.password}
                                        onChange={(e) => setAddData({...addData, password: e.target.value})}
                                        placeholder="Minimal 8 karakter"
                                        className="w-full bg-[#101010] border border-zinc-800 text-white rounded-xl p-3 pr-10 focus:outline-none focus:border-[#F2CA50]"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowAddPassword(!showAddPassword)}
                                        className="absolute inset-y-0 right-0 pr-3 flex items-center text-zinc-500 hover:text-zinc-300 transition-colors"
                                    >
                                        {showAddPassword ? <EyeSlashIcon /> : <EyeIcon />}
                                    </button>
                                </div>
                            </div>

                            {/* FOTO UPLOAD DI POP-UP TAMBAH */}
                            <div>
                                <label className="block text-zinc-400 text-xs font-bold mb-2 uppercase tracking-wide">Foto Profil (Opsional)</label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => setAddData({...addData, foto: e.target.files[0]})}
                                    className="w-full bg-[#101010] border border-zinc-800 text-zinc-400 rounded-xl p-2 focus:outline-none focus:border-[#F2CA50]
                                    file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-zinc-800 file:text-zinc-300 hover:file:bg-zinc-700 hover:file:text-white cursor-pointer"
                                />
                            </div>
                        </div>

                        <div className="p-6 border-t border-zinc-800 flex gap-4 bg-[#101010]">
                            <button onClick={() => setIsAddModalOpen(false)} className="flex-1 py-3 border border-zinc-700 text-zinc-300 hover:bg-zinc-800 rounded-xl font-bold transition-colors">Batal</button>
                            <button onClick={handleAdd} className="flex-1 py-3 bg-[#F2CA50] hover:bg-[#d4aa3b] text-black font-black rounded-xl transition-colors uppercase tracking-wider">Simpan</button>
                        </div>
                    </div>
                </div>
            )}

            {/* === MODAL: EDIT STAF === */}
            {isEditModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setIsEditModalOpen(false)}></div>
                    <div className="bg-[#161616] border border-zinc-800 rounded-3xl w-full max-w-md relative z-10 overflow-hidden shadow-2xl">
                        <div className="p-6 border-b border-zinc-800 flex justify-between items-center bg-[#101010]">
                            <h3 className="text-white font-black uppercase tracking-wider text-lg">Edit Data Staf</h3>
                            <button onClick={() => setIsEditModalOpen(false)} className="text-zinc-500 hover:text-white">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                            </button>
                        </div>

                        <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto custom-scrollbar">
                            <div>
                                <label className="block text-zinc-400 text-xs font-bold mb-2 uppercase tracking-wide">Nama Lengkap</label>
                                <input type="text" value={editData.name} onChange={(e) => setEditData({...editData, name: e.target.value})} className="w-full bg-[#101010] border border-zinc-800 text-white rounded-xl p-3 focus:outline-none focus:border-[#F2CA50]" />
                            </div>
                            <div>
                                <label className="block text-zinc-400 text-xs font-bold mb-2 uppercase tracking-wide">Email</label>
                                <input type="email" value={editData.email} onChange={(e) => setEditData({...editData, email: e.target.value})} className="w-full bg-[#101010] border border-zinc-800 text-white rounded-xl p-3 focus:outline-none focus:border-[#F2CA50]" />
                            </div>
                            <div>
                                <label className="block text-zinc-400 text-xs font-bold mb-2 uppercase tracking-wide">Nomor HP</label>
                                <input type="text" value={editData.no_hp} onChange={(e) => setEditData({...editData, no_hp: e.target.value})} className="w-full bg-[#101010] border border-zinc-800 text-white rounded-xl p-3 focus:outline-none focus:border-[#F2CA50]" />
                            </div>
                            <div>
                                <label className="block text-zinc-400 text-xs font-bold mb-2 uppercase tracking-wide">Role Akses</label>
                                <select value={editData.role} onChange={(e) => setEditData({...editData, role: e.target.value})} className="w-full bg-[#101010] border border-zinc-800 text-white rounded-xl p-3 focus:outline-none focus:border-[#F2CA50] appearance-none">
                                    <option value="PEKERJA">PEKERJA (Kasir & Inventaris)</option>
                                    <option value="PEMILIK">PEMILIK (Full Akses Laporan)</option>
                                </select>
                            </div>

                            {/* BAGIAN PASSWORD DENGAN IKON MATA */}
                            <div className="p-4 bg-zinc-900/50 rounded-xl border border-zinc-800/50">
                                <label className="block text-zinc-400 text-xs font-bold mb-2 uppercase tracking-wide">Ubah Password (Opsional)</label>
                                <div className="relative">
                                    <input
                                        type={showEditPassword ? "text" : "password"}
                                        value={editData.password}
                                        onChange={(e) => setEditData({...editData, password: e.target.value})}
                                        placeholder="Kosongkan jika tidak diganti"
                                        className="w-full bg-[#101010] border border-zinc-800 text-white rounded-xl p-3 pr-10 focus:outline-none focus:border-[#F2CA50]"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowEditPassword(!showEditPassword)}
                                        className="absolute inset-y-0 right-0 pr-3 flex items-center text-zinc-500 hover:text-zinc-300 transition-colors"
                                    >
                                        {showEditPassword ? <EyeSlashIcon /> : <EyeIcon />}
                                    </button>
                                </div>
                            </div>

                            {/* FOTO UPLOAD DI POP-UP EDIT */}
                            <div>
                                <label className="block text-zinc-400 text-xs font-bold mb-2 uppercase tracking-wide">Ubah Foto Profil (Opsional)</label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => setEditData({...editData, foto: e.target.files[0]})}
                                    className="w-full bg-[#101010] border border-zinc-800 text-zinc-400 rounded-xl p-2 focus:outline-none focus:border-[#F2CA50]
                                    file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-zinc-800 file:text-zinc-300 hover:file:bg-zinc-700 hover:file:text-white cursor-pointer"
                                />
                                <p className="text-[10px] text-zinc-600 mt-2">Biarkan kosong jika tidak ingin mengubah foto profil.</p>
                            </div>
                        </div>

                        <div className="p-6 border-t border-zinc-800 flex gap-4 bg-[#101010]">
                            <button onClick={() => setIsEditModalOpen(false)} className="flex-1 py-3 border border-zinc-700 text-zinc-300 hover:bg-zinc-800 rounded-xl font-bold transition-colors">Batal</button>
                            <button onClick={handleUpdate} className="flex-1 py-3 bg-[#F2CA50] hover:bg-[#d4aa3b] text-black font-black rounded-xl transition-colors uppercase tracking-wider">Simpan Perubahan</button>
                        </div>
                    </div>
                </div>
            )}
        </MainLayout>
    );
}
