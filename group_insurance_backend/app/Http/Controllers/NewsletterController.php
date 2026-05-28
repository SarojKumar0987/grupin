<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Newsletter;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;

class NewsletterController extends Controller
{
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
    public function subscribe(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'email' => 'required|email|unique:newsletter,email',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => false,
                'message' => 'Validation Error',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            $newsletter = new Newsletter();
            $newsletter->email = $request->email;
            $newsletter->status = 'subscribed';
            $newsletter->save();

            return response()->json([
                'status' => true,
                'message' => 'Subscribed successfully',
                'data' => $newsletter
            ], 201);
        } catch (\Exception $e) {
            return response()->json([
                'status' => false,
                'message' => 'Subscription failed: ' . $e->getMessage()
            ], 500);
        }
    }

    public function unsubscribe(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'email' => 'required|email|exists:newsletter,email',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => false,
                'message' => 'Validation Error',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            $newsletter = Newsletter::where('email', $request->email)->first();
            if ($newsletter) {
                $newsletter->status = 'unsubscribed';
                $newsletter->save();

                return response()->json([
                    'status' => true,
                    'message' => 'Unsubscribed successfully',
                    'data' => $newsletter
                ], 200);
            } else {
                return response()->json([
                    'status' => false,
                    'message' => 'Email not found'
                ], 404);
            }
        } catch (\Exception $e) {
            return response()->json([
                'status' => false,
                'message' => 'Unsubscription failed: ' . $e->getMessage()
            ], 500);
        }
    }

    public function list(Request $request){
        $authCheck = $this->authorizeRoles(['super_admin', 'support']);
        if ($authCheck !== true) return $authCheck;
        
        if($request->has('status')){
            $per_page = request()->get('per_page', 10);
            $status = request()->get('status');
            if(!in_array($status, ['subscribed', 'unsubscribed'])){
                return response()->json([
                    'status' => false,
                    'message' => 'Invalid status filter'
                ], 400);
            }
            $newsletters = Newsletter::where('status', $status)->paginate($per_page);
            return response()->json([
                'status' => true,
                'data' => $newsletters
            ], 200);
        }

        $per_page = $request->get('per_page', 10);
        $newsletters = Newsletter::paginate($per_page);
        return response()->json([
            'status' => true,
            'data' => $newsletters
        ], 200);
    }
}

