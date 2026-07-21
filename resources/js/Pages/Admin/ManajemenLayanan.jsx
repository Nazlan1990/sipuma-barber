import React, { useState } from 'react';
import { Head, router, usePage } from '@inertiajs/react';
import MainLayout from '@/Components/MainLayout';

export default function ManajemenLayanan({ layanans = [] }) {
    const { flash } = usePage().props;

    // === FITUR TAMBAH LAYANAN ===
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [addData, setAddData] = useState({ nama_layanan: '', harga: '' });

    const handleAdd = () => {
        if (!addData.nama_layanan || !addData.harga) {
            alert("Nama Layanan dan Harga wajib diisi!");
            return;
        }

        router.post('/layanan-admin', addData, {
            onSuccess: () => {
                setIsAddModalOpen(false);
                setAddData({ nama_layanan: '', harga: '' });
            }
        });
    };

    // === FITUR EDIT LAYANAN ===
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [editData, setEditData] = useState({ id: '', nama_layanan: '', harga: '' });

    const openEditModal = (layanan) => {
        setEditData({
            id: layanan.id,
            nama_layanan: layanan.nama_layanan,
            harga: layanan.harga,
        });
        setIsEditModalOpen(true);
    };

    const handleUpdate = () => {
        if (!editData.nama_layanan || !editData.harga) {
            alert("Nama Layanan dan Harga tidak boleh kosong!");
            return;
        }

        router.put(`/layanan-admin/${editData.id}`, editData, {
            onSuccess: () => setIsEditModalOpen(false)
        });
    };

    // === FITUR HAPUS LAYANAN ===
    const handleDelete = (id, nama) => {
        if (confirm(`Peringatan: Apakah Anda yakin ingin menghapus layanan "${nama}"?`)) {
            router.delete(`/layanan-admin/${id}`);
        }
    };

    // Format Rupiah
    const formatRupiah = (angka) => {
        return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(angka);
    };

    return (
        <MainLayout>
            <Head title="Manajemen Layanan - SIPUMA" />

            <div className="space-y-8 animate-fade-in pb-10 max-w-7xl mx-auto">
                {/* --- HEADER --- */}
                <div className="bg-[#161616] rounded-3xl p-8 border border-zinc-800 shadow-lg flex flex-col md:flex-row justify-between items-start md:items-center relative overflow-hidden gap-6">
                    <div className="relative z-10">
                        <h1 className="text-3xl font-black text-white uppercase tracking-widest flex items-center gap-3">
                            <span className="text-[#F2CA50] mr-1">|</span>
                            MANAJEMEN LAYANAN
                        </h1>
                        <p className="text-zinc-500 mt-2 ml-6 font-medium">Kelola daftar layanan potong rambut dan harganya.</p>
                    </div>

                    <button
                        onClick={() => setIsAddModalOpen(true)}
                        className="bg-[#F2CA50] hover:bg-[#d4aa3b] text-black font-bold py-3 px-6 rounded-xl transition-colors whitespace-nowrap"
                    >
                        + Tambah Layanan
                    </button>
                </div>

                {/* NOTIFIKASI */}
                {flash?.message && (
                    <div className="bg-green-500/10 border border-green-500/50 text-green-400 p-4 rounded-xl font-bold">
                        {flash.message}
                    </div>
                )}

                {/* --- GRID KARTU LAYANAN --- */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {layanans.length > 0 ? (
                        layanans.map((layanan) => (
                            <div key={layanan.id} className="bg-[#161616] border border-zinc-800 rounded-3xl p-6 flex flex-col hover:border-[#F2CA50]/50 transition-colors group">
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="p-4 bg-zinc-800/50 rounded-2xl text-[#F2CA50] group-hover:bg-[#F2CA50]/10 transition-colors">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 transform -rotate-45" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M14.121 14.121L19 19m-7-7l-7-7m7 7l-2.828 2.829M7 7l2.828-2.829M14.121 14.121A3 3 0 1017 17a3 3 0 00-2.879-2.879M7 7a3 3 0 10-2.828 2.829A3 3 0 007 7z" />
                                        </svg>
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <h3 className="text-white font-bold text-lg truncate">{layanan.nama_layanan}</h3>
                                        <p className="text-zinc-500 text-sm mt-1">Tarif Layanan</p>
                                    </div>
                                </div>

                                <div className="bg-[#101010] rounded-xl p-4 mb-6 border border-zinc-800 text-center">
                                    <span className="text-2xl font-black text-[#F2CA50] tracking-wider">{formatRupiah(layanan.harga)}</span>
                                </div>

                                <div className="flex gap-3 mt-auto">
                                    <button onClick={() => openEditModal(layanan)} className="flex-1 py-3 bg-zinc-800/50 hover:bg-zinc-800 text-white font-bold rounded-xl border border-zinc-700 transition-colors text-sm">
                                        Edit
                                    </button>
                                    <button onClick={() => handleDelete(layanan.id, layanan.nama_layanan)} className="p-3 bg-red-500/10 hover:bg-red-500/20 text-red-500 rounded-xl border border-red-500/20 transition-colors">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                                    </button>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="col-span-full py-12 text-center text-zinc-500 bg-[#161616] rounded-3xl border border-zinc-800">
                            Belum ada data layanan ditemukan.
                        </div>
                    )}
                </div>
            </div>

            {/* === MODAL: TAMBAH LAYANAN === */}
            {isAddModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setIsAddModalOpen(false)}></div>
                    <div className="bg-[#161616] border border-zinc-800 rounded-3xl w-full max-w-md relative z-10 overflow-hidden shadow-2xl">
                        <div className="p-6 border-b border-zinc-800 flex justify-between items-center bg-[#101010]">
                            <h3 className="text-white font-black uppercase tracking-wider text-lg">Tambah Layanan</h3>
                            <button onClick={() => setIsAddModalOpen(false)} className="text-zinc-500 hover:text-white">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                            </button>
                        </div>
                        <div className="p-6 space-y-4">
                            <div>
                                <label className="block text-zinc-400 text-xs font-bold mb-2 uppercase tracking-wide">Nama Layanan</label>
                                <input type="text" value={addData.nama_layanan} onChange={(e) => setAddData({...addData, nama_layanan: e.target.value})} placeholder="Contoh: Potong Reguler" className="w-full bg-[#101010] border border-zinc-800 text-white rounded-xl p-3 focus:outline-none focus:border-[#F2CA50]" />
                            </div>
                            <div>
                                <label className="block text-zinc-400 text-xs font-bold mb-2 uppercase tracking-wide">Harga (Rp)</label>
                                <input type="number" value={addData.harga} onChange={(e) => setAddData({...addData, harga: e.target.value})} placeholder="Contoh: 40000" className="w-full bg-[#101010] border border-zinc-800 text-white rounded-xl p-3 focus:outline-none focus:border-[#F2CA50]" />
                            </div>
                        </div>
                        <div className="p-6 border-t border-zinc-800 flex gap-4 bg-[#101010]">
                            <button onClick={() => setIsAddModalOpen(false)} className="flex-1 py-3 border border-zinc-700 text-zinc-300 hover:bg-zinc-800 rounded-xl font-bold transition-colors">Batal</button>
                            <button onClick={handleAdd} className="flex-1 py-3 bg-[#F2CA50] hover:bg-[#d4aa3b] text-black font-black rounded-xl transition-colors uppercase tracking-wider">Simpan</button>
                        </div>
                    </div>
                </div>
            )}

            {/* === MODAL: EDIT LAYANAN === */}
            {isEditModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setIsEditModalOpen(false)}></div>
                    <div className="bg-[#161616] border border-zinc-800 rounded-3xl w-full max-w-md relative z-10 overflow-hidden shadow-2xl">
                        <div className="p-6 border-b border-zinc-800 flex justify-between items-center bg-[#101010]">
                            <h3 className="text-white font-black uppercase tracking-wider text-lg">Edit Layanan</h3>
                            <button onClick={() => setIsEditModalOpen(false)} className="text-zinc-500 hover:text-white">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                            </button>
                        </div>
                        <div className="p-6 space-y-4">
                            <div>
                                <label className="block text-zinc-400 text-xs font-bold mb-2 uppercase tracking-wide">Nama Layanan</label>
                                <input type="text" value={editData.nama_layanan} onChange={(e) => setEditData({...editData, nama_layanan: e.target.value})} className="w-full bg-[#101010] border border-zinc-800 text-white rounded-xl p-3 focus:outline-none focus:border-[#F2CA50]" />
                            </div>
                            <div>
                                <label className="block text-zinc-400 text-xs font-bold mb-2 uppercase tracking-wide">Harga (Rp)</label>
                                <input type="number" value={editData.harga} onChange={(e) => setEditData({...editData, harga: e.target.value})} className="w-full bg-[#101010] border border-zinc-800 text-white rounded-xl p-3 focus:outline-none focus:border-[#F2CA50]" />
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
