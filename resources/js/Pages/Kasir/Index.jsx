import React, { useState } from 'react';
import { Head, router } from '@inertiajs/react';
import MainLayout from '@/Components/MainLayout';

// Beri nilai default array kosong '[]' agar tidak error jika data belum ada
export default function Index({ layanan = [], barber = [] }) {
    // STATE UNTUK TRANSAKSI
    const [selectedBarber, setSelectedBarber] = useState(null);
    const [selectedLayanan, setSelectedLayanan] = useState(null);
    const [metodeBayar, setMetodeBayar] = useState('');

    // STATE UNTUK POP-UP PENGELUARAN
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [namaPengeluaran, setNamaPengeluaran] = useState('');
    const [nominal, setNominal] = useState('');

    // FUNGSI TRANSAKSI YANG SUDAH TERSAMBUNG KE DATABASE
    const handleProsesTransaksi = () => {
        if (!selectedBarber || !selectedLayanan || !metodeBayar) {
            alert("Peringatan: Silakan pilih Barber, Layanan, dan Metode Pembayaran terlebih dahulu!");
            return;
        }

        // Mengirim data ke backend Laravel
        router.post('/kasir/transaksi', {
            nama_barber: selectedBarber.nama,
            jenis_layanan: selectedLayanan.nama,
            total_harga: selectedLayanan.harga,
            metode_pembayaran: metodeBayar
        }, {
            onSuccess: () => {
                // Reset layar, notifikasi sukses akan otomatis diurus oleh MainLayout
                setSelectedBarber(null);
                setSelectedLayanan(null);
                setMetodeBayar('');
            }
        });
    };

    // FUNGSI PENGELUARAN YANG SUDAH TERSAMBUNG KE DATABASE
    const handleSimpanPengeluaran = () => {
        if (!namaPengeluaran || !nominal) {
            alert("Pesan Kesalahan: Nama pengeluaran dan Nominal wajib diisi!");
            return;
        }

        router.post('/kasir/pengeluaran', {
            nama_pengeluaran: namaPengeluaran,
            nominal: parseInt(nominal)
        }, {
            onSuccess: () => {
                // Tutup modal dan reset form, notifikasi sukses diurus oleh MainLayout
                setIsModalOpen(false);
                setNamaPengeluaran('');
                setNominal('');
            }
        });
    };

    return (
        <MainLayout>
            <Head title="Kasir - SIPUMA" />

            <div className="max-w-7xl mx-auto pb-10 animate-fade-in space-y-6">

                {/* --- HEADER --- */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-[#161616] border border-zinc-800 p-6 rounded-3xl shadow-lg">
                    <div className="relative z-10">
                        <h2 className="text-3xl font-black text-white uppercase tracking-widest flex items-center gap-3">
                            <span className="text-[#F2CA50] mr-1">|</span>
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[#F2CA50]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                            </svg>
                            TRANSAKSI KASIR
                        </h2>
                        <p className="text-zinc-500 text-sm mt-1 ml-6 font-medium">Sistem Pemilihan Barber & Layanan</p>
                    </div>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="mt-4 md:mt-0 relative group bg-transparent hover:bg-zinc-800 border border-zinc-700 text-zinc-300 hover:text-white px-6 py-3 rounded-xl transition-all duration-300 flex items-center gap-2"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" /></svg>
                        Catat Pengeluaran
                    </button>
                </div>

                {/* --- LAYOUT UTAMA --- */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                    {/* AREA KIRI: KOTAK PROFIL & LAYANAN */}
                    <div className="lg:col-span-7 space-y-6">

                        {/* SECTION 1: PROFIL BARBER */}
                        <div className="bg-[#161616] p-6 rounded-3xl border border-zinc-800">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-8 h-8 rounded-full bg-[#F2CA50] text-black flex items-center justify-center font-bold">1</div>
                                <h3 className="text-white font-bold text-lg tracking-wide">Pilih Barber</h3>
                            </div>

                            <div className="grid grid-cols-2 gap-6">
                                {barber.length > 0 ? (
                                    barber.map(b => (
                                        <button
                                            key={b.id}
                                            onClick={() => setSelectedBarber(b)}
                                            className={`relative overflow-hidden rounded-2xl transition-all duration-300 focus:outline-none flex flex-col items-center p-6
                                            ${selectedBarber?.id === b.id
                                                ? 'border-2 border-[#F2CA50] bg-[#F2CA50]/5 shadow-[0_0_20px_rgba(242,202,80,0.15)] scale-[1.02]'
                                                : 'border border-zinc-800 bg-[#101010] hover:border-zinc-700'}`}
                                        >
                                            <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-zinc-800 mb-4 bg-zinc-900">
                                                <img
                                                    src={b.foto}
                                                    alt={b.nama}
                                                    className="w-full h-full object-cover"
                                                    onError={(e) => {
                                                        e.target.onerror = null;
                                                        e.target.src = `https://ui-avatars.com/api/?name=${b.nama}&background=27272a&color=F2CA50&size=200`;
                                                    }}
                                                />
                                            </div>
                                            <p className="text-white font-bold text-lg">{b.nama}</p>

                                            {selectedBarber?.id === b.id && (
                                                <div className="absolute top-4 right-4 bg-[#F2CA50] text-black rounded-full p-1 shadow-lg">
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                                                </div>
                                            )}
                                        </button>
                                    ))
                                ) : (
                                    <div className="col-span-2 text-center text-zinc-500 py-6 border border-dashed border-zinc-800 rounded-2xl">
                                        Belum ada staf Barber yang terdaftar.
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* SECTION 2: PILIHAN LAYANAN */}
                        <div className={`bg-[#161616] p-6 rounded-3xl border border-zinc-800 transition-all duration-500
                            ${!selectedBarber ? 'opacity-40 pointer-events-none' : ''}`}>
                            <div className="flex items-center gap-4 mb-6">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold transition-colors ${selectedBarber ? 'bg-[#F2CA50] text-black' : 'bg-zinc-800 text-zinc-500'}`}>2</div>
                                <h3 className="text-white font-bold text-lg tracking-wide">Pilih Layanan</h3>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {layanan.length > 0 ? (
                                    layanan.map(l => (
                                        <button
                                            key={l.id}
                                            onClick={() => setSelectedLayanan(l)}
                                            className={`flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 text-left focus:outline-none
                                            ${selectedLayanan?.id === l.id
                                                ? 'border-2 border-[#F2CA50] bg-[#F2CA50]/5 shadow-[0_0_15px_rgba(242,202,80,0.1)]'
                                                : 'border border-zinc-800 bg-[#101010] hover:border-zinc-700'}`}
                                        >
                                            <div className="w-14 h-14 rounded-xl bg-zinc-900/50 flex items-center justify-center text-[#F2CA50]">
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.121 14.121L19 19m-7-7l7-7m-7 7l-2.879 2.879M12 12L9.121 9.121m0 5.758a3 3 0 10-4.243 4.243 3 3 0 004.243-4.243zm0-5.758a3 3 0 10-4.243-4.243 3 3 0 004.243 4.243z" /></svg>
                                            </div>
                                            <div>
                                                <h4 className="text-white font-bold text-sm">{l.nama}</h4>
                                                <p className="text-[#F2CA50] font-bold mt-1 text-sm">Rp {l.harga.toLocaleString('id-ID')}</p>
                                            </div>
                                        </button>
                                    ))
                                ) : (
                                    <div className="col-span-full text-center text-zinc-500 py-6 border border-dashed border-zinc-800 rounded-2xl">
                                        Belum ada layanan yang tersedia. Hubungi Admin.
                                    </div>
                                )}
                            </div>
                        </div>

                    </div>

                    {/* AREA KANAN: STRUK PEMBAYARAN */}
                    <div className="lg:col-span-5 bg-[#161616] p-8 rounded-3xl border border-zinc-800 flex flex-col h-fit sticky top-6">
                        <div className="flex items-center gap-3 mb-8">
                            <div className="h-6 w-1.5 bg-[#F2CA50] rounded-full"></div>
                            <h3 className="text-white font-bold text-lg tracking-wide">Ringkasan</h3>
                        </div>

                        <div className="bg-[#101010] rounded-2xl p-6 mb-8 border border-zinc-800/50">
                            <div className="space-y-4 mb-6 border-b border-zinc-800 pb-6 text-sm">
                                <div className="flex justify-between items-center">
                                    <span className="text-zinc-500">Staf Barber</span>
                                    <span className="text-white font-bold">{selectedBarber ? selectedBarber.nama : '-'}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-zinc-500">Layanan</span>
                                    <span className="text-white font-bold">{selectedLayanan ? selectedLayanan.nama : '-'}</span>
                                </div>
                            </div>

                            <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest mb-2 text-center">Total Tagihan</p>
                            <p className="text-5xl font-black text-white text-center">
                                <span className="text-2xl text-zinc-500 mr-2">Rp</span>
                                {selectedLayanan ? selectedLayanan.harga.toLocaleString('id-ID') : '0'}
                            </p>
                        </div>

                        <div className="mb-8 flex-1">
                            <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest mb-4">Metode Pembayaran</p>
                            <div className="grid grid-cols-2 gap-4">
                                <button
                                    onClick={() => setMetodeBayar('TUNAI')}
                                    className={`py-4 rounded-xl font-bold text-sm tracking-wide transition-all ${metodeBayar === 'TUNAI' ? 'bg-[#F2CA50] text-black' : 'bg-transparent text-zinc-400 border border-zinc-800 hover:bg-zinc-900'}`}
                                >
                                    TUNAI (CASH)
                                </button>
                                <button
                                    onClick={() => setMetodeBayar('QRIS / TF')}
                                    className={`py-4 rounded-xl font-bold text-sm tracking-wide transition-all ${metodeBayar === 'QRIS / TF' ? 'bg-[#F2CA50] text-black' : 'bg-transparent text-zinc-400 border border-zinc-800 hover:bg-zinc-900'}`}
                                >
                                    QRIS / TF
                                </button>
                            </div>
                        </div>

                        <button
                            onClick={handleProsesTransaksi}
                            className="w-full bg-[#F2CA50] hover:bg-[#e0a82e] text-black font-black uppercase tracking-widest py-5 rounded-xl transition-all active:scale-95 flex justify-center items-center gap-2"
                        >
                            Proses Pembayaran
                        </button>
                    </div>

                </div>
            </div>

            {/* === KOTAK POP-UP PENGELUARAN === */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
                    <div className="bg-[#161616] border border-zinc-800 rounded-2xl w-full max-w-md relative z-10 overflow-hidden">
                        <div className="p-6 border-b border-zinc-800 flex justify-between items-center">
                            <h3 className="text-white font-bold text-lg">Input Pengeluaran</h3>
                            <button onClick={() => setIsModalOpen(false)} className="text-zinc-500 hover:text-white">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                            </button>
                        </div>
                        <div className="p-6 space-y-4">
                            <div>
                                <label className="block text-zinc-400 text-xs mb-2">Nama Pengeluaran</label>
                                <input type="text" value={namaPengeluaran} onChange={(e) => setNamaPengeluaran(e.target.value)} placeholder="Contoh: Beli Kopi" className="w-full bg-[#101010] border border-zinc-800 text-white rounded-xl p-3 focus:outline-none focus:border-[#F2CA50]" />
                            </div>
                            <div>
                                <label className="block text-zinc-400 text-xs mb-2">Nominal (Rp)</label>
                                <input type="number" value={nominal} onChange={(e) => setNominal(e.target.value)} placeholder="0" className="w-full bg-[#101010] border border-zinc-800 text-white rounded-xl p-3 focus:outline-none focus:border-[#F2CA50]" />
                            </div>
                        </div>
                        <div className="p-6 border-t border-zinc-800 flex gap-4">
                            <button onClick={() => setIsModalOpen(false)} className="flex-1 py-3 border border-zinc-700 text-zinc-300 rounded-xl">Batal</button>
                            <button onClick={handleSimpanPengeluaran} className="flex-1 py-3 bg-[#F2CA50] text-black font-bold rounded-xl">Simpan</button>
                        </div>
                    </div>
                </div>
            )}
        </MainLayout>
    );
}
