<?php
namespace App\Http\Controllers\Client;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Appointment;

class BookingController extends Controller
{
    public function store(Request $request)
{
    $validated = $request->validate([
        'name' => 'required|string',
        'email' => 'required|email',
        'appointment_date' => 'required|date',
    ]);

    $appointment = Appointment::create($validated);

    return response()->json([
        'message' => 'Appointment booked successfully!',
        'appointment' => $appointment
    ], 201);
}
}