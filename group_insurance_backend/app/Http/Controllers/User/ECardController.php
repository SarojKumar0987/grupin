<?php

namespace App\Http\Controllers\User;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;
use App\Models\Notification;
class ECardController extends Controller
{
    /**
     * Upload and store E-card PDF
     */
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
    public function uploadecard(Request $request)
    {
        $authCheck = $this->authorizeRoles(['super_admin', 'support']);
        if ($authCheck !== true)
            return $authCheck;

        $request->validate([
            'ecard' => 'required|file|mimes:pdf|max:5120',
        ]);

        $fileName = $request->file('ecard')->getClientOriginalName();
        $filePath = 'e-cards/' . $fileName;

        // Check if file already exists, delete it
        if (Storage::exists($filePath)) {
            Storage::delete($filePath);
        }

        // Store the new file
        $path = $request->file('ecard')->storeAs('e-cards', $fileName);
            Notification::create([
                'user_id' => Auth::user()->id ?? null,
                'org_id'  => Auth::user()->org_id,
                'type'    => 'ecard_ready',
                'message' => 'Your profile has been updated by Admin',
                'is_read' => false,
            ]);
        return response()->json([
            'success' => true,
            'message' => 'E-card stored successfully (replaced if existed)',
            'file_name' => $fileName,
            'path' => $path,
        ]);
    }

    public function downloadECard(Request $request)
    {
        $authCheck = $this->authorizeRoles(['super_admin', 'support', 'employee']);
        if ($authCheck !== true)
            return $authCheck;

        $request->validate([
            'org_id' => 'required|integer',
            'name' => 'required|string',
            'employee_code' => 'required|string',
            'action' => 'nullable|string|in:view,download',
        ]);

        $orgId = $request->org_id;
        $name = strtolower(preg_replace('/\s+/', '_', $request->name));
        $employeeCode = $request->employee_code;
        $action = strtolower(trim($request->action ?? 'view'));

        $fileName = "{$orgId}_{$name}_{$employeeCode}.pdf";
        $filePath = storage_path("app/private/e-cards/{$fileName}");

        if (!file_exists($filePath)) {
            return response()->json([
                'success' => false,
                'message' => 'E-card not found.'
            ], 404);
        }

        return $action === 'download'
            ? response()->download($filePath, $fileName)
            : response()->file($filePath);
    }





}
