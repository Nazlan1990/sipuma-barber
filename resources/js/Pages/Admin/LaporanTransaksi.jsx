import React, { useState } from 'react';
import { Head } from '@inertiajs/react';
import MainLayout from '@/Components/MainLayout';

export default function LaporanTransaksi() {
    // Data Dummy untuk Laporan
    const [laporan] = useState([
        { id: 1, tanggal: '19 Jun 2026, 14:30', keterangan: 'Potong Standar', staf: 'Budi', tipe: 'MASUK', metode: 'TUNAI', nominal: 50000 },
        { id: 2, tanggal: '19 Jun 2026, 11:15', keterangan: 'Beli Token Listrik', staf: 'Emil', tipe: 'KELUAR', metode: 'KAS', nominal: 150000 },
        { id: 3, tanggal: '18 Jun 2026, 19:00', keterangan: 'Potong Reguler', staf: 'Andi', tipe: 'MASUK', metode: 'QRIS', nominal: 40000 },
        { id: 4, tanggal: '18 Jun 2026, 15:20', keterangan: 'Servis Clipper', staf: 'Emil', tipe: 'KELUAR', metode: 'KAS', nominal: 75000 },
        { id: 5, tanggal: '17 Jun 2026, 10:10', keterangan: 'Potong Standar + Cuci', staf: 'Budi', tipe: 'MASUK', metode: 'QRIS', nominal: 65000 },
    ]);

    return (
        <MainLayout>
            <Head title="Laporan Bulanan - SIPUMA" />

            <div className="max-w-7xl mx-auto space-y-8 animate-fade-in pb-10">

                {/* --- HEADER LAPORAN --- */}
                <div className="bg-[#161616] rounded-3xl p-8 border border-zinc-800 shadow-lg relative overflow-hidden flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div className="absolute top-[-50px] left-[-50px] w-48 h-48 bg-[#F2CA50] opacity-5 blur-[50px] rounded-full pointer-events-none"></div>

                    <div className="relative z-10">
                        <h1 className="text-3xl font-black text-white uppercase tracking-widest flex items-center gap-3">
                            <span className="text-[#F2CA50] mr-1">|</span>
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[#F2CA50]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                            LAPORAN BULANAN
                        </h1>
                        <p className="text-zinc-500 mt-2 ml-6 font-medium">
                            Histori lengkap transaksi pemasukan dan pengeluaran.
                        </p>
                    </div>

                    {/* Filter Bulan & Cetak PDF */}
                    <div className="flex gap-4 relative z-10 w-full md:w-auto">
                        <select className="bg-[#0a0a0a] border border-zinc-700 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-[#F2CA50] flex-1 md:flex-none cursor-pointer font-bold">
                            <option>Juni 2026</option>
                            <option>Mei 2026</option>
                            <option>April 2026</option>
                        </select>
                        <button className="bg-transparent hover:bg-zinc-800 border border-zinc-700 hover:border-white text-white px-6 py-3 rounded-xl font-bold transition-all duration-300 flex items-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                            Export PDF
                        </button>
                    </div>
                </div>

                {/* --- KARTU RINGKASAN MINI --- */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-[#161616] border border-zinc-800 p-6 rounded-2xl">
                        <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest mb-1">Total Transaksi</p>
                        <h3 className="text-2xl font-black text-white">142<span className="text-sm font-normal text-zinc-500 ml-1">trx</span></h3>
                    </div>
                    <div className="bg-[#161616] border border-zinc-800 p-6 rounded-2xl">
                        <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest mb-1">Pemasukan</p>
                        <h3 className="text-2xl font-black text-green-400">Rp 4.5M</h3>
                    </div>
                    <div className="bg-[#161616] border border-zinc-800 p-6 rounded-2xl">
                        <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest mb-1">Pengeluaran</p>
                        <h3 className="text-2xl font-black text-red-400">Rp 1.2M</h3>
                    </div>
                    <div className="bg-gradient-to-br from-[#F2CA50]/20 to-transparent border border-[#F2CA50]/50 p-6 rounded-2xl">
                        <p className="text-[#F2CA50] text-xs font-bold uppercase tracking-widest mb-1">Laba Bersih</p>
                        <h3 className="text-2xl font-black text-[#F2CA50]">Rp 3.3M</h3>
                    </div>
                </div>

                {/* --- TABEL DATA --- */}
                <div className="bg-[#161616] rounded-3xl border border-zinc-800 overflow-hidden shadow-lg">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-[#101010] border-b border-zinc-800 text-zinc-500 text-xs uppercase tracking-widest">
                                    <th className="py-5 px-6 font-bold">Waktu & Tanggal</th>
                                    <th className="py-5 px-6 font-bold">Keterangan</th>
                                    <th className="py-5 px-6 font-bold">Staf / Penanggung Jawab</th>
                                    <th className="py-5 px-6 font-bold">Metode</th>
                                    <th className="py-5 px-6 font-bold text-right">Nominal (Rp)</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-800/50">
                                {laporan.map((row) => (
                                    <tr key={row.id} className="hover:bg-zinc-800/20 transition-colors group">
                                        <td className="py-4 px-6 text-zinc-400 text-sm">{row.tanggal}</td>
                                        <td className="py-4 px-6">
                                            <span className="text-white font-bold">{row.keterangan}</span>
                                        </td>
                                        <td className="py-4 px-6">
                                            <span className="bg-zinc-800 text-zinc-300 px-3 py-1 rounded-md text-xs font-bold border border-zinc-700">
                                                {row.staf}
                                            </span>
                                        </td>
                                        <td className="py-4 px-6">
                                            <span className={`text-[10px] font-black uppercase tracking-wider px-2 py-1 rounded border
                                                ${row.tipe === 'MASUK'
                                                    ? 'bg-green-500/10 text-green-400 border-green-500/20'
                                                    : 'bg-red-500/10 text-red-400 border-red-500/20'}`}
                                            >
                                                {row.metode}
                                            </span>
                                        </td>
                                        <td className="py-4 px-6 text-right font-black text-lg">
                                            <span className={row.tipe === 'MASUK' ? 'text-green-400' : 'text-red-400'}>
                                                {row.tipe === 'MASUK' ? '+' : '-'} {row.nominal.toLocaleString('id-ID')}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination Dummy */}
                    <div className="bg-[#101010] border-t border-zinc-800 p-4 flex items-center justify-between text-sm text-zinc-500">
                        <span>Menampilkan 1 hingga 5 dari 142 data</span>
                        <div className="flex gap-2">
                            <button className="px-4 py-2 rounded-lg border border-zinc-700 hover:bg-zinc-800 hover:text-white transition-colors disabled:opacity-50">Sebelumnnya</button>
                            <button className="px-4 py-2 rounded-lg border border-zinc-700 bg-zinc-800 text-white font-bold">1</button>
                            <button className="px-4 py-2 rounded-lg border border-zinc-700 hover:bg-zinc-800 hover:text-white transition-colors">2</button>
                            <button className="px-4 py-2 rounded-lg border border-zinc-700 hover:bg-zinc-800 hover:text-white transition-colors">Selanjutnya</button>
                        </div>
                    </div>
                </div>

            </div>
        </MainLayout>
    );
}
