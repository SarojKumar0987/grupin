<?php

namespace App\Http\Controllers\User;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Policy;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;
use App\Models\Organization;
use Illuminate\Support\Facades\Storage;


class PolicyController extends Controller
{
    /**
     * Create a new Policy
     */
    public function store(Request $request)
    {
        $this->authorizeRoles(['super_admin', 'support']);

        $validator = Validator::make($request->all(), [
            'org_id'         => 'required|exists:organizations,id',
            'type'           => 'required|in:health,pa,term,affinity',
            'document_urls'  => 'required|array',
            'name' => 'required|string|max:255',
            'document_urls.*' => 'file|mimes:pdf|max:2048', // multiple PDFs allowed
            'start_date'     => 'required|date',
            'end_date'       => 'required|date|after_or_equal:start_date',
            'status'         => 'required|in:active,inactive,expired',
        ]);

        if ($validator->fails()) {
            return response()->json(['error' => $validator->errors()->first()], 400);
        }

        $data = $validator->validated();
        $uploadedFiles = [];

        // ✅ Multiple PDF Uploads
        if ($request->hasFile('document_urls')) {
            foreach ($request->file('document_urls') as $file) {
                $path = $file->store('policies', 'public');
                $uploadedFiles[] = $path; // store each path
            }
        }

        // Store JSON array in DB
        $data['document_urls'] = $uploadedFiles;

        // Create policy
        $policy = Policy::create([
            'org_id'        => $data['org_id'],
            'type'          => $data['type'],
            'name'          => $data['name'],
            'document_urls' => $data['document_urls'],
            'start_date'    => $data['start_date'],
            'end_date'      => $data['end_date'],
            'status'        => $data['status'],
        ]);

        return response()->json([
            'status'  => true,
            'message' => 'Policy created successfully with multiple files',
            'policy'  => $policy,
        ], 201);
    }


    /**
     * List Policies with pagination
     */
    public function index(Request $request)
    {
        $this->authorizeRoles(['super_admin', 'support']);

        // Get the 'per_page' from request, default to 10 if not provided
        $perPage = $request->input('per_page', 10);
        $perPage = is_numeric($perPage) ? max(1, min((int)$perPage, 100)) : 10;

        // Use paginate instead of get
        $policies = Policy::with('organization')->paginate($perPage);

        return response()->json([
            'status'   => true,
            'message'  => 'Policies retrieved successfully',
            'policies' => $policies->items(), // array of policies
            'pagination' => [
                'current_page' => $policies->currentPage(),
                'last_page'    => $policies->lastPage(),
                'per_page'     => $policies->perPage(),
                'total'        => $policies->lastPage(),
            ],
        ], 200);
    }


    /**
     * Get single Policy
     */
    public function show($id)
    {
        $this->authorizeRoles(['super_admin', 'support']);

        $policy = Policy::with('organization')->find($id);

        if (!$policy) {
            return response()->json(['error' => 'Policy not found'], 404);
        }

        return response()->json([
            'status'  => true,
            'message' => 'Policy retrieved successfully',
            'policy'  => $policy,
        ], 200);
    }

    /**
     * Update Policy
     */
    public function update(Request $request, $id)
    {
        $this->authorizeRoles(['super_admin', 'support']);

        $policy = Policy::find($id);
        if (!$policy) {
            return response()->json(['error' => 'Policy not found'], 404);
        }

        $validator = Validator::make($request->all(), [
            'org_id'          => 'sometimes|exists:organizations,id',
            'type'            => 'sometimes|in:health,pa,term,affinity',
            'name' => 'sometimes|string|max:255',
            'document_urls'   => 'nullable|array',
            'document_urls.*' => 'file|mimes:pdf|max:2048',
            'start_date'      => 'sometimes|date',
            'end_date'        => 'sometimes|date|after_or_equal:start_date',
            'status'          => 'sometimes|in:active,inactive,expired',
        ]);

        if ($validator->fails()) {
            return response()->json(['error' => $validator->errors()->first()], 400);
        }

        $data = $validator->validated();
        $uploadedFiles = [];

        if ($request->hasFile('document_urls')) {
            // Delete old files
            if ($policy->document_urls && is_array($policy->document_urls)) {
                foreach ($policy->document_urls as $oldFile) {
                    if (Storage::disk('public')->exists($oldFile)) {
                        Storage::disk('public')->delete($oldFile);
                    }
                }
            }

            // Upload new files
            foreach ($request->file('document_urls') as $file) {
                $filename = time() . '_' . $file->getClientOriginalName();
                $path = $file->storeAs('policies', $filename, 'public');
                $uploadedFiles[] = $path;
            }

            $data['document_urls'] = $uploadedFiles;
        } else {
            // Keep old files
            $data['document_urls'] = $policy->document_urls;
        }

        $policy->update($data);

        // Return full URLs
        $policyResponse = $policy->toArray();
        $policyResponse['document_urls'] = $policy->document_urls
            ? array_map(fn($url) => Storage::url($url), $policy->document_urls)
            : [];

        return response()->json([
            'status'  => true,
            'message' => 'Policy updated successfully',
            'policy'  => $policyResponse,
        ], 200);
    }


    /**
     * Delete Policy
     */
    public function destroy($id)
    {
        $this->authorizeRoles(['super_admin', 'support']);

        $policy = Policy::find($id);
        if (!$policy) {
            return response()->json(['error' => 'Policy not found'], 404);
        }

        $policy->delete();

        return response()->json([
            'status'  => true,
            'message' => 'Policy deleted successfully',
        ], 200);
    }

    /**
     * Helper to check user roles
     */
    private function authorizeRoles(array $roles)
    {
        $user = Auth::user();
        if (!$user || !in_array($user->role, $roles)) {
            return response()->json([
                'status'  => false,
                'message' => 'You are not authorized to perform this action.',
            ], 403);
        }
        return true;
    }

    public function PolicyDetails($id)
    {
        $authCheck = $this->authorizeRoles(['super_admin', 'support','org_admin']);
        if ($authCheck !== true) return $authCheck;

        if (!is_numeric($id)) {
            return response()->json(['error' => 'Invalid organization id'], 400);
        }

        $organization = Organization::find($id);
        if (!$organization) {
            return response()->json(['error' => 'Organization not found'], 404);
        }
        $Policy = Policy::where('org_id', $id)->get();
        // $users = User::where('org_id', $id)->get(); --- IGN



        return response()->json([
            'status' => true,
            'message' => 'Organization retrieved successfully',
            'organization' => $organization,

            'Policy' => $Policy
        ], 200);
    }
}
