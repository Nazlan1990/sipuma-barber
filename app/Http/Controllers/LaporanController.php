<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Transaksi;
use App\Models\Pengeluaran;
use Carbon\Carbon;

class LaporanController extends Controller
{
    public function index(Request $request)
    {
        // 1. Tangkap request bulan & tahun. Jika kosong, pakai bulan ini.
        $bulan = $request->query('bulan', Carbon::now()->month);
        $tahun = $request->query('tahun', Carbon::now()->year);

        // 2. Buat format tanggal untuk dikirim ke frontend React
        $tanggalFilter = Carbon::createFromDate($tahun, $bulan, 1);
        $namaBulan = $tanggalFilter->locale('id')->translatedFormat('F Y');
        $valueInputBulan = $tanggalFilter->format('Y-m'); // Format wajib untuk <input type="month">

        // 3. Kalkulasi Keuangan (Berdasarkan variabel $bulan dan $tahun di atas)
        $pemasukanTunai = Transaksi::whereMonth('tgl_bayar', $bulan)->whereYear('tgl_bayar', $tahun)->where('metode_pembayaran', 'TUNAI')->sum('total_harga');
        $pemasukanQris = Transaksi::whereMonth('tgl_bayar', $bulan)->whereYear('tgl_bayar', $tahun)->where('metode_pembayaran', 'QRIS / TF')->sum('total_harga');
        $totalPemasukan = $pemasukanTunai + $pemasukanQris;

        $totalPengeluaran = Pengeluaran::whereMonth('tgl_transaksi', $bulan)->whereYear('tgl_transaksi', $tahun)->sum('nominal');

        $labaBersih = $totalPemasukan - $totalPengeluaran;
        $totalTrx = Transaksi::whereMonth('tgl_bayar', $bulan)->whereYear('tgl_bayar', $tahun)->count();

        // 4. Ambil Riwayat
        $riwayatPemasukan = Transaksi::whereMonth('tgl_bayar', $bulan)->whereYear('tgl_bayar', $tahun)->get()
            ->map(function ($item) {
                return ['id' => $item->id_transaksi, 'tanggal' => $item->tgl_bayar, 'keterangan' => $item->jenis_layanan, 'staf' => $item->nama_barber, 'metode' => $item->metode_pembayaran, 'nominal' => $item->total_harga, 'tipe' => 'pemasukan'];
            });

        $riwayatPengeluaran = Pengeluaran::whereMonth('tgl_transaksi', $bulan)->whereYear('tgl_transaksi', $tahun)->get()
            ->map(function ($item) {
                return ['id' => $item->id_pengeluaran, 'tanggal' => $item->tgl_transaksi, 'keterangan' => $item->jenis_pengeluaran, 'staf' => 'Operasional', 'metode' => 'KAS', 'nominal' => $item->nominal, 'tipe' => 'pengeluaran'];
            });

        $historiGabungan = $riwayatPemasukan->concat($riwayatPengeluaran)->sortByDesc('tanggal')->values()->all();

        // 5. Lempar ke React
        return Inertia::render('Admin/LaporanBulanan', [
            'periode' => $namaBulan,
            'filterBulan' => $valueInputBulan, // Variabel baru untuk nilai kalender
            'ringkasan' => [
                'total_trx' => $totalTrx,
                'pemasukan_total' => $totalPemasukan,
                'pemasukan_tunai' => $pemasukanTunai,
                'pemasukan_qris' => $pemasukanQris,
                'pengeluaran' => $totalPengeluaran,
                'laba' => $labaBersih,
            ],
            'histori' => $historiGabungan
        ]);
    }
}
