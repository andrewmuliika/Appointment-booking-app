<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\Rules\Password;
use Illuminate\Validation\Rule;

class AuthController extends Controller
{
    /**
     * Register new user
     * POST /register
     */
    public function register(Request $request)
    {
        // Base validation rules
        $request->merge(['role' => strtolower($request->role)]);
        $validationRules = [
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email',
            'password' => ['required', 'confirmed', Password::defaults()],
            'phone' => 'required|string|max:20',
            'role' => 'required|string|in:patient,doctor,admin,receptionist,Admin',
        ];

        // Add doctor-specific validation
        if ($request->role === 'doctor') {
            $validationRules['specialization'] = 'required|string|max:255';
            $validationRules['license_number'] = 'required|string|max:100|unique:users,license_number';
            $validationRules['hospital_affiliation'] = 'nullable|string|max:255';
        }

        // Validate request
        $validated = $request->validate($validationRules);

        // Create user data array
        $userData = [
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => Hash::make($validated['password']),
            'phone' => $validated['phone'],
            'role' => $validated['role'],
        ];

        // Add doctor-specific fields
        if ($request->role === 'doctor') {
            $userData['specialization'] = $validated['specialization'];
            $userData['license_number'] = $validated['license_number'];
            $userData['hospital_affiliation'] = $validated['hospital_affiliation'] ?? null;
        }

        // Create user
        $user = User::create($userData);

        return response()->json([
            'success' => true,
            'message' => 'User registered successfully',
            'data' => $user,
        ], 201);
    }

    /**
     * Login user
     * POST /login
     */
    public function login(Request $request)
    {
        $credentials = $request->validate([
            'email' => 'required|email',
            'password' => 'required'
        ]);

        if (Auth::attempt($credentials)) {
            $user = Auth::user();
            $token = $user->createToken('auth-token')->plainTextToken; // ← ADD THIS LINE

            return response()->json([
                'success' => true,
                'message' => 'Login successful!',
                'data' => $user,
                'token' => $token // ← ADD THIS LINE
            ]);
        }

        return response()->json([
            'success' => false,
            'message' => 'Invalid credentials'
        ], 401);
    }

    /**
     * Logout user
     * POST /logout
     */
    public function logout(Request $request)
    {
        // Revoke the token that was used to authenticate the current request
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'success' => true,
            'message' => 'Logged out successfully!'
        ]);
    }

    /**
     * Get current user profile
     * GET /me
     */
    public function me(Request $request)
    {
        $user = Auth::user();
        if (!$user) {
            return response()->json([
                'success' => false,
                'message' => 'Not authenticated'
            ], 401);
        }
        return response()->json([
            'success' => true,
            'data' => $user
        ]);
    }
}