<?php

use Illuminate\Http\Request; 
use App\Http\Controllers\AuthController;
use App\Http\Controllers\Client\ResultsController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\UResultController;
use App\Http\Controllers\Admin\ServiceController;

Route::get('/test', function () {
    return response()->json(['message' => 'API is working!']);
});

Route::post('/admin/login', [AuthController::class, 'adminLogin']);
Route::get('/results', [ResultsController::class, 'index']);

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/admin/dashboard', [DashboardController::class, 'index']);
    Route::get('/admin/appointments', [DashboardController::class, 'appointments']);
    Route::post('/admin/upload-result', [UResultController::class, 'store']);
});
use App\Http\Controllers\Client\BookingController;
Route::post('/book', [BookingController::class, 'store']);
use App\Http\Controllers\Client\ContactController;
Route::post('/contact', [ContactController::class, 'store']);


Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'clientLogin']);
Route::middleware('auth:sanctum')->get('/my-results', function (Request $request) {
    // Return only results for the logged-in user
    return $request->user()->results; // assuming you have a results relationship
});
use App\Http\Controllers\Admin\MessageController;

Route::get('/admin/messages', [MessageController::class, 'index']);


Route::get('/admin/adservices', [ServiceController::class, 'index']);
Route::post('/admin/adservices', [ServiceController::class, 'store']);
Route::put('/admin/adservices/{id}', [ServiceController::class, 'update']);
Route::delete('/admin/adservices/{id}', [ServiceController::class, 'destroy']);
 


Route::get('/adservices', [ServiceController::class, 'index']);


Route::post('/login', [AuthController::class, 'clientLogin']);

use App\Http\Controllers\Admin\UserController;

Route::get('/admin/users', [UserController::class, 'index']);
Route::delete('/admin/users/{id}', [UserController::class, 'destroy']);
use App\Http\Controllers\Admin\AppointmentController;

Route::get('/admin/appointments', [AppointmentController::class, 'index']);


Route::put('/admin/appointments/{id}', [AppointmentController::class, 'update']);
Route::delete('/admin/appointments/{id}', [AppointmentController::class, 'destroy']);
Route::patch('/admin/appointments/{id}/complete', [AppointmentController::class, 'markCompleted']);
// routes/api.php

   use App\Http\Controllers\LabServiceController;

Route::get('/lab-services', [LabServiceController::class, 'index']);


Route::get('/admin/stats', [DashboardController::class, 'stats']);
