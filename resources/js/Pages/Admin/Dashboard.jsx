import React from 'react';
import MainLayout from '@/Components/MainLayout';
import { Head } from '@inertiajs/react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function Dashboard({ keuangan, grafik, aktivitas, transaksi, notifikasi }) {
    // Fungsi bantuan untuk mengubah angka menjadi format Rupiah (Rp 10.000)
    const formatRupiah = (angka) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
        }).format(angka);
    };

    // Fungsi bantuan untuk memformat tanggal aktivitas
    const formatWaktu = (tanggalString) => {
        const date = new Date(tanggalString);
        return date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
    };

    return (
        <MainLayout>
            <Head title="Dashboard Keuangan - Admin" />

            <div className="space-y-8 animate-fade-in pb-10 max-w-7xl mx-auto">

                {/* --- HEADER --- */}
                <div className="bg-[#161616] rounded-3xl p-8 border border-zinc-800 shadow-lg relative overflow-hidden">
                    <div className="absolute top-[-50px] right-[-50px] w-48 h-48 bg-[#F2CA50] opacity-5 blur-[50px] rounded-full pointer-events-none"></div>
                    <h1 className="text-3xl font-black text-white uppercase tracking-widest relative z-10 flex items-center gap-3">
                        <span className="text-[#F2CA50] mr-1">|</span>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[#F2CA50]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        </svg>
                        DASHBOARD KEUANGAN
                    </h1>
                    <p className="text-zinc-500 mt-2 ml-6 font-medium relative z-10">
                        Pantau rekapitulasi performa bisnis dan aktivitas sistem secara real-time.
                    </p>
                </div>

                {/* --- 4 KARTU RINGKASAN (TOP CARDS) --- */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {/* Kartu Pemasukan */}
                    <div className="bg-[#161616] border border-zinc-800 rounded-3xl p-6 flex flex-col justify-center relative overflow-hidden">
                        <div className="absolute -right-4 -top-4 w-24 h-24 bg-green-500/10 rounded-full blur-2xl"></div>
                        <p className="text-zinc-400 font-bold mb-1">Total Pemasukan</p>
                        <h2 className="text-3xl font-black text-green-400">{formatRupiah(keuangan.pemasukan)}</h2>
                    </div>

                    {/* Kartu Pengeluaran */}
                    <div className="bg-[#161616] border border-zinc-800 rounded-3xl p-6 flex flex-col justify-center relative overflow-hidden">
                        <div className="absolute -right-4 -top-4 w-24 h-24 bg-red-500/10 rounded-full blur-2xl"></div>
                        <p className="text-zinc-400 font-bold mb-1">Total Pengeluaran</p>
                        <h2 className="text-3xl font-black text-red-400">{formatRupiah(keuangan.pengeluaran)}</h2>
                    </div>

                    {/* Kartu Laba Bersih */}
                    <div className="bg-[#161616] border border-[#F2CA50]/30 rounded-3xl p-6 flex flex-col justify-center relative overflow-hidden shadow-[0_0_20px_rgba(242,202,80,0.1)]">
                        <div className="absolute -right-4 -top-4 w-24 h-24 bg-[#F2CA50]/20 rounded-full blur-2xl"></div>
                        <p className="text-[#F2CA50] font-bold mb-1">Laba Bersih</p>
                        <h2 className="text-3xl font-black text-white">{formatRupiah(keuangan.laba)}</h2>
                    </div>

                    {/* Kartu Transaksi */}
                    <div className="bg-[#161616] border border-zinc-800 rounded-3xl p-6 flex flex-col justify-center relative overflow-hidden">
                        <div className="absolute -right-4 -top-4 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl"></div>
                        <p className="text-zinc-400 font-bold mb-1">Transaksi Hari Ini</p>
                        <h2 className="text-3xl font-black text-white">{keuangan.transaksi_hari_ini} <span className="text-lg text-zinc-500 font-medium">Transaksi</span></h2>
                    </div>
                </div>

                {/* --- BARIS TENGAH: GRAFIK & AKTIVITAS TERBARU --- */}
                <div className="grid lg:grid-cols-3 gap-8">
                    {/* BAGIAN KIRI: GRAFIK PENDAPATAN (2/3 Lebar Layar) */}
                    <div className="lg:col-span-2 bg-[#161616] border border-zinc-800 rounded-3xl p-8">
                        <div className="flex items-center justify-between mb-8">
                            <div>
                                <h3 className="text-xl font-bold text-white">Tren Pendapatan</h3>
                                <p className="text-zinc-500 text-sm font-medium">7 Hari Terakhir</p>
                            </div>
                        </div>

                        {/* Area Render Grafik Recharts */}
                        <div className="h-80 w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={grafik} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                                    <XAxis dataKey="name" stroke="#71717a" tick={{fill: '#71717a', fontSize: 12}} tickLine={false} axisLine={false} dy={10} />
                                    <YAxis stroke="#71717a" tick={{fill: '#71717a', fontSize: 12}} tickLine={false} axisLine={false} tickFormatter={(value) => `Rp ${value / 1000}k`} dx={-10} />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', borderRadius: '12px', color: '#fff' }}
                                        itemStyle={{ color: '#F2CA50', fontWeight: 'bold' }}
                                        formatter={(value) => [formatRupiah(value), "Pendapatan"]}
                                    />
                                    <Line type="monotone" dataKey="pendapatan" stroke="#F2CA50" strokeWidth={4} dot={{ r: 4, fill: '#161616', stroke: '#F2CA50', strokeWidth: 2 }} activeDot={{ r: 6, fill: '#F2CA50' }} />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* BAGIAN KANAN: AKTIVITAS TERBARU (1/3 Lebar Layar) */}
                    <div className="bg-[#161616] border border-zinc-800 rounded-3xl p-8 flex flex-col">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-xl font-bold text-white">Aktivitas Terbaru</h3>
                            <span className="px-3 py-1 bg-zinc-800 text-zinc-400 text-xs font-bold rounded-full border border-zinc-700">Live</span>
                        </div>

                        <div className="flex-1 overflow-y-auto pr-2 space-y-6">
                            {aktivitas && aktivitas.length > 0 ? (
                                aktivitas.map((log) => (
                                    <div key={log.id} className="relative pl-6 border-l-2 border-zinc-800">
                                        {/* Titik indikator di pinggir garis */}
                                        <div className={`absolute -left-[9px] top-0 w-4 h-4 rounded-full border-4 border-[#161616] ${log.tipe === 'Transaksi' ? 'bg-green-500' : log.tipe === 'Pengeluaran' ? 'bg-red-500' : 'bg-blue-500'}`}></div>

                                        <p className="text-xs font-bold text-zinc-500 mb-1">{formatWaktu(log.created_at)}</p>
                                        <p className="text-white text-sm font-medium leading-relaxed">
                                            <span className="font-bold text-[#F2CA50]">{log.aktor}</span> {log.aksi}
                                        </p>
                                    </div>
                                ))
                            ) : (
                                <div className="flex flex-col items-center justify-center h-full text-center text-zinc-500 space-y-3">
                                    <span className="text-4xl">📭</span>
                                    <p className="text-sm font-medium">Belum ada aktivitas tercatat.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* --- BARIS BAWAH: TRANSAKSI TERAKHIR & NOTIFIKASI ALAT --- */}
                <div className="grid lg:grid-cols-3 gap-8 pt-4">

                    {/* BAGIAN KIRI: TABEL TRANSAKSI TERAKHIR (2/3 Lebar) */}
                    <div className="lg:col-span-2 bg-[#161616] border border-zinc-800 rounded-3xl p-8 overflow-hidden flex flex-col shadow-lg">
                        <h3 className="text-xl font-bold text-white mb-6">Transaksi Terakhir</h3>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="border-b border-zinc-800 text-zinc-500 text-sm">
                                        <th className="pb-4 font-medium pl-4">ID Transaksi</th>
                                        <th className="pb-4 font-medium">Barber</th>
                                        <th className="pb-4 font-medium">Layanan</th>
                                        <th className="pb-4 font-medium">Metode</th>
                                        <th className="pb-4 font-medium text-right pr-4">Total</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {transaksi && transaksi.length > 0 ? (
                                        transaksi.map((trx) => (
                                            <tr key={trx.id_transaksi} className="border-b border-zinc-800/50 hover:bg-zinc-800/20 transition-colors">
                                                <td className="py-4 pl-4 text-white font-medium text-sm">{trx.id_transaksi}</td>
                                                <td className="py-4 text-zinc-300 text-sm flex items-center gap-2">
                                                    <div className="w-6 h-6 rounded-full bg-zinc-800 flex items-center justify-center text-[10px] font-bold text-[#F2CA50]">
                                                        {trx.nama_barber.charAt(0)}
                                                    </div>
                                                    {trx.nama_barber}
                                                </td>
                                                <td className="py-4 text-zinc-300 text-sm">{trx.jenis_layanan}</td>
                                                <td className="py-4 text-sm">
                                                    <span className={`px-2 py-1 rounded-md text-[10px] font-bold ${trx.metode_pembayaran === 'TUNAI' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-blue-500/10 text-blue-500'}`}>
                                                        {trx.metode_pembayaran}
                                                    </span>
                                                </td>
                                                <td className="py-4 text-[#F2CA50] font-bold text-sm text-right pr-4">
                                                    {formatRupiah(trx.total_harga)}
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="5" className="py-8 text-center text-zinc-500 text-sm">Belum ada transaksi yang tercatat hari ini.</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* BAGIAN KANAN: NOTIFIKASI ALAT BERMASALAH (1/3 Lebar) */}
                    <div className="bg-[#161616] border border-zinc-800 rounded-3xl p-8 flex flex-col relative overflow-hidden shadow-lg">
                        {/* Aksen Merah Peringatan (Hanya muncul jika ada alat rusak) */}
                        {notifikasi && notifikasi.length > 0 && (
                            <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/10 blur-3xl rounded-full"></div>
                        )}

                        <div className="flex items-center justify-between mb-6 relative z-10">
                            <h3 className="text-xl font-bold text-white">Perhatian Alat</h3>
                            {notifikasi && notifikasi.length > 0 && (
                                <span className="w-3 h-3 rounded-full bg-red-500 animate-pulse"></span>
                            )}
                        </div>

                        <div className="flex-1 overflow-y-auto pr-2 space-y-4 relative z-10">
                            {notifikasi && notifikasi.length > 0 ? (
                                notifikasi.map((alat) => (
                                    <div key={alat.id_alat} className="bg-zinc-900 border border-red-500/20 rounded-2xl p-4 flex items-center gap-4 hover:border-red-500/50 transition-colors cursor-default">
                                        <div className="w-12 h-12 bg-zinc-800 rounded-xl flex items-center justify-center text-2xl border border-zinc-700 overflow-hidden">
                                            {/* Tampilkan gambar jika ada, kalau tidak ada tampilkan icon */}
                                            {alat.gambar && alat.gambar !== '/images/placeholder.jpg' ? (
                                                <img src={alat.gambar} alt={alat.nama_alat} className="w-full h-full object-cover" />
                                            ) : (
                                                alat.icon || '🛠️'
                                            )}
                                        </div>
                                        <div>
                                            <h4 className="text-white font-bold text-sm">{alat.nama_alat}</h4>
                                            <p className="text-xs text-red-400 mt-1 flex items-center gap-1">
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
                                                {alat.status}
                                            </p>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="flex flex-col items-center justify-center h-full text-center text-zinc-500 space-y-3 py-8">
                                    <span className="text-4xl">✨</span>
                                    <p className="text-sm font-medium">Semua alat beroperasi<br/>dalam kondisi prima.</p>
                                </div>
                            )}
                        </div>
                    </div>

                </div>

            </div>
        </MainLayout>
    );
}
