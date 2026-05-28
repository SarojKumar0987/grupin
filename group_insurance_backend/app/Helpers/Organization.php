<?php

namespace App\Helpers;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class Organization
{
    public static function validateOrganization(Request $request)
    {

        $rules = [
            'name' => 'required|string|max:255',
            'logo_url' => 'nullable|image|mimes:jpg,jpeg,png|max:2048',
            'qr_code_url' => 'nullable|url|max:500',
            'status' => 'in:active,inactive',
            'address_line1' => 'required|string|max:255',
            'address_line2' => 'nullable|string|max:255',
            'city' => 'required|string|max:100',
            'org_code'=> 'required|string|max:50|unique:organizations,org_code',
            'state' => 'required|string|max:100',
            'pincode' => 'required|string|max:20',
            'country' => 'required|string|max:100',
            'contact_person_name' => 'required|string|max:150',
            'contact_person_email' => 'required|email|max:150',
            'contact_person_phone' => 'required|string|max:20',
            'relationship_manager_id' => 'required|exists:users,id',
        ];

        $messages = [
            'name.required' => 'Organization name is required.',
             'logo_url.image' => 'Logo must be an image file.',   // ✅ fix: should be `image` not `required`
             'logo_url.mimes' => 'Logo must be a jpg or png image.',
            'qr_code_url.url' => 'QR Code URL must be a valid URL.',
            'status.in' => 'Status must be either active or inactive.',
            'address_line1.required' => 'Address Line 1 is required.',
            'city.required' => 'City is required.',
            'state.required' => 'State is required.',
            'pincode.required' => 'Pincode is required.',
            'country.required' => 'Country is required.',
            'contact_person_name.required' => 'Contact person name is required.',
            'contact_person_email.required' => 'Contact person email is required.',
            'contact_person_email.email' => 'Contact person email must be a valid email address.',
            'contact_person_phone.required' => 'Contact person phone is required.',
            'relationship_manager_id.required' => 'Relationship Manager is required.',
            'relationship_manager_id.exists' => 'Relationship Manager does not exist.',
        ];

        $validator = Validator::make($request->all(), $rules, $messages);

        if ($validator->fails()) {
            return $validator->errors()->first();
        }

       return $validator->validated();

    }

   public static function UpdatevalidateOrganization(Request $request)
    {

        $rules = [
            'name' => 'sometimes|required|string|max:255',
            'logo_url' => 'sometimes|nullable|image|mimes:jpg,jpeg,png|max:2048',
            'qr_code_url' => 'sometimes|nullable|url|max:500',
            'status' => 'sometimes|in:active,inactive',
            'address_line1' => 'sometimes|required|string|max:255',
            'address_line2' => 'sometimes|nullable|string|max:255',
            'city' => 'sometimes|required|string|max:100',
            'org_code'=> 'sometimes|required|string|max:50' . $request->route('id'),
            'state' => 'sometimes|required|string|max:100',
            'pincode' => 'sometimes|required|string|max:20',
            'country' => 'sometimes|required|string|max:100',
            'contact_person_name' => 'sometimes|required|string|max:150',
            'contact_person_email' => 'sometimes|required|email|max:150',
            'contact_person_phone' => 'sometimes|required|string|max:20',
            'relationship_manager_id' => 'required|exists:users,id',
        ];

        $messages = [
            'name.required' => 'Organization name is required.',
             'logo_url.image' => 'Logo must be an image file.',   // ✅ fix: should be `image` not `required`
             'logo_url.mimes' => 'Logo must be a jpg or png image.',
            'qr_code_url.url' => 'QR Code URL must be a valid URL.',
            'status.in' => 'Status must be either active or inactive.',
            'address_line1.required' => 'Address Line 1 is required.',
            'city.required' => 'City is required.',
            'state.required' => 'State is required.',
            'pincode.required' => 'Pincode is required.',
            'country.required' => 'Country is required.',
            'contact_person_name.required' => 'Contact person name is required.',
            'contact_person_email.required' => 'Contact person email is required.',
            'contact_person_email.email' => 'Contact person email must be a valid email address.',
            'contact_person_phone.required' => 'Contact person phone is required.',
            'relationship_manager_id.required' => 'Relationship Manager is required.',
            'relationship_manager_id.exists' => 'Relationship Manager does not exist.',
        ];

        $validator = Validator::make($request->all(), $rules, $messages);

        if ($validator->fails()) {
            return $validator->errors()->first();
        }
         return $validator->validated();
    }
}
