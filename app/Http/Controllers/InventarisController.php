<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Peralatan;
use Inertia\Inertia;
use App\Models\Pengeluaran;
use Carbon\Carbon;
use App\Models\LogAktivitas;
use App\Models\User;

class InventarisController extends Controller
{
    // 1. Menampilkan Halaman Awal
    public function index()
    {
        $alat = Peralatan::orderBy('created_at', 'desc')->get();

        // FUNGSI BARU: Ambil semua data staf yang memiliki role PEKERJA
        $pekerja = User::where('role', 'PEKERJA')->get();

        return Inertia::render('Inventaris/Index', [
            'alat' => $alat,
            'pekerja' => $pekerja // <--- KIRIM DATA PEKERJA KE REACT
        ]);
    }

    // 2. Endpoint khusus untuk Axios dari React (Sesuai Modul)
    public function searchAPI(Request $request)
    {
        $keyword = $request->query('q');

        // Cari alat yang namanya mirip dengan ketikan user
        $hasilPencarian = Peralatan::where('nama_alat', 'like', '%' . $keyword . '%')->get();

        // Kembalikan dalam format JSON agar bisa dibaca oleh Axios
        return response()->json($hasilPencarian);
    }

    // 3. Menampilkan Halaman Admin (DENGAN FITUR PENCARIAN)
    public function indexAdmin(Request $request)
    {
        $query = Peralatan::query();

        // Tangkap kata kunci pencarian dari React
        if ($request->has('search') && $request->search != '') {
            $query->where('nama_alat', 'like', '%' . $request->search . '%');
        }

        // Ambil data (diurutkan dari yang terbaru)
        $alat = $query->orderBy('created_at', 'desc')->get();

        return Inertia::render('Admin/ManajemenPeralatan', [
            'alat' => $alat,
            'filters' => $request->only('search') // Kirim kembali kata kunci ke React
        ]);
    }

    // 4. Menyimpan Alat Baru
    public function store(Request $request)
    {
        // Validasi: Pastikan yang diupload benar-benar file gambar (jpeg, png, jpg)
        $request->validate([
            'nama_alat' => 'required|string|max:100',
            'gambar'    => 'required|image|mimes:jpeg,png,jpg,webp|max:2048', // Maksimal 2MB
        ]);

        // Proses Upload Gambar
        $path_gambar = '/images/placeholder.jpg'; // Gambar cadangan jika gagal
        if ($request->hasFile('gambar')) {
            $file = $request->file('gambar');
            // Buat nama file unik agar tidak bentrok (misal: 17180000_clipper.jpg)
            $nama_file = time() . '_' . $file->getClientOriginalName();
            // Simpan gambar ke dalam folder public/images/peralatan
            $file->move(public_path('images/peralatan'), $nama_file);
            // Simpan path-nya untuk dimasukkan ke database
            $path_gambar = '/images/peralatan/' . $nama_file;
        }

        // Generate ID Alat (Misal: ALAT-123)
        $id_alat = 'ALAT-' . str_pad(rand(1, 999), 3, '0', STR_PAD_LEFT);

        Peralatan::create([
            'id_alat'   => $id_alat,
            'nama_alat' => $request->nama_alat,
            'status'    => 'Baik',
            'pelapor'   => '-',
            'gambar'    => $path_gambar, // Masukkan link gambar asli yang baru diupload
            'icon'      => '🛠️', // Kita isi ikon default saja karena sekarang fokus ke gambar
        ]);

        return redirect()->back()->with('message', 'Alat baru beserta gambarnya berhasil ditambahkan!');
    }

    // 5. Mencatat Biaya Servis Alat
    public function service(Request $request, $id_alat)
    {
        $request->validate([
            'nominal' => 'required|numeric|min:1',
        ]);

        $alat = Peralatan::where('id_alat', $id_alat)->firstOrFail();

        // A. Catat uang keluar ke tabel Pengeluaran
        $id_pengeluaran = 'OUT-' . date('dmy') . '-' . str_pad(rand(1, 9999), 4, '0', STR_PAD_LEFT);
        Pengeluaran::create([
            'id_pengeluaran' => $id_pengeluaran,
            'jenis_pengeluaran' => 'Biaya Servis: ' . $alat->nama_alat,
            'nominal' => $request->nominal,
            'tgl_transaksi' => Carbon::now(),
        ]);

        // B. Ubah status alat kembali menjadi "Baik"
        $alat->update([
            'status' => 'Baik',
            'pelapor' => '-'
        ]);

        return redirect()->back()->with('message', 'Biaya servis dicatat & Alat kembali beroperasi!');
    }

    // 6. Endpoint untuk mengupdate status alat dari Halaman Pekerja
    public function updateStatus(Request $request)
    {
        $request->validate([
            'id_alat' => 'required|string',
            'status'  => 'required|string',
            'pelapor' => 'required|string'
        ]);

        $alat = Peralatan::where('id_alat', $request->id_alat)->first();

        if ($alat) {
            $alat->update([
                'status'  => strtoupper($request->status), // Paksa jadi huruf besar semua di database
                'pelapor' => $request->pelapor
            ]);
        }

        LogAktivitas::create([
            'aktor' => $request->pelapor,
            'aksi'  => 'Mengubah status alat menjadi ' . $request->status,
            'tipe'  => 'Inventaris'
        ]);

        // UBAH JADI REDIRECT: Agar React Inertia langsung memuat ulang data tanpa refresh browser
        return redirect()->back()->with('message', 'Status berhasil diperbarui!');
    }

    // 7. FUNGSI BARU: Untuk menyimpan hasil Edit Data Alat dari Admin
    // 7. FUNGSI BARU: Untuk menyimpan hasil Edit Data Alat dari Admin
    public function update(Request $request, $id_alat)
    {
        // Tambahkan validasi gambar (nullable artinya opsional/tidak wajib)
        $request->validate([
            'nama_alat' => 'required|string|max:100',
            'status'    => 'required|string',
            'gambar'    => 'nullable|image|mimes:jpeg,png,jpg,webp|max:2048',
        ]);

        $alat = Peralatan::where('id_alat', $id_alat)->firstOrFail();

        // Siapkan data dasar yang pasti diubah
        $dataUpdate = [
            'nama_alat' => $request->nama_alat,
            'status'    => $request->status
        ];

        // Jika admin mengunggah gambar baru di pop-up edit
        if ($request->hasFile('gambar')) {
            $file = $request->file('gambar');
            $nama_file = time() . '_' . $file->getClientOriginalName();
            $file->move(public_path('images/peralatan'), $nama_file);

            // Tambahkan path gambar baru ke dalam data yang akan diupdate
            $dataUpdate['gambar'] = '/images/peralatan/' . $nama_file;
        }

        // Lakukan proses update ke database
        $alat->update($dataUpdate);

        return redirect()->back()->with('message', 'Data alat beserta gambar berhasil diubah!');
    }
}
