<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('pengeluaran', function (Blueprint $table) {
            $table->string('id_pengeluaran', 15)->primary();
            // Kita petakan "Nama Pengeluaran" dari form ke kolom "jenis_pengeluaran"
            $table->string('jenis_pengeluaran', 100);
            $table->integer('nominal');
            $table->dateTime('tgl_transaksi');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('pengeluaran');
    }
};
