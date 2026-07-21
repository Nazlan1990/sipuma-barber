<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use App\Models\Transaksi;
use App\Models\Layanan; // <-- Tambahan Model Layanan
use Inertia\Inertia;
use Carbon\Carbon;
use App\Models\Pengeluaran;
use App\Models\LogAktivitas;

class KasirController extends Controller
{
    // Menampilkan Halaman Kasir
    public function index()
    {
        // Ambil data dari database, lalu pasangkan dengan foto lokal yang ada di folder public/images
        $barbers = User::where('role', 'PEKERJA')
            ->select('id', 'name as nama')
            ->get()
            ->map(function ($barber, $index) {
                // Variabel $index dimulai dari 0, jadi kita tambah 1 agar namanya pas
                // menjadi barber1.jpg, barber2.jpg, dst.
                $nomorUrut = $index + 1;
                $barber->foto = '/images/barber' . $nomorUrut . '.jpg';
                return $barber;
            });

        // Ambil data layanan secara dinamis dari database
        $layanan = Layanan::orderBy('harga', 'asc')->get()->map(function ($item) {
            // Kita aliaskan 'nama_layanan' menjadi 'nama' agar tidak merusak kode React Kasir yang sudah ada
            $item->nama = $item->nama_layanan;
            return $item;
        });

        return Inertia::render('Kasir/Index', [
            'barber' => $barbers,
            'layanan' => $layanan
        ]);
    }

    // Menyimpan Transaksi Pembayaran
    public function store(Request $request)
    {
        $request->validate([
            'nama_barber' => 'required|string',
            'jenis_layanan' => 'required|string',
            'total_harga' => 'required|numeric',
            'metode_pembayaran' => 'required|string|in:TUNAI,QRIS / TF',
        ]);

        $id_transaksi = 'TRX-' . date('dmy') . '-' . str_pad(rand(1, 9999), 4, '0', STR_PAD_LEFT);

        // 3. Simpan ke Database Transaksi
        Transaksi::create([
            'id_transaksi' => $id_transaksi,
            'nama_barber' => $request->nama_barber,
            'jenis_layanan' => $request->jenis_layanan,
            'total_harga' => $request->total_harga,
            'metode_pembayaran' => $request->metode_pembayaran,
            'tgl_bayar' => Carbon::now(),
        ]);

        // 3.5. CATAT KE LOG AKTIVITAS
        LogAktivitas::create([
            'aktor' => $request->nama_barber,
            'aksi'  => 'Memproses pembayaran ' . $request->jenis_layanan,
            'tipe'  => 'Transaksi'
        ]);

        return redirect()->back()->with('message', 'Transaksi berhasil diproses!');
    }

    // Menyimpan Pengeluaran Operasional (Pop-up)
    public function storePengeluaran(Request $request)
    {
        $request->validate([
            'nama_pengeluaran' => 'required|string|max:100',
            'nominal' => 'required|numeric|min:1',
        ]);

        $id_pengeluaran = 'OUT-' . date('dmy') . '-' . str_pad(rand(1, 9999), 4, '0', STR_PAD_LEFT);

        // 3. Simpan ke Database Pengeluaran
        Pengeluaran::create([
            'id_pengeluaran' => $id_pengeluaran,
            'jenis_pengeluaran' => $request->nama_pengeluaran,
            'nominal' => $request->nominal,
            'tgl_transaksi' => Carbon::now(),
        ]);

        // 3.5. CATAT KE LOG AKTIVITAS
        LogAktivitas::create([
            'aktor' => auth()->user()->name,
            'aksi'  => 'Mencatat pengeluaran: ' . $request->nama_pengeluaran,
            'tipe'  => 'Pengeluaran'
        ]);

        return redirect()->back()->with('message', 'Pengeluaran berhasil dicatat!');
    }
}
