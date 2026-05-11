<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\EventController;
use App\Http\Controllers\EventParticipantController;
use App\Http\Controllers\AuthController;

// Public routes
Route::get('/', [EventController::class, 'index'])->name('home');
Route::get('/events', [EventController::class, 'index'])->name('events.index');
Route::get('/events/{event}', [EventController::class, 'show'])->name('events.show');

// Authentication routes
Route::get('/login', [AuthController::class, 'showLogin'])->name('login');
Route::post('/login', [AuthController::class, 'login']);
Route::get('/register', [AuthController::class, 'showRegister'])->name('register');
Route::post('/register', [AuthController::class, 'register']);
Route::post('/logout', [AuthController::class, 'logout'])->name('logout');

// Protected routes
Route::middleware('auth')->group(function () {
    // Event management
    Route::get('/events/create', [EventController::class, 'create'])->name('events.create');
    Route::post('/events', [EventController::class, 'store'])->name('events.store');
    Route::get('/events/{event}/edit', [EventController::class, 'edit'])->name('events.edit');
    Route::put('/events/{event}', [EventController::class, 'update'])->name('events.update');
    Route::delete('/events/{event}', [EventController::class, 'destroy'])->name('events.destroy');
    
    // User dashboard
    Route::get('/dashboard', [EventController::class, 'dashboard'])->name('dashboard');
    
    // Event participation
    Route::post('/events/{event}/register', [EventParticipantController::class, 'register'])->name('events.register');
    Route::delete('/events/{event}/unregister', [EventParticipantController::class, 'unregister'])->name('events.unregister');
    
    // Event participants management (for event creators)
    Route::get('/events/{event}/participants', [EventParticipantController::class, 'participants'])->name('events.participants');
    Route::patch('/events/{event}/participants/{participant}/status', [EventParticipantController::class, 'updateStatus'])->name('events.participants.status');
});
