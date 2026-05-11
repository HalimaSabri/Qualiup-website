<?php
// app/Http/Controllers/Admin/DashboardController.php
namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\Appointment;
use App\Models\Result;
use App\Models\Service;

class DashboardController extends Controller
{
    public function stats()
{
    $patients = \App\Models\User::count();
    $appointments = \App\Models\Appointment::count();
    $results = \App\Models\Result::count();
    $services = \App\Models\Service::count();

    \Log::info("Dashboard stats", compact('patients','services', 'appointments', 'results' ));

    return response()->json([
        'patients' => $patients,
        'appointments' => $appointments,
        'uploadresults' => $results,
        'tests' => $services, 
        'users' => \App\Models\User::count(),
        'messages' => 0,
    ]);
}
}