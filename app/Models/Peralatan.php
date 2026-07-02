<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Peralatan extends Model
{
    use HasFactory;

    protected $table = 'peralatan';
    protected $primaryKey = 'id_alat';
    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = ['id_alat', 'nama_alat', 'status', 'pelapor', 'gambar', 'icon'];
}
