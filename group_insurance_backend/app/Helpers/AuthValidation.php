<?php

namespace App\Helpers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;



class AuthValidation
{
    public static function validatePhone(Request $request)
    {
        // Normalize phone by removing +91 if present
        $phone = preg_replace('/^\+91/', '', $request->phone);

        $request->merge(['phone' => $phone]);

        $rules = [
            'phone' => 'required|digits:10',
        ];

        $messages = [
            'phone.required' => 'Phone number is required.',
            'phone.digits'   => 'Phone number must be exactly 10 digits (after +91).',
        ];

        $validator = Validator::make($request->all(), $rules, $messages);

        if ($validator->fails()) {
            return $validator->errors()->first();
        }

        return true;
    }
    public static function validateOTP(Request $request)
    {
        // Normalize phone: remove "+91" if present
        $normalizedPhone = preg_replace('/^\+91/', '', $request->phone);

        // Merge normalized phone back into request
        $request->merge(['phone' => $normalizedPhone]);

        $rules = [
            'phone'     => 'required|digits:10',
            'otp'       => 'required|numeric|digits:6',
        ];

        $messages = [
            'phone.required' => 'Phone number is required.',
            'phone.digits'   => 'Phone number must be exactly 10 digits (after +91).',
            'otp.required'   => 'OTP is required.',
            'otp.numeric'    => 'OTP must be numeric.',
            'otp.digits'     => 'OTP must be exactly 6 digits.',

        ];

        $validator = Validator::make($request->all(), $rules, $messages);

        if ($validator->fails()) {
            return $validator->errors()->first();
        }

        return true;
    }
    public static function Login(Request $request)
    {
        $rules = [
            'email' => 'required|email',
            'password' => 'required|string|min:6',
        ];

        $messages = [
            'email.required' => 'Email is required.',
            'email.email'    => 'Email must be a valid email address.',
            'password.required' => 'Password is required.',
            'password.string'   => 'Password must be a string.',
            'password.min'      => 'Password must be at least 6 characters long.',
        ];

        $validator = Validator::make($request->all(), $rules, $messages);

        if ($validator->fails()) {
            return $validator->errors()->first();
        }

        return true;
    }
    public static function UserRegister(Request $request)
    {
        $rules = [
        'name'     => 'required|string|max:150',
        'email'    => 'required|email|max:150|unique:users,email',
        'phone'    => 'required|string|max:20|unique:users,phone',
        'role'     => 'required|in:super_admin,org_admin,employee,support',
        'org_id'   => 'required_if:role,employee,org_admin|exists:organizations,id',
        'password' => 'nullable|string|min:6',
    ];

        $messages = [
           'name.required' => 'Name is required.',
            'name.string' => 'Name must be a string.',
            'name.max' => 'Name cannot exceed 150 characters.',
            'email.required' => 'Email is required.',
            'email.email' => 'Email must be a valid email address.',
            'email.max' => 'Email cannot exceed 150 characters.',
            'email.unique' => 'Email is already registered.',
            'phone.required' => 'Phone is required.',
            'phone.max' => 'Phone cannot exceed 20 characters.',
            'phone.unique' => 'Phone is already registered.',
            'role.required' => 'Role is required.',
            'role.in' => 'Role must be one of super_admin, org_admin, employee, or support.',
            'org_id.exists' => 'Organization not found.',
            'password.min' => 'Password must be at least 6 characters.',
        ];

        $validator = Validator::make($request->all(), $rules, $messages);

        if ($validator->fails()) {
            return $validator->errors()->first();
        }

        return true;
    }

    public static function LoginVerify(Request $request)
    {
        $rules = [
            'email' => 'required|email',
            'otp' => 'required|string|min:6',
        ];

        $messages = [
            'email.required' => 'Email is required.',
            'email.email'    => 'Email must be a valid email address.',
            'otp.required' => 'OTP is required.',
            'otp.string'   => 'OTP must be a string.',
            'otp.min'      => 'OTP must be at least 6 characters long.',
        ];

        $validator = Validator::make($request->all(), $rules, $messages);

        if ($validator->fails()) {
            return $validator->errors()->first();
        }
        return true;
    }


    public static function ChangePassword(Request $request)
    {
        $rules = [
            'current_password' => ['required', 'string'],
            'new_password' => [
                'required',
                'string',
                'min:6',
                'max:24',
                'different:current_password',
                function ($attribute, $value, $fail) {
                    $complexity = 0;
                    if (preg_match('/[A-Z]/', $value)) $complexity++;
                    if (preg_match('/[a-z]/', $value)) $complexity++;
                    if (preg_match('/[0-9]/', $value)) $complexity++;
                    if (preg_match('/[^A-Za-z0-9]/', $value)) $complexity++;
                    if ($complexity < 3) {
                        $fail('Use 6-24 characters with 3 character types (A-Z, a-z, 0-9, or symbols).');
                    }
                }
            ],
            'new_password_confirmation' => ['required', 'string', 'same:new_password'],
        ];
        $message = [
            'current_password.required' => 'Current password is required.',
            'current_password.string' => 'Current password must be text.',
            'new_password.required' => 'New password is required.',
            'new_password.string' => 'New password must be text.',
            'new_password.min' => 'New password must be at least 6 characters.',
            'new_password.max' => 'New password cannot exceed 24 characters.',
            'new_password.different' => 'New password must be different from current password.',
            'new_password_confirmation.required' => 'Password confirmation is required.',
            'new_password_confirmation.string' => 'Password confirmation must be text.',
            'new_password_confirmation.same' => 'Password confirmation must match new password.',
        ];
        $validator = Validator::make($request->all(), $rules, $message);

        if ($validator->fails()) {
            return $validator->errors()->first();
        }

        return true;
    }

}
