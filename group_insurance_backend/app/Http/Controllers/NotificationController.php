<?php

namespace App\Http\Controllers;
use Illuminate\Support\Facades\Auth;
use App\Models\Notification;
use Illuminate\Http\Request;

class NotificationController extends Controller
{
    /**
     * Send notification
     */
    public function sendNotification(Request $request)
    {
        $request->validate([
            'type' => 'required|in:ticket_update,policy_upload,ecard_ready,request_status,invoice_upload',
            'message' => 'required|string',
            'org_id' => 'nullable|exists:organizations,id',
            'user_id' => 'nullable|exists:users,id',
        ]);

        $type = $request->type;
        $message = $request->message;
        $orgId = $request->org_id;
        $userId = $request->user_id;

        // Case 1: Specific user
        if ($userId) {
            Notification::create([
                'user_id' => $userId,
                'org_id'  => $orgId,
                'type'    => $type,
                'message' => $message,
                'is_read' => false,
            ]);

            return response()->json([
                'status' => true,
                'message' => 'Notification sent to single user successfully'
            ]);
        }

        // Case 2: All org_admin + employees of an org
        if ($orgId) {
            $users = \App\Models\User::where('org_id', $orgId)
                ->whereIn('role', ['org_admin', 'employee'])
                ->get();

            foreach ($users as $user) {
                Notification::create([
                    'user_id' => $user->id,
                    'org_id'  => $orgId,
                    'type'    => $type,
                    'message' => $message,
                    'is_read' => false,
                ]);
            }

            return response()->json([
                'status' => true,
                'message' => 'Notification sent to all org_admin and employees successfully'
            ]);
        }

        // No target found
        return response()->json([
            'status' => false,
            'message' => 'No target specified (user_id or org_id required)'
        ], 400);
    }

    /**
     * List notifications
     */
    public function listNotifications(Request $request)
    {
        $request->validate([
            'user_id' => 'nullable|exists:users,id',
            'org_id' => 'nullable|exists:organizations,id',
            'is_read' => 'nullable|boolean',
        ]);

        $query = Notification::query();

        if ($request->has('user_id')) {
            $query->where('user_id', $request->user_id);
        }

        if ($request->has('org_id')) {
            $query->where('org_id', $request->org_id);
        }

        if ($request->has('is_read')) {
            $query->where('is_read', $request->is_read);
        }

        $notifications = $query->latest()->get();

        return response()->json([
            'status' => true,
            'message' => 'Notifications fetched successfully',
            'data' => $notifications
        ]);
    }
      public function listNotificationsforuser(Request $request)
    {
        $authUser = Auth::user();

        $notifications = Notification::query()
            ->where(function ($q) use ($authUser) {
                $q->whereNull('user_id') // global notifications
                  ->orWhere('user_id', $authUser->id); // personal notifications
            })
            ->orderByDesc('created_at')
            ->get();

        return response()->json([
            'status' => true,
            'message' => 'Notifications fetched successfully',
            'data' => $notifications
        ]);
    }

    /**
     * Mark notification(s) as read
     */
    public function markAsRead(Request $request)
    {
        $request->validate([
            'notification_id' => 'required|array',
            'notification_id.*' => 'exists:notifications,id',
        ]);

        $authUser = Auth::user();

        $updated = Notification::whereIn('id', $request->notification_id)
            ->where(function ($q) use ($authUser) {
                $q->whereNull('user_id')
                  ->orWhere('user_id', $authUser->id);
            })
            ->update(['is_read' => true]);

        return response()->json([
            'status' => true,
            'message' => $updated > 0 ? 'Notification(s) marked as read' : 'No notifications updated'
        ]);
    }

}
