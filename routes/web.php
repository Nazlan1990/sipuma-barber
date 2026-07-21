<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\KasirController;
use App\Http\Controllers\InventarisController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\LaporanController;
use App\Http\Controllers\StafController;
use App\Http\Controllers\LayananController;

// Tambahan class untuk fitur Lupa Password
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Http\Request;

Route::redirect('/', '/login');

// === ROUTE PENGATUR ARAH LOGIN ===
Route::get('/dashboard', function () {
    $user = auth()->user();
    if ($user->role === 'PEMILIK') {
        return redirect()->route('dashboard-admin');
    } else {
        return redirect('/kasir');
    }
})->middleware(['auth', 'verified'])->name('dashboard');

// === ROUTE PROFILE BAWAAN LARAVEL ===
Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';

// === ROUTE UNTUK LUPA PASSWORD (STAF MINTA RESET) ===
Route::post('/forgot-password/request', [StafController::class, 'requestReset'])->name('password.request.admin');

// --- FITUR PEKERJA ---
Route::get('/kasir', [KasirController::class, 'index'])->name('kasir.index');
Route::post('/kasir/transaksi', [KasirController::class, 'store'])->name('kasir.store');
Route::post('/kasir/pengeluaran', [KasirController::class, 'storePengeluaran'])->name('kasir.pengeluaran.store');

Route::get('/inventaris', [InventarisController::class, 'index'])->name('inventaris.index');
Route::get('/api/inventaris/search', [InventarisController::class, 'searchAPI']);
Route::post('/api/inventaris/update-status', [InventarisController::class, 'updateStatus']);

// --- FITUR PEMILIK (ADMIN) ---
Route::get('/dashboard-admin', [DashboardController::class, 'index'])->name('dashboard-admin');
Route::get('/laporan-bulanan', [LaporanController::class, 'index'])->name('laporan.bulanan');

// Route Manajemen Peralatan
Route::get('/inventaris-admin', [InventarisController::class, 'indexAdmin'])->name('inventaris.admin');
Route::post('/inventaris-admin', [InventarisController::class, 'store'])->name('inventaris.store');
Route::put('/inventaris-admin/{id}', [InventarisController::class, 'update'])->name('inventaris.update');
Route::post('/inventaris-admin/{id}/service', [InventarisController::class, 'service'])->name('inventaris.service');

// Route Manajemen Staf
Route::get('/staf-barber', [StafController::class, 'index'])->name('staf-barber.index');
Route::post('/staf-barber', [StafController::class, 'store'])->name('staf-barber.store');
Route::put('/staf-barber/{id}', [StafController::class, 'update'])->name('staf-barber.update');
Route::delete('/staf-barber/{id}', [StafController::class, 'destroy'])->name('staf-barber.destroy');

// Route Manajemen Layanan
Route::get('/layanan-admin', [LayananController::class, 'index'])->name('layanan-admin.index');
Route::post('/layanan-admin', [LayananController::class, 'store'])->name('layanan-admin.store');
Route::put('/layanan-admin/{id}', [LayananController::class, 'update'])->name('layanan-admin.update');
Route::delete('/layanan-admin/{id}', [LayananController::class, 'destroy'])->name('layanan-admin.destroy');

// === ROUTE UNTUK ADMIN SETUJUI RESET PASSWORD ===
Route::post('/staf-barber/{id}/approve-reset', [StafController::class, 'approveReset'])->name('staf.approve_reset');
