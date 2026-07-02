<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Transaksi extends Model
{
    use HasFactory;

    protected $table = 'transaksi';
    protected $primaryKey = 'id_transaksi';
    public $incrementing = false; // Karena ID kita String, bukan auto-increment angka
    protected $keyType = 'string';

    protected $fillable = [
        'id_transaksi',
        'nama_barber',
        'jenis_layanan',
        'total_harga',
        'metode_pembayaran',
        'tgl_bayar',
    ];
}
