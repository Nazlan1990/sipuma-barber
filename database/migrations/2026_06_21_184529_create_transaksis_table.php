<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('transaksi', function (Blueprint $table) {
            // Menggunakan String untuk ID sesuai DPPL (misal: TRX-0001)
            $table->string('id_transaksi', 15)->primary();
            $table->string('nama_barber', 50);
            $table->string('jenis_layanan', 50);
            $table->integer('total_harga');
            $table->string('metode_pembayaran', 20);
            $table->dateTime('tgl_bayar');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('transaksi');
    }
};
