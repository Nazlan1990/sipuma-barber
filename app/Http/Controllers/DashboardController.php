<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Transaksi;
use App\Models\Pengeluaran;
use App\Models\LogAktivitas;
use Carbon\Carbon;
use App\Models\Peralatan;

class DashboardController extends Controller
{
    public function index()
    {
        // 1. Ambil waktu bulan ini untuk kalkulasi 4 Kartu Atas
        $bulanIni = Carbon::now()->month;
        $tahunIni = Carbon::now()->year;
        $hariIni = Carbon::today();

        $totalPemasukan = Transaksi::whereMonth('tgl_bayar', $bulanIni)
                                   ->whereYear('tgl_bayar', $tahunIni)
                                   ->sum('total_harga');

        $totalPengeluaran = Pengeluaran::whereMonth('tgl_transaksi', $bulanIni)
                                       ->whereYear('tgl_transaksi', $tahunIni)
                                       ->sum('nominal');

        $labaBersih = $totalPemasukan - $totalPengeluaran;

        $transaksiHariIni = Transaksi::whereDate('tgl_bayar', $hariIni)->count();

        // 2. Siapkan Data untuk Grafik Garis (7 Hari Terakhir)
        $dataGrafik = [];
        for ($i = 6; $i >= 0; $i--) {
            $tanggal = Carbon::today()->subDays($i);
            $totalHarian = Transaksi::whereDate('tgl_bayar', $tanggal)->sum('total_harga');

            $dataGrafik[] = [
                'name' => $tanggal->locale('id')->isoFormat('ddd'), // Hasilnya: Sen, Sel, Rab...
                'pendapatan' => (int) $totalHarian
            ];
        }

        // 3. Ambil 5 Aktivitas Terbaru
        $aktivitasTerbaru = LogAktivitas::orderBy('created_at', 'desc')->take(5)->get();

        // 4. BARU: Ambil 5 Transaksi Terakhir
        $transaksiTerakhir = Transaksi::orderBy('created_at', 'desc')->take(5)->get();

        // 5. BARU: Ambil Alat Bermasalah (Status selain 'Baik')
        $alatBermasalah = Peralatan::where('status', '!=', 'Baik')->get();

        // Kirim semua data ke React
        return Inertia::render('Admin/Dashboard', [
            'keuangan' => [
                'pemasukan' => $totalPemasukan,
                'pengeluaran' => $totalPengeluaran,
                'laba' => $labaBersih,
                'transaksi_hari_ini' => $transaksiHariIni
            ],
            'grafik' => $dataGrafik,
            'aktivitas' => $aktivitasTerbaru,
            'transaksi' => $transaksiTerakhir, // <--- CUKUP TULIS NAMA VARIABELNYA SAJA
            'notifikasi' => $alatBermasalah
        ]);
    }
}
