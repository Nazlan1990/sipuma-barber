<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('peralatan', function (Blueprint $table) {
            $table->string('id_alat', 15)->primary(); // Misal: ALAT-001
            $table->string('nama_alat', 100);
            $table->string('status', 20); // 'Baik', 'Perbaikan', atau 'Rusak'
            $table->string('pelapor', 50)->nullable();
            $table->string('gambar')->nullable();
            $table->string('icon', 10)->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('peralatan');
    }
};
