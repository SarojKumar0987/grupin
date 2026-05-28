<?php

namespace App\Http\Controllers\User;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use App\Models\Ticket;
use Illuminate\Support\Facades\Storage;
use App\Models\User;
class TicketController extends Controller
{
public function store(Request $request)
{
    $authUser = Auth::user(); // could be User or Member model depending on guard

    // Check if login is from 'user' or 'member'
    $guard = Auth::getDefaultDriver(); // e.g. 'web' or 'member'

    // Normalize user info
    if ($guard === 'member') {
        // If member is logged in, get their associated user
        $member = $authUser; // logged-in member
        $user = User::find($member->user_id);

        if (!$user) {
            return response()->json(['message' => 'No associated user found for this member'], 400);
        }

        $orgId = $member->org_id;
        $userId = $user->id;
        $role = 'member';
    } else {
        // Normal user login
        $user = $authUser;
        $orgId = $user->org_id;
        $userId = $user->id;
        $role = $user->role;
    }

    // ✅ Allow employee, org_admin, and members to raise tickets
    if (!in_array($role, ['employee', 'org_admin', 'member'])) {
        return response()->json(['message' => 'You are not allowed to raise a ticket'], 403);
    }

    $request->validate([
        'subject'     => 'required|string|max:255',
        'description' => 'required|string',
        'category'    => 'required|in:policy,ecard,general,endorsement',
        'priority'    => 'nullable|in:low,medium,high',
        'file'        => 'nullable|file|mimes:pdf,jpg,jpeg,png,csv|max:5120',
    ]);

    // ✅ Handle file upload
    $filePath = null;
    if ($request->hasFile('file')) {
        $filePath = $request->file('file')->store('tickets', 'public');
    }

    // ✅ Auto set TAT (24h from now)
    $tat = now()->addHours(24);

    $ticket = Ticket::create([
        'user_id'     => $userId,
        'org_id'      => $orgId,
        'subject'     => $request->subject,
        'description' => $request->description,
        'category'    => $request->category,
        'priority'    => $request->priority ?? 'medium',
        'tat'         => $tat,
        'file'        => $filePath,
    ]);

    return response()->json([
        'message' => 'Ticket created successfully',
        'ticket'  => [
            'id'          => $ticket->id,
            'subject'     => $ticket->subject,
            'description' => $ticket->description,
            'category'    => $ticket->category,
            'priority'    => $ticket->priority,
            'tat'         => $ticket->tat,
            'file_url'    => $filePath ? Storage::url($filePath) : null,
        ],
    ], 201);
}


    /**
     * View tickets
     */
    public function index(Request $request)
{
    $authUser = Auth::user(); 
    $guard = Auth::getDefaultDriver(); 

    if ($guard === 'member') {
        $member = $authUser; 
        $user = User::find($member->user_id);

        if (!$user) {
            return response()->json(['message' => 'No associated user found for this member'], 400);
        }

        $orgId = $member->org_id;
        $userId = $user->id;
        $role = 'member';
    } else {
        $user = $authUser;
        $orgId = $user->org_id;
        $userId = $user->id;
        $role = $user->role;
    }

    $perPage = $request->input('per_page', 10);
    $perPage = is_numeric($perPage) ? max(1, min((int)$perPage, 100)) : 10;

    if (in_array($user->role, ['employee', 'org_admin'])) {
        $tickets = Ticket::where('user_id', $user->id)->paginate($perPage);
    } elseif (in_array($user->role, ['super_admin', 'support'])) {
        $tickets = Ticket::with('user', 'organization')->paginate($perPage);
    } else {
        return response()->json(['message' => 'Unauthorized'], 403);
    }

    return response()->json([
        'status' => true,
        'message' => 'Tickets retrieved successfully',
        'tickets' => $tickets->items(),
        'pagination' => [
            'current_page' => $tickets->currentPage(),
            'last_page' => $tickets->lastPage(),
            'per_page' => $tickets->perPage(),
            'total' => $tickets->total(),
        ],
    ]);
}


   public function reply(Request $request, Ticket $ticket)
{
    $user = Auth::user();

    if (!in_array($user->role, ['super_admin', 'support']) && $ticket->user_id !== $user->id) {
        return response()->json(['message' => 'You are not allowed to reply on this ticket'], 403);
    }

    $request->validate([
        'message' => 'required|string',
    ]);

    $reply = $ticket->replies()->create([
        'user_id' => $user->id,
        'message' => $request->message,
    ]);

    return response()->json([
        'status'  => true,
        'message' => 'Reply added successfully',
        'reply'   => [
            'id'        => $reply->id,
            'user_id'   => $reply->user_id,
            'user_role' => $user->role,
            'message'   => $reply->message,
            'created_at'=> $reply->created_at,
        ]
    ]);
}


    public function replyuser(){
        return response()->json(['message' => 'Reply added']);

    }

public function show(Ticket $ticket)
    {
        $user = Auth::user();

        if (in_array($user->role, ['employee', 'org_admin']) && $ticket->user_id !== $user->id) {
            return response()->json(['message' => 'You can only view your own tickets'], 403);
        }

        // Load replies with the ticket
        $ticket->load('replies.user');

        return response()->json($ticket);
    }

    /**
     * Update ticket status (only support/admin)
     */
    public function updateStatus(Request $request, Ticket $ticket)
    {
        $user = Auth::user();

        if (!in_array($user->role, ['super_admin', 'support'])) {
            return response()->json(['message' => 'Only admin/support can update status'], 403);
        }

        $request->validate([
            'status' => 'required|in:open,in_progress,resolved,closed',
        ]);

        $ticket->status = $request->status;
        $ticket->save();

        return response()->json(['message' => 'Ticket status updated', 'ticket' => $ticket]);
    }
}
