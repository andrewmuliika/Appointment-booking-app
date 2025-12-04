<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\Doctor;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class UserController extends Controller
{
    public function register(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users',
            'password' => 'required|min:8|confirmed',
            'role' => 'required|in:patient,doctor',
            'phone' => 'nullable|string',
            'specialization' => 'required_if:role,doctor',
            'license_number' => 'required_if:role,doctor'
        ]);

        $user = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => Hash::make($validated['password']),
            'role' => $validated['role'],
            'phone' => $validated['phone'] ?? null
        ]);

        if ($validated['role'] === 'doctor') {
            Doctor::create([
                'user_id' => $user->id,
                'specialization' => $validated['specialization'],
                'license_number' => $validated['license_number'],
                'consultation_fee' => $request->consultation_fee ?? 0
            ]);
        }

        return response()->json([
            'success' => true,
            'message' => 'User registered successfully!',
            'data' => $user->load('doctor')
        ], 201);
    }
}
