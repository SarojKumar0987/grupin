<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Enquiry;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;

class EnquiryController extends Controller
{

    private function authorizeRoles(array $roles)
    {
        $user = Auth::user();
        if (!$user || !in_array($user->role, $roles)) {
            return response()->json([
                'status' => false,
                'message' => 'You are not authorized to perform this action.'
            ], 403);
        }
        return true;
    }

    /**
     * List all enquiries with optional pagination
     */

    public function list(Request $request)
{
    $authCheck = $this->authorizeRoles(['super_admin']);
    if ($authCheck !== true)
        return $authCheck;

    try {
        $perPage = $request->input('per_page', 10); // default 10 per page
        $page = $request->input('page', 1);

        $enquiries = Enquiry::paginate($perPage, ['*'], 'page', $page);

        return response()->json([
            'message' => 'Enquiries retrieved successfully',
            'data' => $enquiries->items(),
            'pagination' => [
                'current_page' => $enquiries->currentPage(),
                'per_page' => $enquiries->perPage(),
                'total' => $enquiries->total(),
                'last_page' => $enquiries->lastPage(),
            ],
        ], 200);
    } catch (\Exception $e) {
        return response()->json([
            'error' => 'Failed to retrieve enquiries: ' . $e->getMessage()
        ], 500);
    }
}


    /**
     * Store a new enquiry
     */
    public function store(Request $request)
    {
        $request->validate([
            'org_name' => 'required|string',
            'phone' => 'required|string',
            'email' => 'required|email',
            'full_name' => 'required|string',
            'number_of_employee' => 'required|string',
            'insurance_type' => 'required|string',
        ], [
            'org_name.required' => 'Organization name is required.',
            'phone.required' => 'Phone number is required.',
            'email.required' => 'Email is required.',
            'email.email' => 'Please enter a valid email address.',
            'full_name.required' => 'Full name is required.',
            'number_of_employee.required' => 'Number of employees is required.',
            'number_of_employee.string' => 'Number of employees must be a string.',
            'insurance_type.required' => 'Insurance type is required.',
        ]);

        try {
            $enquiry = Enquiry::create([
                'org_name' => $request->org_name,
                'phone' => $request->phone,
                'email' => $request->email,
                'full_name' => $request->full_name,
                'number_of_employee' => $request->number_of_employee,
                'insurance_type' => $request->insurance_type,
            ]);

            return response()->json([
                'success' => true,
                'message' => 'Enquiry created successfully!',
                'data' => $enquiry,
            ], 201);
        } catch (\Exception $e) {
            return response()->json([
                'success' => true,
                'error' => 'Failed to retrieve enquiries: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Delete an enquiry (admin only)
     */
    public function destroy($id)
    {
        $authCheck = $this->authorizeRoles(['super_admin']);
        if ($authCheck !== true)
            return $authCheck;


        $enquiry = Enquiry::find($id);

        if (!$enquiry) {
            return response()->json([
                'error' => 'Enquiry not found.'
            ], 404);
        }

        $enquiry->delete();

        return response()->json([
            'message' => 'Enquiry deleted successfully!'
        ], 200);
    }
    public function updateStatus(Request $request, $id)
    {
        // Authorize roles (you can adjust this logic based on your auth setup)
        $user = Auth::user();
        if (!in_array($user->role, ['super_admin', 'support'])) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        // Validate request
        $validator = Validator::make($request->all(), [
            'status' => 'required|in:new,pending,hold,rejected,in_process',
        ]);

        if ($validator->fails()) {
            return response()->json(['error' => $validator->errors()->first()], 400);
        }

        // Find enquiry
        $enquiry = Enquiry::find($id);
        if (!$enquiry) {
            return response()->json(['message' => 'Enquiry not found'], 404);
        }

        // Update status
        $enquiry->status = $request->status;
        $enquiry->save();

        return response()->json([
            'message' => 'Enquiry status updated successfully',
            'enquiry' => $enquiry,
        ], 200);
    }
}

