<?php

namespace App\Http\Controllers\User;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Dependent;
use App\Models\Member;
use App\Models\Notification;
use Illuminate\Support\Facades\Auth;

class DependentController extends Controller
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

    public function index(Request $request)
    {
            $authCheck = $this->authorizeRoles(['super_admin', 'support']);
        if ($authCheck !== true) return $authCheck;
                $perPage = $request->get('per_page');

        $dependents = Dependent::with('member')->paginate(  $perPage);

        return response()->json([
            'status' => true,
            'message' => 'Dependents retrieved successfully',
            'dependents' => $dependents,
        ], 200);
    }

    /**
     * Get details of a specific dependent
     */
    public function show($id)
    {
            $authCheck = $this->authorizeRoles(['super_admin', 'support']);
        if ($authCheck !== true) return $authCheck;
        $dependent = Dependent::with('member')->find($id);

        if (!$dependent) {
            return response()->json(['error' => 'Dependent not found'], 404);
        }

        return response()->json([
            'status' => true,
            'message' => 'Dependent retrieved successfully',
            'dependent' => $dependent,
        ], 200);
    }

    /**
     * Update dependent details
     */
    public function update(Request $request, $id)
    {
            $authCheck = $this->authorizeRoles(['super_admin', 'support']);
        if ($authCheck !== true) return $authCheck;
        $dependent = Dependent::find($id);

        if (!$dependent) {
            return response()->json(['error' => 'Dependent not found'], 404);
        }

        $validated = $request->validate([
            'member_id' => 'sometimes|exists:members,id',
            'name' => 'sometimes|string|max:150',
            'member_number'=>'sometimes|exists:members,member_number',
            'relation' => 'sometimes|in:spouse,daughter,son,father,mother',
            'dob' => 'sometimes|date',
            'gender' => 'sometimes|in:male,female,other',
            'coverage_details' => 'nullable|array',
            'status' => 'in:active,inactive'
        ]);

        $dependent->update($validated);
   Notification::create([
                'user_id' => Auth::user()->id ?? null,
                'org_id'  => Auth::user()->org_id,
                'type'    => 'request_status',
                'message' => 'Your profile has been updated by Admin',
                'is_read' => false,
            ]);
        return response()->json([
            'status' => true,
            'message' => 'Dependent updated successfully',
            'dependent' => $dependent,
        ], 200);
    }

    /**
     * Delete a dependent
     */
    public function destroy($id)
    {
            $authCheck = $this->authorizeRoles(['super_admin', 'support']);
        if ($authCheck !== true) return $authCheck;
        $dependent = Dependent::find($id);

        if (!$dependent) {
            return response()->json(['error' => 'Dependent not found'], 404);
        }

        $dependent->delete();

        return response()->json([
            'status' => true,
            'message' => 'Dependent deleted successfully',
        ], 200);
    }
}
