<?php

namespace App\Http\Controllers;

use App\Models\Layanan;
use Illuminate\Http\Request;
use Inertia\Inertia;

class LayananController extends Controller
{
    public function index()
    {
        $layanans = Layanan::orderBy('created_at', 'desc')->get();

        return Inertia::render('Admin/ManajemenLayanan', [
            'layanans' => $layanans
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'nama_layanan' => 'required|string|max:255',
            'harga' => 'required|numeric|min:0',
        ]);

        Layanan::create($request->all());

        return redirect()->back()->with('message', 'Layanan baru berhasil ditambahkan!');
    }

    public function update(Request $request, $id)
    {
        $layanan = Layanan::findOrFail($id);

        $request->validate([
            'nama_layanan' => 'required|string|max:255',
            'harga' => 'required|numeric|min:0',
        ]);

        $layanan->update($request->all());

        return redirect()->back()->with('message', 'Data layanan berhasil diperbarui!');
    }

    public function destroy($id)
    {
        Layanan::findOrFail($id)->delete();

        return redirect()->back()->with('message', 'Layanan berhasil dihapus!');
    }
}
