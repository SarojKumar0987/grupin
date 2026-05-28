<?php

namespace App\Http\Controllers\Auth;
use Illuminate\Validation\Rule;

use App\Models\Notification;
use App\Http\Controllers\Controller;
use App\Helpers\AuthValidation;
use Illuminate\Http\Request;
use App\Traits\ApiResponse;
use App\Models\User;
use App\Models\Member;
use Carbon\Carbon;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Auth;
use Exception;
use App\Mail\UserRegisteredMail;
use App\Models\Organization;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Log;
use Tymon\JWTAuth\Facades\JWTAuth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;

class AuthController extends Controller
{
    use ApiResponse;

    /**
     * Return a 409 Conflict response.
     */
    protected function conflictResponse($message = 'Conflict', $data = [])
    {
        return response()->json([
            'success' => false,
            'message' => $message,
            'data' => $data
        ], 409);
    }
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

public function SendOTP(Request $request)
{
    try {
        $validation = AuthValidation::validatePhone($request);
        if ($validation !== true) {
            return $this->validationErrorResponse($validation);
        }

        $phone = $request->phone;
        $otp = str_pad(random_int(0, 999999), 6, '0', STR_PAD_LEFT);
        $expiresAt = now()->addMinutes(10);

        // Find user by phone
        $user = User::where('phone', $phone)->first();
        if (!$user) {
            return response()->json([
                'status' => false,
                'message' => 'User Not Belongs to Any Organization! Please Contact Your Organization Admin',
            ], 401);
        }

        // Update OTP info
        $user->update([
            'otp' => $otp,
            'otp_expires_at' => $expiresAt,
            'is_verified' => false,
        ]);

        // ✅ Infobip SMS payload using your approved DLT template details
        $payload = [
            "messages" => [
                [
                    "from" => "ANTFIN", // DLT Header (as per registration)
                    "destinations" => [
                        ["to" => "91{$phone}"]
                    ],
                    "text" => "Hi User,\nYour One-Time Password (OTP) for verification is {$otp}.\nPlease do not share it with anyone for your security. GRUPIN.IN -ANTWORKS",
                    "regional" => [
                        "indiaDlt" => [
                            "principalEntityId" => "1401546910000020263", // Replace with your registered Entity ID
                            "contentTemplateId" => "1107176000541533006"  // ✅ Grupin OTP Template ID
                        ]
                    ]
                ]
            ]
        ];

        $response = Http::withHeaders([
            'Authorization' => 'App ' . config('services.infobip.api_key'),
            'Content-Type'  => 'application/json',
            'Accept'        => 'application/json',
        ])->post(config('services.infobip.url') . '/sms/2/text/advanced', $payload);

        if (!$response->successful()) {
            Log::error('Infobip SMS Error', ['response' => $response->body()]);
            return $this->serverErrorResponse('Failed to Send OTP');
        }

        return $this->okResponse([
            'phone' => substr($phone, 0, 3) . 'XXXXX' . substr($phone, -2),
        ], 'OTP Sent Successfully');

    } catch (Exception $e) {
        Log::error('Send OTP Error: ' . $e->getMessage());
        return $this->serverErrorResponse('Something Went Wrong While Sending OTP');
    }
}



    public function SendOTPForEmployee(Request $request, $org_name)
    {
        try {
            $phone = $request->phone;
            $org_id = $request->org_id;

            $organization = Organization::where('org_code', $org_name)->first();

            if (!$organization || $organization->id != $org_id) {
                return response()->json([
                    'status' => false,
                    'message' => 'Invalid Organization',
                ], 401);
            }

            $user = User::where('phone', $phone)
                ->where('org_id', $organization->id)
                ->where('role', 'employee')
                ->first();

            if (!$user) {
                return response()->json([
                    'status' => false,
                    'message' => 'Employee not found in this organization',
                ], 401);
            }

            $otp = str_pad(random_int(0, 999999), 6, '0', STR_PAD_LEFT);
            $expiresAt = now()->addMinutes(10);
            // Update OTP for existing user
            $user->update([
                'otp' => $otp,
                'otp_expires_at' => $expiresAt,
                'is_verified' => false,
            ]);
            $payload = [
                "messages" => [
                    [
                        "from" => "ANTPAY",
                        "destinations" => [
                            ["to" => "91{$phone}"]
                        ],
                        "text" => "OTP to Login on ANTPAY is $otp and is valid for 2 minutes. Do not share this OTP with anyone for security reasons. -ANTWORKS",
                        "regional" => [
                            "indiaDlt" => [
                                "principalEntityId" => "1401546910000020263",
                                "contentTemplateId" => "1107174540864698721"
                            ]
                        ]
                    ]
                ]
            ];
            $response = Http::withHeaders([
                'Authorization' => 'App ' . config('services.infobip.api_key'),
                'Content-Type'  => 'application/json',
                'Accept'        => 'application/json',
            ])->post(config('services.infobip.url') . '/sms/2/text/advanced', $payload);
            if (!$response->successful()) {
                Log::error('Infobip SMS Error', ['response' => $response->body()]);
                return $this->serverErrorResponse('Failed to Send OTP');
            }
            return $this->okResponse([
                'phone' => substr($phone, 0, 3) . 'XXXXX' . substr($phone, -2),
            ], 'OTP Sent Successfully');
        } catch (Exception $e) {
            Log::error('Send OTP Employee Error: ' . $e->getMessage());
            return $this->serverErrorResponse('Something went wrong');
        }
    }



    public function VerifyOTP(Request $request)
    {
        try {
            $validation = AuthValidation::validateOTP($request);
            if ($validation !== true) return $this->validationErrorResponse($validation);

            $accessTokenExpiry = now()->addMinutes(config('jwt.ttl'))->timestamp;
            $refreshTokenExpiry = now()->addMinutes(config('jwt.refresh_ttl'))->timestamp;

            $phone = trim($request->phone);
            $otp = trim($request->otp);

            $user = User::where('phone', $phone)->first();
            if (!$user) return $this->notFoundResponse('User Not Found');
            if ($user->otp !== $otp) return $this->unauthorizedResponse('Incorrect OTP.');
            if ($user->otp_expires_at && now()->gt($user->otp_expires_at)) {
                return $this->badRequestResponse('OTP expired. Request a new one.');
            }

            $user->update([
                'otp' => null,
                'otp_expires_at' => null,
                'is_verified' => true,
            ]);

            if ($user->email) {
                $accessToken = JWTAuth::customClaims([
                    'secret_id' => $user->secret_id,
                    'guard' => 'user',
                    'refresh' => false,
                    'exp' => $accessTokenExpiry,
                ])->fromUser($user);

                $refreshToken = JWTAuth::customClaims([
                    'secret_id' => $user->secret_id,
                    'guard' => 'user',
                    'refresh' => true,
                    'exp' => $refreshTokenExpiry,
                ])->fromUser($user);

                return $this->okResponse([
                    'access_token' => $accessToken,
                    'expires_in' => $accessTokenExpiry,
                    'refresh_token' => $refreshToken,
                    'refresh_token_expires' => $refreshTokenExpiry,
                ], 'User OTP Verified Successfully');
            }
        } catch (Exception $e) {
            Log::error('Verify OTP Exception: ' . $e->getMessage(), [
                'phone' => $request->phone,
            ]);
            return $this->serverErrorResponse('An Error Occurred During OTP Verification.');
        }
    }
    public function RefreshToken(Request $request)
    {
        try {
            $token = $request->bearerToken();


            if (!$token) {
                return $this->unauthorizedResponse('No token provided');
            }


            $payload = JWTAuth::setToken($token)->getPayload();
            // dd($payload);
            if (!$payload->get('refresh')) {
                return $this->unauthorizedResponse('Invalid refresh token');
            }

            $guard = $payload->get('guard');
            $userId = $payload->get('sub');

            if ($guard === 'user') {
                $user = User::find($userId);
            }
             if ($guard === 'member') {
                $user = Member::find($userId);
            }

            if (!$user) {
                return $this->notFoundResponse('User not found');
            }

            $newAccessTokenExpiry = now()->addMinutes(config('jwt.ttl'))->timestamp;
            $newAccessToken = JWTAuth::claims([
                'guard' => $guard,

                'refresh' => false,
                'exp' => $newAccessTokenExpiry
            ])->fromUser($user);


            $newRefreshTokenExpiry = now()->addMinutes(config('jwt.refresh_ttl'))->timestamp;
            $newRefreshToken = JWTAuth::claims([
                'guard' => $guard,
                'refresh' => true,
                'exp' => $newRefreshTokenExpiry
            ])->fromUser($user);


            return $this->okResponse([
                'access_token' => $newAccessToken,
                'expires_in' => $newAccessTokenExpiry,
                'refresh_token' => $newRefreshToken,
                'refresh_token_expires_in' => $newRefreshTokenExpiry
            ]);
        } catch (Exception $e) {
            Log::error('Token refresh error: ' . $e->getMessage());
            return $this->serverErrorResponse('Token refresh error');
        }
    }
    public function Login(Request $request)
    {
        $validationResult = AuthValidation::Login($request);
        if ($validationResult !== true) {
            return $this->validationErrorResponse($validationResult);
        }

        $authUser = User::where('email', $request['email'])->first();


        if (!$authUser || !Hash::check($request['password'], $authUser->password)) {
            return $this->unauthorizedResponse('Invalid Credentials');
        }

        $otp = str_pad(random_int(0, 999999), 6, '0', STR_PAD_LEFT);
        $otpExpiresAt = now()->addMinutes(10);

        // Store OTP
        $authUser->update([
            'otp' => $otp,
            'otp_expires_at' => $otpExpiresAt,
            'is_verified' => false,
        ]);

        try {
            // Prepare OTP Email
            $emailContent = "Hello {$authUser->full_name},\n\n"
                . "Login Verification\n\n"
                . "Your One-Time Password (OTP) for login is: $otp\n\n"
                . "This OTP is valid for 10 minutes. Do not share it.\n\n"
                . "If you didn't request this, please ignore this email.\n\n"
                . "Thanks,\n"
                . "The Team";

            Mail::raw($emailContent, function ($message) use ($authUser) {
                $message->to($authUser->email)
                    ->subject('Login Verification - Your OTP');
            });

            return $this->okResponse(
                $authUser->email,
                'OTP Sent Successfully, Please Check Your Email'
            );
        } catch (Exception $e) {
            Log::error('Failed To Send OTP. Please Try Again: ' . $e->getMessage());
            return $this->serverErrorResponse(
                'Failed To Send OTP. Please Try Again'
            );
        }
    }

    public function LoginOTP(Request $request)
    {
        try {
            $validationResult = AuthValidation::LoginVerify($request);
            if ($validationResult !== true) {
                return $this->validationErrorResponse($validationResult);
            }


            $authUser = User::where('email', $request->email)->first();


            if (!$authUser) {
                return $this->notFoundResponse('Account Not Found');
            }

            if (now()->gt($authUser->otp_expires_at)) {
                return $this->unauthorizedResponse('OTP Has Expired, Please Request A New One');
            }

            if ($authUser->otp !== $request->otp) {
                return $this->unauthorizedResponse('Invalid OTP, Please Try Again.');
            }

            // Clear OTP
            $authUser->update([
                'is_verified' => true,
                'otp' => null,
                'otp_expires_at' => null,
            ]);

            // Token Expiry Times
            $accessTokenExpiry = now()->addMinutes(config('jwt.ttl'))->timestamp;
            $refreshTokenExpiry = now()->addMinutes(config('jwt.refresh_ttl'))->timestamp;
            // Access Token (no 'guard' claim)
            $accessToken = JWTAuth::claims([

                'refresh' => false,
                'exp' => $accessTokenExpiry
            ])->fromUser($authUser);
            $refreshToken = JWTAuth::customClaims([

                'guard' => 'user',
                'refresh' => true,
                'exp' => $refreshTokenExpiry,
            ])->fromUser($authUser);
            // Flat response
            return $this->okResponse([
                'access_token' => $accessToken,
                'expires_in' => $accessTokenExpiry,
                'refresh_token' => $refreshToken,
                'refresh_token_expires' => $refreshTokenExpiry,

            ], 'Login Successful, Welcome To Your Dashboard.');
        } catch (Exception $e) {
            Log::error('Failed To Verify OTP, Please Try Again Later: ' . $e->getMessage());
            return $this->serverErrorResponse(
                'Failed To Verify OTP, Please Try Again Later'
            );
        }
    }
    public function register(Request $request)
    {
        $authCheck = $this->authorizeRoles(['super_admin', 'support']);
        if ($authCheck !== true)
            return $authCheck;
        $validationResult = AuthValidation::UserRegister($request);
        if ($validationResult !== true) {
            return $this->validationErrorResponse($validationResult);
        }

        try {
            $user = User::where('email', $request->email)->first();
            if ($user) {
                return $this->conflictResponse('Email Already Registered');
            }
            $user = User::create([
                'name' => $request->name,
                'email' => $request->email,
                'phone' => $request->phone,
                'org_id' => $request->org_id,
                'password' => Hash::make($request->password),
                'role' => $request->role,
            ]);
            Mail::to($user->email)->queue(new UserRegisteredMail($user));
            return $this->createdResponse([
                'user' => $user,
            ], 'User Registered Successfully');
        } catch (Exception $e) {
            Log::error('User Registration Error: ' . $e->getMessage());
            return $this->serverErrorResponse('User Registration Failed');
        }
    }
 public function UserProfile(Request $request)
{
    try {
        // Detect the guard automatically
        if (Auth::guard('member')->check()) {
            $member = Auth::guard('member')->user(); // logged-in member
            $member->user_details = $member->user;   // relationship
            $member->user_details = $member->user()->first();

            return $this->okResponse([
                'member' => $member,
            ], 'Member Data Retrieved Successfully');
        }

        if (Auth::guard('api')->check()) { // your normal User JWT guard
            $user = Auth::guard('api')->user(); // logged-in user
            $user->member_details = $user->member ?? null; // relationship

            return $this->okResponse([
                'user' => $user,
            ], 'User Data Retrieved Successfully');
        }

        return $this->unauthorizedResponse('Not Authenticated');
    } catch (Exception $e) {
        Log::error('UserProfile Error: ' . $e->getMessage());
        return $this->serverErrorResponse('Failed to Retrieve Data');
    }
}

    public function listSuperAdminAndSupport(Request $request)
    {
        try {
            $authCheck = $this->authorizeRoles(['super_admin']);
            if ($authCheck !== true)
                return $authCheck;

            $perPage = $request->input('per_page', 10);

            $users = User::whereIn('role', ['support'])->paginate($perPage);;

            return response()->json([
            'status' => true,
            'message' => 'Support Users Fetched Successfully',
            'users' => $users->items(),
            'pagination' => [
                'current_page' => $users->currentPage(),
                'last_page' => $users->lastPage(),
                'per_page' => $users->perPage(),
                'total' => $users->total(),
            ]
        ]);
        } catch (Exception $e) {
            Log::error('Fetching Users Error: ' . $e->getMessage());
            return $this->serverErrorResponse('Failed to Fetch Users');
        }
    }
    public function listOrgAdmin(Request $request)
{
    try {
        $authCheck = $this->authorizeRoles(['super_admin', 'support']);
        if ($authCheck !== true)
            return $authCheck;

        $perPage = $request->input('per_page', 10);

        $users = User::with('organization:id,name')
            ->whereIn('role', ['org_admin'])
            ->paginate($perPage);

        return response()->json([
            'status' => true,
            'message' => 'Organization Admin and Employee Users Fetched Successfully',
            'users' => $users->items(),
            'pagination' => [
                'current_page' => $users->currentPage(),
                'last_page' => $users->lastPage(),
                'per_page' => $users->perPage(),
                'total' => $users->total(),
            ]
        ]);
    } catch (Exception $e) {
        Log::error('Fetching Users Error: ' . $e->getMessage());
        return $this->serverErrorResponse('Failed to Fetch Users');
    }
}


    public function logout(Request $request)
    {
        try {
            // Invalidate JWT token
            try {
                JWTAuth::invalidate(JWTAuth::getToken());
            } catch (\Exception $e) {
                Log::error('JWT Invalidate Error: ' . $e->getMessage());
            }

            return $this->okResponse([], 'Logged out successfully');
        } catch (\Exception $e) {
            Log::error('Logout Error: ' . $e->getMessage());
            return $this->serverErrorResponse('Logout Failed');
        }
    }
    public function deleteSuperAdminOrSupport($id)
    {
        try {
            $authCheck = $this->authorizeRoles(['super_admin']);
            if ($authCheck !== true)
                return $authCheck;
            $user = User::where('id', $id)
                ->whereIn('role', ['support'])
                ->first();

            if (!$user) {
                return $this->notFoundResponse('User not found or not allowed to delete');
            }

            $user->delete();

            return $this->okResponse(null, 'User deleted successfully');
        } catch (Exception $e) {
            Log::error('Delete User Error: ' . $e->getMessage());
            return $this->serverErrorResponse('Failed to delete user');
        }
    }
    public function updateSuperAdminOrSupport(Request $request, $id)
    {
        try {
            $authCheck = $this->authorizeRoles(['super_admin']);
            if ($authCheck !== true)
                return $authCheck;

            $user = User::where('id', $id)
                ->whereIn('role', ['support'])
                ->first();

            if (!$user) {
                return $this->notFoundResponse('User not found or not allowed to update');
            }

            // Validate request (optional: make a dedicated validator)
            $request->validate([
                'name' => 'sometimes|string|max:255',
                'email' => 'sometimes|email|unique:users,email,' . $user->id,
                'phone' => 'sometimes|string|max:15',

            ]);

            // Update only provided fields
            if ($request->has('name')) {
                $user->name = $request->name;
            }
            if ($request->has('email')) {
                $user->email = $request->email;
            }
            if ($request->has('phone')) {
                $user->phone = $request->phone;
            }


            $user->save();

            return $this->okResponse([
                'user' => $user
            ], 'User updated successfully');
        } catch (Exception $e) {
            Log::error('Update User Error: ' . $e->getMessage());
            return $this->serverErrorResponse('Failed to update user');
        }
    }
     public function updateEmployee(Request $request, $id)
    {
        try {
            // ✅ Role check
            $authCheck = $this->authorizeRoles(['super_admin', 'support']);
            if ($authCheck !== true) {
                return $authCheck;
            }

            // ✅ Find user
            $user = User::where('id', $id)
                ->whereIn('role', ['employee', 'org_admin'])
                ->first();

            if (!$user) {
                return response()->json([
                    'status' => false,
                    'message' => 'User not found or not allowed to update'
                ], 404);
            }

            // ✅ Validation
            $request->validate([
                'name'   => 'sometimes|string|max:255',
'email'  => [
        'sometimes',
        'email',
        Rule::unique('users', 'email')->ignore($user->id), // ✅ ignore current user
    ],                'phone'  => 'sometimes|string|max:15',
                'role'   => 'sometimes|in:org_admin,employee',
                'org_id' => 'sometimes|exists:organizations,id',
            ]);

            // ✅ Update only provided fields
            if ($request->filled('name')) {
                $user->name = $request->name;
            }
            if ($request->filled('email')) {
                $user->email = $request->email;
            }
            if ($request->filled('phone')) {
                $user->phone = $request->phone;
            }
            if ($request->filled('role')) {
                $user->role = $request->role;
            }
            if ($request->filled('org_id')) {
                $user->org_id = $request->org_id;
            }

            $user->save();


            return response()->json([
                'status' => true,
                'message' => 'User updated successfully.',
                'user' => $user
            ], 200);

        } catch (Exception $e) {
    Log::error('Update User Error: ' . $e->getMessage());
    return response()->json([
        'status' => false,
        'message' => $e->getMessage(),  // 👈 return real error for debugging
    ], 500);
}

    }

    public function deleteEmployee($id)
    {
        try {
            $authCheck = $this->authorizeRoles(['super_admin', 'support']);
            if ($authCheck !== true)
                return $authCheck;
            $user = User::where('id', $id)
                ->whereIn('role', ['employee', 'org_admin'])
                ->first();

            if (!$user) {
                return $this->notFoundResponse('User not found or not allowed to delete');
            }

            $user->delete();

            return $this->okResponse(null, 'User deleted successfully');
        } catch (Exception $e) {
            Log::error('Delete User Error: ' . $e->getMessage());
            return $this->serverErrorResponse('Failed to delete user');
        }
    }
    public function getEmployeeById($id)
    {
        try {
            $authCheck = $this->authorizeRoles(['super_admin', 'support']);
            if ($authCheck !== true)
                return $authCheck;

            $user = User::where('id', $id)
                ->whereIn('role', ['employee', 'org_admin'])
                ->first();

            if (!$user) {
                return $this->notFoundResponse('User not found or not allowed to view');
            }

            return $this->okResponse([
                'user' => $user
            ], 'User fetched successfully');
        } catch (Exception $e) {
            Log::error('Get User Error: ' . $e->getMessage());
            return $this->serverErrorResponse('Failed to fetch user');
        }
    }
    public function getSuperAdminOrSupportById($id)
    {
        try {
            // ✅ Only super_admin can access this API
            $authCheck = $this->authorizeRoles(['super_admin']);
            if ($authCheck !== true)
                return $authCheck;

            // ✅ Find user with role = support
            $user = User::where('id', $id)
                ->where('role', 'support')
                ->first();

            if (!$user) {
                return $this->notFoundResponse('User not found or not allowed to view');
            }

            return $this->okResponse([
                'user' => $user
            ], 'User fetched successfully');
        } catch (Exception $e) {
            Log::error('Get Support User Error: ' . $e->getMessage());
            return $this->serverErrorResponse('Failed to fetch user');
        }
    }

   public function loginbymember(Request $request)
    {
        $validated = $request->validate([
            'member_number' => 'required|string|exists:members,member_number',
            'dob' => 'required|string',
        ]);

        $member = Member::where('member_number', $validated['member_number'])
            ->where('dob', $validated['dob'])
            ->first();


        if (!$member) {
            return response()->json([
                'status' => false,
                'message' => 'Invalid Member Number or Employee Code',
            ], 401);
        }

        try {
            // Token expiry setup
            $accessTokenExpiry = now()->addMinutes(config('jwt.ttl'))->timestamp;
            $refreshTokenExpiry = now()->addMinutes(config('jwt.refresh_ttl'))->timestamp;

            // Generate JWT Tokens
            $accessToken = JWTAuth::claims([
                'guard' => 'member',
                'refresh' => false,
                'exp' => $accessTokenExpiry,
            ])->fromUser($member);

            $refreshToken = JWTAuth::customClaims([
                'guard' => 'member',
                'refresh' => true,
                'exp' => $refreshTokenExpiry,
            ])->fromUser($member);

            return response()->json([
                'status' => true,
                'message' => 'Login successful',
                'member' => $member,
                'user' => $member->user,
                'access_token' => $accessToken,
                'expires_in' => $accessTokenExpiry,
                'refresh_token' => $refreshToken,
                'refresh_token_expires' => $refreshTokenExpiry,
            ]);
        } catch (\Exception $e) {
            Log::error('Member login failed: ' . $e->getMessage());
            return response()->json([
                'status' => false,
                'message' => 'Login failed, please try again later.',
            ], 500);
        }
    }

}
