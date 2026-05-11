<?php

namespace App\Http\Controllers;

use App\Models\LabService;
use Illuminate\Http\Request;

class LabServiceController extends Controller
{
    public function index()
    {
        return response()->json(LabService::all());
    }
}