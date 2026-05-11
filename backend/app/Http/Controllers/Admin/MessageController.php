<?php
namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ContactMessage;

class MessageController extends Controller
{
    public function index()
    {
        // Get the latest 5 messages
        $messages = ContactMessage::orderBy('created_at', 'desc')->take(5)->get();
        return response()->json(['messages' => $messages]);
    }
}