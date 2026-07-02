import React, { useState, useEffect } from 'react';
import MainLayout from '@/Components/MainLayout';
import { Head, router } from '@inertiajs/react';

export default function LaporanBulanan({ periode, filterBulan, ringkasan, histori }) {

    // === FITUR PAGINATION (BARU) ===
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10; // Menampilkan 10 baris per halaman

    // Reset ke halaman 1 setiap kali admin mengganti bulan di kalender
    useEffect(() => {
        setCurrentPage(1);
    }, [filterBulan]);

    // Logika pemotongan data (slicing) untuk Pagination
    const totalPages = Math.ceil(histori.length / itemsPerPage);
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    // Data yang akan dirender di tabel (hanya 10 data sesuai halaman aktif)
    const currentItems = histori.slice(indexOfFirstItem, indexOfLastItem);

    // Fungsi ganti halaman
    const paginate = (pageNumber) => setCurrentPage(pageNumber);


    // === FUNGSI FORMAT DATA ===
    const handleGantiBulan = (e) => {
        const value = e.target.value;
        if (!value) return;

        const [tahun, bulan] = value.split('-');

        router.get('/laporan-bulanan', {
            bulan: parseInt(bulan),
            tahun: parseInt(tahun)
        }, {
            preserveState: true,
            replace: true
        });
    };

    const formatRupiah = (angka) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
        }).format(angka);
    };

    const formatWaktu = (tanggalString) => {
        const date = new Date(tanggalString);
        return date.toLocaleDateString('id-ID', {
            day: 'numeric', month: 'short', year: 'numeric',
            hour: '2-digit', minute: '2-digit'
        });
    };

    return (
        <MainLayout>
            <Head title="Laporan Bulanan - Admin" />

            <div className="space-y-8 animate-fade-in pb-10 max-w-7xl mx-auto">

                {/* --- HEADER --- */}
                <div className="bg-[#161616] rounded-3xl p-8 border border-zinc-800 shadow-lg flex flex-col md:flex-row justify-between items-start md:items-center relative overflow-hidden">
                    <div className="absolute top-[-50px] left-[-50px] w-48 h-48 bg-[#F2CA50] opacity-5 blur-[50px] rounded-full pointer-events-none"></div>
                    <div className="relative z-10 mb-4 md:mb-0">
                        <h1 className="text-3xl font-black text-white uppercase tracking-widest flex items-center gap-3">
                            <span className="text-[#F2CA50] mr-1">|</span>
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[#F2CA50]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                            LAPORAN BULANAN
                        </h1>
                        <p className="text-zinc-500 mt-2 ml-6 font-medium">Histori lengkap transaksi pemasukan dan pengeluaran.</p>
                    </div>

                    <div className="flex gap-4 relative z-10 w-full md:w-auto">
                        <input
                            type="month"
                            value={filterBulan}
                            onChange={handleGantiBulan}
                            className="bg-[#101010] border border-zinc-700 text-white font-bold py-3 px-4 rounded-xl flex-1 md:flex-none text-center focus:outline-none focus:border-[#F2CA50] cursor-pointer appearance-none"
                            style={{ colorScheme: 'dark' }}
                        />

                        <button
                            onClick={() => window.print()}
                            className="bg-[#F2CA50] hover:bg-[#d4aa3b] border-none text-black font-bold py-3 px-6 rounded-xl transition-colors flex items-center gap-2 flex-1 md:flex-none justify-center print:hidden"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                            Cetak PDF
                        </button>
                    </div>
                </div>

                {/* --- KARTU RINGKASAN --- */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="bg-[#161616] border border-zinc-800 rounded-3xl p-6 flex flex-col justify-center">
                        <p className="text-zinc-500 font-bold text-xs tracking-widest mb-2 uppercase">Total Transaksi</p>
                        <h2 className="text-3xl font-black text-white">{ringkasan.total_trx} <span className="text-sm font-medium text-zinc-500">trx</span></h2>
                    </div>

                    <div className="bg-[#161616] border border-zinc-800 rounded-3xl p-6 flex flex-col justify-center">
                        <p className="text-zinc-500 font-bold text-xs tracking-widest mb-2 uppercase">Pemasukan</p>
                        <h2 className="text-3xl font-black text-emerald-400">{formatRupiah(ringkasan.pemasukan_total)}</h2>
                        <div className="mt-3 flex gap-4 text-xs font-bold border-t border-zinc-800 pt-3">
                            <div className="text-zinc-400">TUNAI: <span className="text-white">{formatRupiah(ringkasan.pemasukan_tunai)}</span></div>
                            <div className="text-zinc-400">QRIS: <span className="text-white">{formatRupiah(ringkasan.pemasukan_qris)}</span></div>
                        </div>
                    </div>

                    <div className="bg-[#161616] border border-zinc-800 rounded-3xl p-6 flex flex-col justify-center">
                        <p className="text-zinc-500 font-bold text-xs tracking-widest mb-2 uppercase">Pengeluaran</p>
                        <h2 className="text-3xl font-black text-red-400">{formatRupiah(ringkasan.pengeluaran)}</h2>
                    </div>

                    <div className="bg-[#161616] border border-[#F2CA50]/50 rounded-3xl p-6 flex flex-col justify-center shadow-[0_0_15px_rgba(242,202,80,0.1)] relative overflow-hidden">
                        <div className="absolute right-0 top-0 w-24 h-24 bg-[#F2CA50]/10 rounded-full blur-2xl"></div>
                        <p className="text-[#F2CA50] font-bold text-xs tracking-widest mb-2 uppercase">Laba Bersih</p>
                        <h2 className="text-3xl font-black text-white">{formatRupiah(ringkasan.laba)}</h2>
                    </div>
                </div>

                {/* --- TABEL HISTORI --- */}
                <div className="bg-[#161616] border border-zinc-800 rounded-3xl overflow-hidden shadow-lg">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-[#101010] border-b border-zinc-800 text-zinc-500 text-xs uppercase tracking-widest">
                                    <th className="py-5 px-6 font-bold">Waktu & Tanggal</th>
                                    <th className="py-5 px-6 font-bold">Keterangan</th>
                                    <th className="py-5 px-6 font-bold">Staf / PJ</th>
                                    <th className="py-5 px-6 font-bold">Metode</th>
                                    <th className="py-5 px-6 font-bold text-right">Nominal (Rp)</th>
                                </tr>
                            </thead>
                            <tbody>
                                {currentItems.length > 0 ? (
                                    currentItems.map((item, index) => (
                                        <tr key={`${item.tipe}-${item.id}-${index}`} className="border-b border-zinc-800/50 hover:bg-zinc-800/20 transition-colors">
                                            <td className="py-4 px-6 text-zinc-400 text-sm font-medium">{formatWaktu(item.tanggal)}</td>
                                            <td className="py-4 px-6 text-white font-bold text-sm">{item.keterangan}</td>
                                            <td className="py-4 px-6">
                                                <span className="px-3 py-1 bg-zinc-800 text-zinc-300 text-[10px] font-bold rounded-md border border-zinc-700">
                                                    {item.staf}
                                                </span>
                                            </td>
                                            <td className="py-4 px-6">
                                                <span className={`px-2 py-1 rounded-md text-[10px] font-bold ${
                                                    item.metode === 'TUNAI' ? 'bg-emerald-500/10 text-emerald-500' :
                                                    item.metode === 'KAS' ? 'bg-red-500/10 text-red-500' :
                                                    'bg-blue-500/10 text-blue-500'
                                                }`}>
                                                    {item.metode}
                                                </span>
                                            </td>
                                            <td className={`py-4 px-6 font-black text-sm text-right ${item.tipe === 'pemasukan' ? 'text-emerald-400' : 'text-red-400'}`}>
                                                {item.tipe === 'pemasukan' ? '+ ' : '- '}
                                                {formatRupiah(item.nominal).replace('Rp', '')}
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="5" className="py-12 text-center text-zinc-500 font-medium">Belum ada catatan transaksi pada {periode}.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* === BAGIAN PAGINATION BAWAH TABEL === */}
                    {histori.length > 0 && (
                        <div className="p-6 border-t border-zinc-800 flex flex-col md:flex-row justify-between items-center gap-4 bg-[#101010] print:hidden">
                            <p className="text-zinc-500 text-sm font-medium">
                                Menampilkan {indexOfFirstItem + 1} hingga {Math.min(indexOfLastItem, histori.length)} dari total <span className="text-white font-bold">{histori.length}</span> transaksi
                            </p>

                            <div className="flex gap-2">
                                <button
                                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                                    disabled={currentPage === 1}
                                    className="px-4 py-2 border border-zinc-700 text-zinc-400 rounded-lg hover:bg-zinc-800 hover:text-white transition-colors text-sm font-bold disabled:opacity-30 disabled:cursor-not-allowed"
                                >
                                    Sebelumnya
                                </button>

                                {/* Looping kotak nomor halaman */}
                                <div className="flex items-center gap-1">
                                    {[...Array(totalPages)].map((_, i) => (
                                        <button
                                            key={i}
                                            onClick={() => paginate(i + 1)}
                                            className={`px-4 py-2 rounded-lg font-bold text-sm transition-colors ${
                                                currentPage === i + 1
                                                    ? 'bg-[#F2CA50] text-black'
                                                    : 'border border-zinc-700 text-zinc-400 hover:bg-zinc-800'
                                            }`}
                                        >
                                            {i + 1}
                                        </button>
                                    ))}
                                </div>

                                <button
                                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                                    disabled={currentPage === totalPages}
                                    className="px-4 py-2 border border-zinc-700 text-zinc-400 rounded-lg hover:bg-zinc-800 hover:text-white transition-colors text-sm font-bold disabled:opacity-30 disabled:cursor-not-allowed"
                                >
                                    Selanjutnya
                                </button>
                            </div>
                        </div>
                    )}
                </div>

            </div>
        </MainLayout>
    );
}
