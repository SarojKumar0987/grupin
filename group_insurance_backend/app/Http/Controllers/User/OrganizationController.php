<?php

namespace App\Http\Controllers\User;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Organization;
use App\Helpers\Organization as OrgHelper;
use Illuminate\Support\Facades\Mail;
use App\Mail\OrginaztationMail;
use Illuminate\Support\Facades\Auth;
use App\Models\User;

class OrganizationController extends Controller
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
    protected function conflictResponse($message = 'Conflict', $data = [])
    {
        return response()->json([
            'success' => false,
            'message' => $message,
        ], 409);
    }
    public function registerOrgination(Request $request)
    {
        $authCheck = $this->authorizeRoles(['super_admin', 'support']);
        if ($authCheck !== true) return $authCheck;
        $validatedData = OrgHelper::validateOrganization($request);
        if (!is_array($validatedData)) {
            return response()->json(['error' => $validatedData], 400);
        }
        $user = Organization::where('contact_person_email', $request->contact_person_email)->first();
        if ($user) {
            return $this->conflictResponse('Email Already Registered');
        }
        if ($request->hasFile('logo_url')) {
            $logoPath = $request->file('logo_url')->store('logos', 'public');
        } else {
            $logoPath = null;
        }

        $baseUrl = config('app.url');
        $qrCodeUrl = $baseUrl . '/api' . '/' . $validatedData['org_code'] . '/send-otp';

        $organization = Organization::create([
            "name" => $validatedData['name'],
            "logo_url" => $logoPath, // store file path instead of URL
            "qr_code_url" => $qrCodeUrl, // store generated url here
            "address_line1" => $validatedData['address_line1'],
            "address_line2" => $validatedData['address_line2'] ?? null,
            "pincode" => $validatedData['pincode'],
            "status" => $validatedData['status'],
            "city" => $validatedData['city'],
            "org_code" => $validatedData['org_code'],
            "state" => $validatedData['state'],
            "country" => $validatedData['country'],
            "contact_person_name" => $validatedData['contact_person_name'],
            "contact_person_email" => $validatedData['contact_person_email'],
            "contact_person_phone" => $validatedData['contact_person_phone'],
            "relationship_manager_id" => $validatedData['relationship_manager_id'],
        ]);

        $user=User::create([
            'name' =>$request->contact_person_name,
            'email' =>$request->contact_person_email,
            'phone' =>$request->contact_person_phone,
            'role' => 'org_admin',
            'org_id' => $organization->id,]);

        // Send welcome email
        Mail::to($validatedData['contact_person_email'])->queue(new OrginaztationMail($organization));

        return response()->json([
            'status' => true,
            'message' => 'Organization registered successfully',
            'organization' => $organization,
            'user' => $user,
        ], 201);
    }

 public function updateOrganization(Request $request, $id)
{
    $authCheck = $this->authorizeRoles(['super_admin', 'support']);
    if ($authCheck !== true) return $authCheck;

    $organization = Organization::find($id);
    if (!$organization) {
        return response()->json(['error' => 'Organization not found'], 404);
    }

    $validatedData = OrgHelper::UpdatevalidateOrganization($request, true); // true = update mode
    if (!is_array($validatedData)) {
        return response()->json(['error' => $validatedData], 400);
    }

    if ($request->hasFile('logo_url')) {
        $logoPath = $request->file('logo_url')->store('logos', 'public');
    } else {
        $logoPath = $organization->logo_url; // keep old logo
    }

    // ✅ Handle org_code and QR code — only regenerate if org_code changed
    if (!empty($validatedData['org_code']) && $validatedData['org_code'] !== $organization->org_code) {
        $baseUrl = config('app.url');
        $qrCodeUrl = $baseUrl . '/api/' . $validatedData['org_code'] . '/send-otp';
        $orgCode = $validatedData['org_code'];
    } else {
        $qrCodeUrl = $organization->qr_code_url; // keep old QR
        $orgCode = $organization->org_code; // keep old org code
    }
    // ✅ Update organization
    $organization->update([
        "name" => $validatedData['name'],
        "logo_url" => $logoPath,
        "qr_code_url" => $qrCodeUrl,
        "address_line1" => $validatedData['address_line1'],
        "address_line2" => $validatedData['address_line2'] ?? null,
        "pincode" => $validatedData['pincode'],
        "status" => $validatedData['status'],
        "city" => $validatedData['city'],
        "org_code" => $orgCode,
        "state" => $validatedData['state'],
        "country" => $validatedData['country'],
        "contact_person_name" => $validatedData['contact_person_name'],
        "contact_person_email" => $validatedData['contact_person_email'],
        "contact_person_phone" => $validatedData['contact_person_phone'],
        "relationship_manager_id" => $validatedData['relationship_manager_id'],
    ]);

    // ✅ Update related org admin user
    $user = User::where('org_id', $organization->id)
        ->where('role', 'org_admin')
        ->first();

    if ($user) {
        $user->update([
            'name' => $validatedData['contact_person_name'],
            'email' => $validatedData['contact_person_email'],
            'phone' => $validatedData['contact_person_phone'],
        ]);
    }

    return response()->json([
        'status' => true,
        'message' => 'Organization updated successfully',
        'organization' => $organization,
        'user' => $user,
    ], 200);
}


    public function organizationDetails($id)
    {
        $authCheck = $this->authorizeRoles(['super_admin', 'support']);
        if ($authCheck !== true) return $authCheck;
        if (!is_numeric($id)) {
            return response()->json(['error' => 'Invalid organization id'], 400);
        }
        $organization = Organization::find($id);
        if (!$organization) {
            return response()->json(['error' => 'Organization not found'], 404);
        }

        $query = User::where('org_id', $organization->id)
            ->whereIn('role', ['employee', 'org_admin'])
            ->with('organization');
        $users = $query->get();
        return response()->json([
            'status' => true,
            'message' => 'Organization retrieved successfully',
            'organization' => $organization,
            'users' => $users,
        ], 200);
    }

    public function organizationList(Request $request)
    {
        $authCheck = $this->authorizeRoles(['super_admin', 'support','org_admin']);
        if ($authCheck !== true) return $authCheck;

        $perPage = $request->input('per_page', 10);

        $perPage = is_numeric($perPage) ? max(1, min((int)$perPage, 100)) : 10;
        $organizations = Organization::paginate($perPage);

        return response()->json([
            'status' => true,
            'message' => 'Organizations retrieved successfully',
            'organizations' => $organizations,
        ], 200);
    }

    public function organizationDelete($id)
    {
        $authCheck = $this->authorizeRoles(['super_admin', 'support']);
        if ($authCheck !== true) return $authCheck;
        $organization = Organization::find($id);
        if (!$organization) {
            return response()->json(['error' => 'Organization not found'], 404);
        }
        $organization->delete();
        return response()->json([
            'status' => true,
            'message' => 'Organization deleted successfully',
        ], 200);
    }
}
