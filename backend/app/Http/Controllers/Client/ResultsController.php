<?php
namespace App\Http\Controllers\Client;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Result;
use Illuminate\Support\Facades\Storage;

class ResultsController extends Controller
{
    public function store(Request $request)
{
    $validated = $request->validate([
        'appointment_id' => 'required|integer',
        'test_type' => 'required|string',
        'result_file' => 'nullable|file|mimes:pdf,jpg,jpeg,png|max:2048',
    ]);

    $filePath = null;
    if ($request->hasFile('result_file')) {
        $filePath = $request->file('result_file')->store('results', 'public');
    }

    $result = Result::create([
        'user_id'        => auth()->id(), // ✅ Association avec l'utilisateur connecté
        'appointment_id' => $validated['appointment_id'],
        'test_type'      => $validated['test_type'],
        'result_file'    => $filePath,
    ]);

    return response()->json(['message' => 'Result uploaded successfully!', 'result' => $result]);
}

}