<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Complaint extends Model
{
    use HasFactory;

    protected $fillable = [
        'tracking_number',
        'user_id',
        'anonymous_phone',
        'type',
        'zone',
        'description',
        'photo_path',
        'location_text',
        'location_lat',
        'location_lng',
        'status',
        'admin_response',
    ];

    protected $casts = [
        'location_lat' => 'decimal:7',
        'location_lng' => 'decimal:7',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
