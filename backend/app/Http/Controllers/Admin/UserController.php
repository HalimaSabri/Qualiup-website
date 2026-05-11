<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;

class UserController extends Controller
{
    public function index()
    {
        // If you have an is_admin column, you can filter out admins:
        // return User::where('is_admin', false)->get();

        // Otherwise, return all users:
        return User::all();
    }
    public function destroy($id)
{
    $user = \App\Models\User::findOrFail($id);
    $user->delete();
    return response()->json(['message' => 'User deleted']);
}
}