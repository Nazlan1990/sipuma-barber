import React, { useState, useEffect } from 'react';
import { Head, router } from '@inertiajs/react';
import MainLayout from '@/Components/MainLayout';

// Tangkap props 'pekerja' yang baru saja dikirim dari Controller
export default function InventarisAlat({ alat = [], pekerja = [] }) {

    // === FITUR SEARCH KHUSUS PEKERJA ===
    const [search, setSearch] = useState('');
    const [filteredAlat, setFilteredAlat] = useState(alat);

    useEffect(() => {
        if (!search) {
            setFilteredAlat(alat);
        } else {
            setFilteredAlat(alat.filter(item =>
                item.nama_alat.toLowerCase().includes(search.toLowerCase())
            ));
        }
    }, [search, alat]);

    // === FITUR UBAH STATUS ALAT ===
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editData, setEditData] = useState({ id_alat: '', status: 'BAIK', pelapor: '' });

    const openModal = (item) => {
        setEditData({
            id_alat: item.id_alat,
            status: item.status?.toUpperCase() || 'BAIK',
            // Otomatis terisi kosong agar mereka diwajibkan memilih dari dropdown
            pelapor: ''
        });
        setIsModalOpen(true);
    };

    const handleSubmit = () => {
        if (!editData.pelapor) {
            alert("Silakan pilih nama pelapor terlebih dahulu!");
            return;
        }

        router.post('/api/inventaris/update-status', editData, {
            preserveScroll: true,
            onSuccess: () => {
                setIsModalOpen(false);
            }
        });
    };

    const getBadgeColor = (status) => {
        const stat = status?.toUpperCase() || 'BAIK';
        if (stat === 'BAIK') return 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20';
        if (stat === 'RUSAK') return 'bg-red-500/10 text-red-400 border border-red-500/20';
        return 'bg-orange-500/10 text-orange-400 border border-orange-500/20';
    };

    return (
        <MainLayout>
            <Head title="Inventaris Alat - SIPUMA" />

            <div className="space-y-8 animate-fade-in pb-10 max-w-7xl mx-auto">

                <div className="bg-[#161616] rounded-3xl p-8 border border-zinc-800 shadow-lg">
                    <h1 className="text-3xl font-black text-white uppercase tracking-widest flex items-center gap-3">
                        <span className="text-[#F2CA50] mr-1">|</span>
                        INVENTARIS ALAT
                    </h1>
                    <p className="text-zinc-500 mt-2 ml-6 font-medium">Kelola kondisi dan status seluruh peralatan barber.</p>

                    <div className="relative w-full max-w-md mt-6 ml-6">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-zinc-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </div>
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Cari nama alat (misal: Clipper, Hair Dryer)..."
                            className="w-full bg-[#101010] border border-zinc-800 text-white rounded-xl py-3 pl-10 pr-4 focus:outline-none focus:border-[#F2CA50] transition-colors"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {filteredAlat.length > 0 ? (
                        filteredAlat.map((item, index) => {
                            const currentStatus = item.status?.toUpperCase() || 'BAIK';

                            return (
                                <div key={index} className="bg-[#161616] border border-zinc-800 rounded-3xl p-6 flex flex-col group hover:border-zinc-600 transition-colors">

                                    <div className="flex justify-end mb-4">
                                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${getBadgeColor(currentStatus)}`}>
                                            {currentStatus}
                                        </span>
                                    </div>

                                    <div className="w-full h-40 bg-white rounded-2xl mb-6 overflow-hidden flex items-center justify-center p-4">
                                        <img
                                            src={item.gambar || `https://ui-avatars.com/api/?name=${item.nama_alat}&background=ffffff&color=000&size=200`}
                                            alt={item.nama_alat}
                                            className="object-contain h-full w-full"
                                        />
                                    </div>

                                    <div className="mb-4 flex-1">
                                        <h3 className="text-white font-bold text-lg mb-4">{item.nama_alat}</h3>
                                        <div className="space-y-1">
                                            <p className="text-zinc-500 text-[10px] uppercase tracking-wider font-bold">Pelapor Terakhir:</p>
                                            <p className="text-white text-xs font-medium">{item.pelapor || '-'}</p>
                                        </div>
                                    </div>

                                    <button
                                        onClick={() => openModal(item)}
                                        className="w-full py-3 rounded-xl font-bold text-sm transition-colors border border-[#F2CA50]/50 text-[#F2CA50] hover:bg-[#F2CA50]/10 flex items-center justify-center gap-2"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                                        </svg>
                                        Ubah Status
                                    </button>
                                </div>
                            );
                        })
                    ) : (
                        <div className="col-span-full py-12 text-center text-zinc-500 bg-[#161616] rounded-3xl border border-zinc-800">
                            Peralatan tidak ditemukan.
                        </div>
                    )}
                </div>
            </div>

            {/* === MODAL UBAH STATUS === */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
                    <div className="bg-[#161616] border border-zinc-800 rounded-3xl w-full max-w-md relative z-10 overflow-hidden shadow-2xl">
                        <div className="p-6 border-b border-zinc-800 flex justify-between items-center bg-[#101010]">
                            <h3 className="text-white font-black uppercase tracking-wider text-lg">Ubah Status Alat</h3>
                            <button onClick={() => setIsModalOpen(false)} className="text-zinc-500 hover:text-white">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                            </button>
                        </div>

                        <div className="p-6 space-y-4">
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

                            {/* INI YANG BERUBAH: Menjadi Dropdown Pilihan Nama Pekerja */}
                            <div>
                                <label className="block text-zinc-400 text-xs font-bold mb-2 uppercase tracking-wide">Nama Pelapor <span className="text-red-500">*</span></label>
                                <select
                                    value={editData.pelapor}
                                    onChange={(e) => setEditData({...editData, pelapor: e.target.value})}
                                    className="w-full bg-[#101010] border border-zinc-800 text-white rounded-xl p-3 focus:outline-none focus:border-[#F2CA50] appearance-none"
                                >
                                    <option value="" disabled>-- Pilih Nama Anda --</option>
                                    {pekerja.map((p, index) => (
                                        <option key={index} value={p.name}>{p.name}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className="p-6 border-t border-zinc-800 flex gap-4 bg-[#101010]">
                            <button onClick={() => setIsModalOpen(false)} className="flex-1 py-3 border border-zinc-700 text-zinc-300 hover:bg-zinc-800 rounded-xl font-bold transition-colors">Batal</button>
                            <button onClick={handleSubmit} className="flex-1 py-3 bg-[#F2CA50] hover:bg-[#d4aa3b] text-black font-black rounded-xl transition-colors uppercase tracking-wider">Simpan</button>
                        </div>
                    </div>
                </div>
            )}
        </MainLayout>
    );
}
