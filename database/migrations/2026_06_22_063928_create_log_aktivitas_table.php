<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('log_aktivitas', function (Blueprint $table) {
            $table->id();
            $table->string('aktor', 50); // Siapa yang melakukan (misal: Nazlan)
            $table->string('aksi', 255); // Apa yang dilakukan (misal: "Memproses pembayaran Potong Reguler")
            $table->string('tipe', 20); // 'Transaksi', 'Inventaris', atau 'Pengeluaran' untuk ikon/warna
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('log_aktivitas');
    }
};
