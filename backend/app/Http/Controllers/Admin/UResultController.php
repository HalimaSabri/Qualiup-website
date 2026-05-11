<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Result;
use App\Models\User;

class UResultController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'email' => 'required|email|exists:users,email',
            'test_name' => 'required|string',
            'file' => 'required|file|mimes:pdf,jpg,jpeg,png', // Accepts PDF and images
        ]);

        // Find the user by email
        $user = User::where('email', $request->email)->first();

        // Store the uploaded file
        $path = $request->file('file')->store('results', 'public');

        // Create the result record
        $result = Result::create([
            'user_id'   => $user->id,
            'test_name' => $request->test_name,
            'file_path' => $path,
            'status'    => 'completed',
        ]);

        return response()->json(['message' => 'Result uploaded successfully!', 'result' => $result]);
    }
}