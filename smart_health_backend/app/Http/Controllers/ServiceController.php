<?php

namespace App\Http\Controllers;

use App\Models\Service;
use Illuminate\Http\Request;

class ServiceController extends Controller
{
    /**
     * Get all services
     * GET /services
     */
    public function index()
    {
        $services = Service::all();

        return response()->json([
            'success' => true,
            'data' => $services
        ]);
    }

    /**
     * Get specific service details
     * GET /services/{id}
     */
    public function show($id)
    {
        $service = Service::findOrFail($id);

        return response()->json([
            'success' => true,
            'data' => $service
        ]);
    }

    /**
     * Create new service (admin only)
     * POST /services
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'duration_minutes' => 'required|integer|min:15',
            'price' => 'required|numeric|min:0'
        ]);

        $service = Service::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Service created successfully!',
            'data' => $service
        ], 201);
    }

    /**
     * Update service (admin only)
     * PUT /services/{id}
     */
    public function update(Request $request, $id)
    {
        $service = Service::findOrFail($id);

        $validated = $request->validate([
            'name' => 'sometimes|string|max:255',
            'description' => 'nullable|string',
            'duration_minutes' => 'sometimes|integer|min:15',
            'price' => 'sometimes|numeric|min:0'
        ]);

        $service->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Service updated successfully!',
            'data' => $service
        ]);
    }

    /**
     * Delete service (admin only)
     * DELETE /services/{id}
     */
    public function destroy($id)
    {
        $service = Service::findOrFail($id);
        $service->delete();

        return response()->json([
            'success' => true,
            'message' => 'Service deleted successfully!'
        ]);
    }

    /**
     * Get services by duration
     * GET /services/filter/duration?min=30&max=60
     */
    public function filterByDuration(Request $request)
    {
        $minDuration = $request->get('min', 15);
        $maxDuration = $request->get('max', 120);

        $services = Service::whereBetween('duration_minutes', [$minDuration, $maxDuration])
            ->get();

        return response()->json([
            'success' => true,
            'data' => $services
        ]);
    }
}
