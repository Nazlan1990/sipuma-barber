import React, { useState, useEffect, useRef } from 'react';
import { Head, router } from '@inertiajs/react';
import MainLayout from '@/Components/MainLayout';

export default function ManajemenPeralatan({ alat = [], filters = {} }) {

    // ==========================================
    // 1. FITUR SEARCH (SUPER MULUS DENGAN PARTIAL RELOAD)
    // ==========================================
    const [search, setSearch] = useState(filters.search || '');
    const isFirstRender = useRef(true);

    useEffect(() => {
        if (isFirstRender.current) {
            isFirstRender.current = false;
            return;
        }

        const delaySearch = setTimeout(() => {
            router.get('/inventaris-admin', { search: search }, {
                preserveState: true,
                preserveScroll: true, // Mencegah layar lompat ke atas
                replace: true,
                only: ['alat']
            });
        }, 500);

        return () => clearTimeout(delaySearch);
    }, [search]);


    // ==========================================
    // 2. FITUR TAMBAH ALAT (BARU)
    // ==========================================
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [addData, setAddData] = useState({ nama_alat: '', gambar: null });

    const handleAdd = () => {
        if (!addData.nama_alat) {
            alert("Nama alat wajib diisi!");
            return;
        }
        if (!addData.gambar) {
            alert("Gambar alat wajib diupload!");
            return;
        }

        router.post('/inventaris-admin', {
            nama_alat: addData.nama_alat,
            gambar: addData.gambar
        }, {
            forceFormData: true, // Wajib agar file gambar terkirim ke Laravel
            onSuccess: () => {
                setIsAddModalOpen(false);
                setAddData({ nama_alat: '', gambar: null }); // Reset form
            }
        });
    };


    // ==========================================
    // 3. FITUR EDIT ALAT
    // ==========================================
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [editData, setEditData] = useState({ id_alat: '', nama_alat: '', status: '', gambar: null });

    const openEditModal = (item) => {
        setEditData({
            id_alat: item.id_alat,
            nama_alat: item.nama_alat,
            status: item.status,
            gambar: null
        });
        setIsEditModalOpen(true);
    };

    const handleUpdate = () => {
        if (!editData.nama_alat) {
            alert("Nama alat tidak boleh kosong!");
            return;
        }

        router.post(`/inventaris-admin/${editData.id_alat}`, {
            _method: 'put',
            nama_alat: editData.nama_alat,
            status: editData.status,
            gambar: editData.gambar
        }, {
            forceFormData: true,
            onSuccess: () => {
                setIsEditModalOpen(false);
            }
        });
    };

    const getBadgeColor = (status) => {
        const stat = status?.toUpperCase();
        if (stat === 'BAIK') return 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20';
        if (stat === 'RUSAK') return 'bg-red-500/10 text-red-400 border border-red-500/20';
        return 'bg-orange-500/10 text-orange-400 border border-orange-500/20';
    };

    return (
        <MainLayout>
            <Head title="Manajemen Peralatan - SIPUMA" />

            <div className="space-y-8 animate-fade-in pb-10 max-w-7xl mx-auto">

                {/* --- HEADER & PENCARIAN --- */}
                <div className="bg-[#161616] rounded-3xl p-8 border border-zinc-800 shadow-lg flex flex-col md:flex-row justify-between items-start md:items-center relative overflow-hidden gap-6">
                    <div className="relative z-10">
                        <h1 className="text-3xl font-black text-white uppercase tracking-widest flex items-center gap-3">
                            <span className="text-[#F2CA50] mr-1">|</span>
                            MANAJEMEN PERALATAN
                        </h1>
                        <p className="text-zinc-500 mt-2 ml-6 font-medium">Tambah alat baru, edit, & kelola biaya servis perbaikan.</p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto relative z-10">
                        {/* KOTAK PENCARIAN */}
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
                                placeholder="Cari nama alat..."
                                className="w-full bg-[#101010] border border-zinc-700 text-white rounded-xl py-3 pl-10 pr-4 focus:outline-none focus:border-[#F2CA50] transition-colors"
                            />
                        </div>

                        {/* TOMBOL TAMBAH ALAT (Sekarang Berfungsi!) */}
                        <button
                            onClick={() => setIsAddModalOpen(true)}
                            className="bg-[#F2CA50] hover:bg-[#d4aa3b] text-black font-bold py-3 px-6 rounded-xl transition-colors whitespace-nowrap"
                        >
                            + Tambah Alat Baru
                        </button>
                    </div>
                </div>

                {/* --- GRID KARTU PERALATAN --- */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {alat.length > 0 ? (
                        alat.map((item, index) => {
                            const currentStatus = item.status?.toUpperCase() || 'BAIK';
                            const isBaik = currentStatus === 'BAIK';

                            return (
                                <div key={index} className="bg-[#161616] border border-zinc-800 rounded-3xl p-6 flex flex-col group hover:border-zinc-600 transition-colors">

                                    <div className="flex justify-end mb-4">
                                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${getBadgeColor(currentStatus)}`}>
                                            {currentStatus}
                                        </span>
                                    </div>

                                    <div className="w-full h-40 bg-zinc-900 rounded-2xl mb-6 overflow-hidden flex items-center justify-center p-4 relative">
                                        <img
                                            src={item.gambar || `https://ui-avatars.com/api/?name=${item.nama_alat}&background=27272a&color=F2CA50`}
                                            alt={item.nama_alat}
                                            className="object-contain w-full h-full drop-shadow-lg absolute inset-0 p-4"
                                        />
                                    </div>

                                    <div className="flex justify-between items-start mb-6">
                                        <div>
                                            <h3 className="text-white font-bold text-lg">{item.nama_alat}</h3>
                                            <p className="text-zinc-500 text-xs mt-1">ID: {item.id_alat}</p>
                                        </div>

                                        <button
                                            onClick={() => openEditModal(item)}
                                            className="p-2 bg-zinc-800 hover:bg-[#F2CA50] text-zinc-400 hover:text-black rounded-lg transition-colors"
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                                            </svg>
                                        </button>
                                    </div>

                                    <button
                                        className={`w-full py-3 rounded-xl font-bold text-sm transition-colors border
                                            ${isBaik
                                            ? 'bg-transparent border-zinc-800 text-zinc-600 cursor-not-allowed'
                                            : 'bg-transparent border-red-500/50 text-red-400 hover:bg-red-500/10'}`}
                                        disabled={isBaik}
                                    >
                                        {isBaik ? 'Kondisi Normal' : 'Input Biaya Servis'}
                                    </button>
                                </div>
                            );
                        })
                    ) : (
                        <div className="col-span-full py-12 text-center text-zinc-500">
                            Peralatan tidak ditemukan.
                        </div>
                    )}
                </div>
            </div>


            {/* ==========================================
                MODAL: TAMBAH ALAT BARU (BARU DITAMBAHKAN)
            ========================================== */}
            {isAddModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setIsAddModalOpen(false)}></div>
                    <div className="bg-[#161616] border border-zinc-800 rounded-3xl w-full max-w-md relative z-10 overflow-hidden shadow-2xl">
                        <div className="p-6 border-b border-zinc-800 flex justify-between items-center bg-[#101010]">
                            <h3 className="text-white font-black uppercase tracking-wider text-lg">Tambah Alat Baru</h3>
                            <button onClick={() => setIsAddModalOpen(false)} className="text-zinc-500 hover:text-white">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                            </button>
                        </div>

                        <div className="p-6 space-y-5">
                            <div>
                                <label className="block text-zinc-400 text-xs font-bold mb-2 uppercase tracking-wide">Nama Alat <span className="text-red-500">*</span></label>
                                <input
                                    type="text"
                                    value={addData.nama_alat}
                                    onChange={(e) => setAddData({...addData, nama_alat: e.target.value})}
                                    placeholder="Contoh: Hair Dryer Philips"
                                    className="w-full bg-[#101010] border border-zinc-800 text-white rounded-xl p-3 focus:outline-none focus:border-[#F2CA50]"
                                />
                            </div>

                            <div>
                                <label className="block text-zinc-400 text-xs font-bold mb-2 uppercase tracking-wide">Upload Gambar <span className="text-red-500">*</span></label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => setAddData({...addData, gambar: e.target.files[0]})}
                                    className="w-full bg-[#101010] border border-zinc-800 text-zinc-400 rounded-xl p-2 focus:outline-none focus:border-[#F2CA50]
                                    file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-zinc-800 file:text-zinc-300 hover:file:bg-zinc-700 hover:file:text-white cursor-pointer"
                                />
                            </div>
                            <p className="text-[10px] text-zinc-500 mt-2 italic">Catatan: Status alat baru otomatis akan diatur menjadi "BAIK".</p>
                        </div>

                        <div className="p-6 border-t border-zinc-800 flex gap-4 bg-[#101010]">
                            <button onClick={() => setIsAddModalOpen(false)} className="flex-1 py-3 border border-zinc-700 text-zinc-300 hover:bg-zinc-800 rounded-xl font-bold transition-colors">Batal</button>
                            <button onClick={handleAdd} className="flex-1 py-3 bg-[#F2CA50] hover:bg-[#d4aa3b] text-black font-black rounded-xl transition-colors uppercase tracking-wider">Simpan Alat</button>
                        </div>
                    </div>
                </div>
            )}

            {/* ==========================================
                MODAL: EDIT ALAT (SUDAH ADA SEBELUMNYA)
            ========================================== */}
            {isEditModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setIsEditModalOpen(false)}></div>
                    <div className="bg-[#161616] border border-zinc-800 rounded-3xl w-full max-w-md relative z-10 overflow-hidden shadow-2xl">
                        <div className="p-6 border-b border-zinc-800 flex justify-between items-center bg-[#101010]">
                            <h3 className="text-white font-black uppercase tracking-wider text-lg">Edit Alat</h3>
                            <button onClick={() => setIsEditModalOpen(false)} className="text-zinc-500 hover:text-white">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                            </button>
                        </div>

                        <div className="p-6 space-y-5">
                            <div>
                                <label className="block text-zinc-400 text-xs font-bold mb-2 uppercase tracking-wide">Nama Alat</label>
                                <input
                                    type="text"
                                    value={editData.nama_alat}
                                    onChange={(e) => setEditData({...editData, nama_alat: e.target.value})}
                                    className="w-full bg-[#101010] border border-zinc-800 text-white rounded-xl p-3 focus:outline-none focus:border-[#F2CA50]"
                                />
                            </div>
                            <div>
                                <label className="block text-zinc-400 text-xs font-bold mb-2 uppercase tracking-wide">Status Kondisi</label>
                                <select
                                    value={editData.status}
                                    onChange={(e) => setEditData({...editData, status: e.target.value})}
                                    className="w-full bg-[#101010] border border-zinc-800 text-white rounded-xl p-3 focus:outline-none focus:border-[#F2CA50] appearance-none"
                                >
                                    <option value="BAIK">BAIK</option>
                                    <option value="RUSAK">RUSAK</option>
                                    <option value="PERLU SERVIS">PERLU SERVIS</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-zinc-400 text-xs font-bold mb-2 uppercase tracking-wide">Ubah Gambar (Opsional)</label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => setEditData({...editData, gambar: e.target.files[0]})}
                                    className="w-full bg-[#101010] border border-zinc-800 text-zinc-400 rounded-xl p-2 focus:outline-none focus:border-[#F2CA50]
                                    file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-zinc-800 file:text-zinc-300 hover:file:bg-zinc-700 hover:file:text-white cursor-pointer"
                                />
                                <p className="text-[10px] text-zinc-600 mt-2">Biarkan kosong jika tidak ingin mengubah gambar alat.</p>
                            </div>
                        </div>

                        <div className="p-6 border-t border-zinc-800 flex gap-4 bg-[#101010]">
                            <button onClick={() => setIsEditModalOpen(false)} className="flex-1 py-3 border border-zinc-700 text-zinc-300 hover:bg-zinc-800 rounded-xl font-bold transition-colors">Batal</button>
                            <button onClick={handleUpdate} className="flex-1 py-3 bg-[#F2CA50] hover:bg-[#d4aa3b] text-black font-black rounded-xl transition-colors uppercase tracking-wider">Simpan</button>
                        </div>
                    </div>
                </div>
            )}
        </MainLayout>
    );
}
