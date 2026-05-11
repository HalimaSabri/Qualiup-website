<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Appointment extends Model
{
    protected $fillable = ['name', 'email', 'appointment_date'];
    public function user() {
           return $this->belongsTo(\App\Models\User::class);
       }

}
