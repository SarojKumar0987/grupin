<?php

namespace App\Http\Controllers\User;

use App\Imports\MembersImport;
use Carbon\Carbon;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Member;
use App\Models\Dependent;
use App\Models\Organization;
use App\Models\User;
use App\Models\Policy;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Maatwebsite\Excel\Facades\Excel;
use Illuminate\Support\Str;


class MemberController extends Controller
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


    public function store(Request $request)
    {
        $authCheck = $this->authorizeRoles(['super_admin', 'support']);
        if ($authCheck !== true) return $authCheck;

        $validatedData = $request->validate([
            // Member fields
            'org_id'          => 'required|exists:organizations,id',
            'policy_id'       => 'required|exists:policies,id',
            'name'            => 'required|string|max:150',
            'email'           => 'required|email|unique:users,email',
            'phone'           => 'required|string|max:20',
            'employee_code'   => 'required|string|max:50',
            'coverage_details' => 'nullable|array',
            'member_number'   => 'required|unique:members,member_number',
            'ecard_url'       => 'required|file|mimes:pdf|max:2048',
            'status'          => 'in:active,inactive',

            // Dependent fields (all nullable)
            'dependent_name'       => 'nullable|string|max:150',
            'relation'   => 'nullable|in:spouse,daughter,son,father,mother',
            'dob'        => 'nullable|date',
            'gender'     => 'nullable|in:male,female,other',
            'dep_coverage_details' => 'nullable|array',
            'dep_status' => 'nullable|in:active,inactive',
        ]);

        // ✅ File upload with same path logic as uploadMultiplePDFs()
        if ($request->hasFile('ecard_url')) {
            $org = Organization::find($request->org_id);
            $policy = Policy::find($request->policy_id);

            // Create safe folder names
            $orgName = Str::slug($org->name ?? 'unknown_org', '_');
            $policyName = Str::slug(
                $policy->name
                    ?? $policy->policy_name
                    ?? $policy->title
                    ?? 'unknown_policy',
                '_'
            );

            // ✅ Folder: ecards/{org}/{policy} (on public disk)
            $path = "ecards/{$orgName}/{$policyName}";

            // ✅ Store file under same structure
            $fileName = $request->file('ecard_url')->getClientOriginalName();
            $storedPath = $request->file('ecard_url')->storeAs($path, $fileName, 'public');

            $validatedData['ecard_url'] = $storedPath;
        }

        // ✅ User creation (unchanged)
        $user = User::create([
            'name'   => $request->name,
            'email'  => $request->email,
            'phone'  => $request->phone,
            'role'   => 'employee',
            'org_id' => $request->org_id,
        ]);

        $validatedData['user_id'] = $user->id;

        // ✅ Member creation (unchanged)
        $member = Member::create($validatedData);

        // ✅ Dependent creation (unchanged)
        if ($request->filled('dependent_name') && $request->filled('relation')) {
            Dependent::create([
                'name'             => $request->dependent_name,
                'member_id'        => $member->id,
                'member_number'    => $member->member_number,
                'policy_id'        => $member->policy_id,
                'relation'         => $request->relation,
                'dob'              => $request->dob,
                'gender'           => $request->gender,
                'coverage_details' => $request->dep_coverage_details,
                'status'           => $member->status,
            ]);
        }

        return response()->json([
            'status'  => true,
            'message' => 'Member and dependent created successfully',
            'member'  => $member->load('dependents'),
        ], 201);
    }


    public function index(Request $request)
    {
        // $authCheck = $this->authorizeRoles(['super_admin', 'support']);
        // if ($authCheck !== true)
        //     return $authCheck;

        $perPage = $request->get('per_page');
        $members = Member::with(['organization', 'user', 'policy'])->paginate($perPage);

        return response()->json([
            'status' => true,
            'message' => 'Members retrieved successfully',
            'members' => $members,
        ], 200);
    }
    public function show($id)
    {
        // $authCheck = $this->authorizeRoles(['super_admin', 'support']);
        // if ($authCheck !== true)
        //     return $authCheck;

        $member = Member::with(['organization', 'user', 'policy', 'dependents'])->find($id);

        if (!$member) {
            return response()->json(['error' => 'Member not found'], 404);
        }

        return response()->json([
            'status' => true,
            'message' => 'Member retrieved successfully',
            'member' => $member,
        ], 200);
    }
    public function update(Request $request, $id)
    {
        $this->authorizeRoles(['super_admin', 'support']);

        $member = Member::find($id);
        if (!$member) {
            return response()->json(['error' => 'Member not found'], 404);
        }

        $validatedData = $request->validate([
            'org_id'          => 'sometimes|exists:organizations,id',
            'policy_id'       => 'sometimes|exists:policies,id',
            'employee_code'   => 'sometimes|string|max:50',
            'coverage_details' => 'nullable|array',
            'member_number'   => 'sometimes|unique:members,member_number,' . $member->id,
            'ecard_url'       => 'nullable|file|mimes:pdf|max:2048',
            'status'          => 'in:active,inactive',

            'name'       => 'nullable|string|max:150',
            'relation'   => 'nullable|in:spouse,daughter,son,father,mother',
            'dob'        => 'nullable|date',
            'gender'     => 'nullable|in:male,female,other',
            'dep_coverage_details' => 'nullable|array',
            'dep_status' => 'nullable|in:active,inactive',
        ]);

        if ($request->hasFile('ecard_url')) {
            $path = $request->file('ecard_url')->store('ecards', 'public');
            $validatedData['ecard_url'] = $path;
        } else {
            unset($validatedData['ecard_url']);
        }

        $member->update($validatedData);

        if ($request->filled('name') || $request->filled('relation')) {
            $dependent = $member->dependents()->first();
            if ($dependent) {
                $dependent->update([
                    'name'            => $request->dependent_name,
                    'relation'        => $request->relation,
                    'dob'             => $request->dob,
                    'gender'          => $request->gender,
                    'coverage_details' => $request->dep_coverage_details,
                    'status'          => $request->dep_status,
                ]);
            } else {
                Dependent::create([
                    'member_id'       => $member->id,
                    'member_number'   => $member->member_number,
                    'name'            => $request->dependent_name,
                    'relation'        => $request->relation,
                    'dob'             => $request->dob,
                    'gender'          => $request->gender,
                    'coverage_details' => $request->dep_coverage_details,
                    'status'          => $request->dep_status,
                ]);
            }
        }

        return response()->json([
            'status'  => true,
            'message' => 'Member and dependent updated successfully',
            'member'  => $member->load('dependents')
        ]);
    }
    public function destroy($id)
    {
        $authCheck = $this->authorizeRoles(['super_admin', 'support']);
        if ($authCheck !== true)
            return $authCheck;

        $member = Member::find($id);
        if (!$member) {
            return response()->json(['error' => 'Member not found'], 404);
        }

        $member->delete();

        return response()->json([
            'status' => true,
            'message' => 'Member deleted successfully'
        ], 200);
    }


    public function uploadMembers(Request $request)
    {
        $request->validate([
            'file'      => 'required|mimes:xlsx,csv,xls|max:20480', // max 20MB
            'org_id'    => 'required|exists:organizations,id',
            'policy_id' => 'required|exists:policies,id',
        ]);

        try {
            $file = $request->file('file');
            $orgId = $request->org_id;
            $policyId = $request->policy_id;

            // ✅ Use queue or chunked import for large files
            Excel::import(new MembersImport($orgId, $policyId), $file);

            return response()->json([
                'status'  => true,
                'message' => 'Members import started successfully. Please wait a few moments.'
            ]);
        } catch (\Exception $e) {

            return response()->json([
                'status'  => false,
                'message' => 'Import failed',
                'error'   => $e->getMessage()
            ], 500);
        }
    }
    public function organizationDetails(Request $request, $id)
    {
        $authCheck = $this->authorizeRoles(['super_admin', 'support','org_admin']);
        if ($authCheck !== true) return $authCheck;

        if (!is_numeric($id)) {
            return response()->json(['error' => 'Invalid organization id'], 400);
        }

        $organization = DB::table('organizations')->where('id', $id)->first();
        if (!$organization) {
            return response()->json(['error' => 'Organization not found'], 404);
        }

        $perPage = $request->input('per_page', 10);
        $search  = trim($request->input('search'));

        $members = DB::table('members')
            ->join('organizations', 'members.org_id', '=', 'organizations.id')
            ->leftJoin('users', 'members.user_id', '=', 'users.id')
            ->leftJoin('policies', 'members.policy_id', '=', 'policies.id')
            ->where('members.org_id', $id)

            // APPLY FILTER ONLY IF SEARCH EXISTS
            ->when(!empty($search), function ($query) use ($search) {
                $query->where(function ($q) use ($search) {
                    $q->where('members.employee_code', 'LIKE', "%{$search}%")
                        ->orWhere('members.member_number', 'LIKE', "%{$search}%")
                        ->orWhere('users.name', 'LIKE', "%{$search}%")
                        ->orWhere('policies.type', 'LIKE', "%{$search}%")
                        ->orWhere('organizations.name', 'LIKE', "%{$search}%");
                });
            })

            ->select(
                'members.*',
                'organizations.name as organization_name',
                'users.name as user_name',
                'users.email as user_email',
                'policies.id as policy_id',
                'policies.type as policy_type'
            )
            ->paginate($perPage);

        return response()->json([
            'status' => true,
            'message' => 'Organization retrieved successfully',
            'members' => $members->items(),
            'pagination' => [
                'current_page' => $members->currentPage(),
                'last_page' => $members->lastPage(),
                'per_page' => $members->perPage(),
                'total' => $members->total(),
            ],
        ], 200);
    }
    public function UserDetals($id)
    {
        if (!is_numeric($id)) {
            return response()->json(['error' => 'Invalid user id'], 400);
        }
        $user = User::find($id);
        if (!$user) {
            return response()->json(['error' => 'User not found'], 404);
        }
        $members = Member::where('user_id', $user->id)
            ->get();
        $dependents = Dependent::whereIn('member_id', $members->pluck('id'))
            ->with('member')
            ->get();
        return response()->json([
            'status' => true,
            'message' => 'Organization retrieved successfully',
            'user' => $user,
            'members' => $members,
            'dependent' => $dependents,
        ], 200);
    }

    public function uploadMultiplePDFs(Request $request)
    {
        // Validate request
        $request->validate([
            'org_id' => 'required|integer',
            'policy_id' => 'required|integer',
            'ecard_url.*' => 'required|file|mimes:pdf|max:10240', // max 10MB per PDF
        ]);

        $orgId = $request->org_id;
        $policyId = $request->policy_id;

        // Get organization and policy names
        $org = Organization::find($orgId);
        $policyInfo = Policy::find($policyId);

        if (!$org || !$policyInfo) {
            return response()->json(['error' => 'Invalid organization or policy ID'], 422);
        }

        // Sanitize folder names (remove spaces, special chars)
        $orgName = Str::slug($org->name, '_');
        $policyName = Str::slug($policyInfo->name, '_');

        $uploadedFiles = [];
        $errors = [];

        if ($request->hasFile('ecard_url')) {
            foreach ($request->file('ecard_url') as $file) {
                $fileName = $file->getClientOriginalName();

                $member = Member::where('org_id', $orgId)
                    ->where('policy_id', $policyId)
                    ->where('ecard_url', $fileName)
                    ->first();

                if (!$member) {
                    $errors[] = $fileName . " does not match DB record";
                    continue;
                }

                $path = "ecards/{$orgName}/{$policyName}";

                // ✅ Store file on the 'public' disk
                $storedPath = $file->storeAs($path, $fileName, 'public');

                // Update database
                $member->ecard_url = $storedPath;
                $member->save();

                $uploadedFiles[] = $fileName;
            }
        }

        if (empty($uploadedFiles)) {
            return response()->json([
                'error' => 'No files uploaded',
                'details' => $errors
            ], 422);
        }

        return response()->json([
            'success' => 'Files uploaded successfully',
            'uploaded_files' => $uploadedFiles,
            'errors' => $errors
        ]);
    }
}
