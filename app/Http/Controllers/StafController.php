<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use Inertia\Inertia;
use Illuminate\Support\Facades\Hash;

class StafController extends Controller
{
    public function index(Request $request)
    {
        $query = User::query();

        if ($request->has('search') && $request->search != '') {
            $query->where('name', 'like', '%' . $request->search . '%');
        }

        $staf = $query->orderBy('created_at', 'desc')->get();

        return Inertia::render('Admin/DataStaf', [
            'staf' => $staf,
            'filters' => $request->only('search')
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'no_hp' => 'nullable|string|max:20',
            'role' => 'required|string|in:PEMILIK,PEKERJA',
            'password' => 'required|string|min:8',
            'foto' => 'nullable|image|mimes:jpeg,png,jpg,webp|max:2048', // Validasi foto
        ]);

        $path_foto = null;
        if ($request->hasFile('foto')) {
            $file = $request->file('foto');
            $nama_file = time() . '_' . $file->getClientOriginalName();
            $file->move(public_path('images/staf'), $nama_file);
            $path_foto = '/images/staf/' . $nama_file;
        }

        User::create([
            'name' => $request->name,
            'email' => $request->email,
            'no_hp' => $request->no_hp,
            'role' => $request->role,
            'password' => Hash::make($request->password),
            'foto' => $path_foto, // Simpan path foto ke database
        ]);

        return redirect()->back()->with('message', 'Staf baru dan fotonya berhasil ditambahkan!');
    }

    public function update(Request $request, $id)
    {
        $staf = User::findOrFail($id);

        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users,email,' . $staf->id,
            'no_hp' => 'nullable|string|max:20',
            'role' => 'required|string|in:PEMILIK,PEKERJA',
            'password' => 'nullable|string|min:8',
            'foto' => 'nullable|image|mimes:jpeg,png,jpg,webp|max:2048', // Validasi foto
        ]);

        $dataUpdate = [
            'name' => $request->name,
            'email' => $request->email,
            'no_hp' => $request->no_hp,
            'role' => $request->role,
        ];

        if ($request->filled('password')) {
            $dataUpdate['password'] = Hash::make($request->password);
        }

        // Proses jika ada upload foto profil baru
        if ($request->hasFile('foto')) {
            $file = $request->file('foto');
            $nama_file = time() . '_' . $file->getClientOriginalName();
            $file->move(public_path('images/staf'), $nama_file);
            $dataUpdate['foto'] = '/images/staf/' . $nama_file;
        }

        $staf->update($dataUpdate);

        return redirect()->back()->with('message', 'Data staf berhasil diperbarui!');
    }

    public function destroy($id)
    {
        $staf = User::findOrFail($id);

        if (auth()->id() === $staf->id) {
            return redirect()->back()->withErrors(['message' => 'Anda tidak bisa menghapus akun Anda sendiri!']);
        }

        $staf->delete();

        return redirect()->back()->with('message', 'Data staf berhasil dihapus!');
    }

    // 1. Fungsi untuk Staf meminta reset password
    public function requestReset(Request $request)
    {
        $request->validate(['email' => 'required|email|exists:users,email']);

        User::where('email', $request->email)->update(['reset_status' => 'pending']);

        return back()->with('status', 'Permintaan reset berhasil dikirim ke Admin.');
    }

    // 2. Fungsi untuk Admin menyetujui reset password
    public function approveReset($id)
    {
        $user = User::findOrFail($id);

        $user->update([
            'password' => Hash::make('Sipuma123!'), // Password dikembalikan ke default
            'reset_status' => 'none' // Status antrean dihilangkan
        ]);

        return back()->with('message', 'Password staf berhasil direset menjadi: Sipuma123!');
    }
}
