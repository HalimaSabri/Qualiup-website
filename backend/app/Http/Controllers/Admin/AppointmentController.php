<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Appointment; // or Booking, depending on your model

class AppointmentController extends Controller
{
    // In your AppointmentController
public function index()
{
    $appointments = Appointment::with('user')->get();
    return response()->json($appointments);
}
    public function update(Request $request, $id)
{
    $appointment = \App\Models\Appointment::findOrFail($id);
    $appointment->update($request->all());
    return response()->json(['message' => 'Appointment updated', 'appointment' => $appointment]);
}


public function destroy($id)
{
    $appointment = \App\Models\Appointment::findOrFail($id);
    $appointment->delete();
    return response()->json(['message' => 'Appointment deleted']);
}

public function markCompleted($id)
{
    $appointment = \App\Models\Appointment::findOrFail($id);
    $appointment->status = 'completed'; // Make sure you have a 'status' column
    $appointment->save();
    return response()->json(['message' => 'Appointment marked as completed']);
}
public function store(Request $request)
{
    $user = auth()->user(); // or find user by email if admin is creating

    $appointment = Appointment::create([
        'user_id' => $user->id,
        'name' => $request->name,
        'email' => $request->email,
        'appointment_date' => $request->appointment_date,
        // other fields...
    ]);

    return response()->json(['message' => 'Appointment created', 'appointment' => $appointment]);
}
}
