<?php

namespace App\Imports;

use App\Models\User;
use App\Models\Member;
use App\Models\Dependent;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\Log;
use Maatwebsite\Excel\Concerns\ToCollection;
use Maatwebsite\Excel\Concerns\WithHeadingRow;
use Maatwebsite\Excel\Concerns\WithChunkReading;
use Maatwebsite\Excel\Concerns\WithBatchInserts;
use PhpOffice\PhpSpreadsheet\Shared\Date as ExcelDate;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;

class MembersImport implements ToCollection, WithHeadingRow, WithChunkReading, WithBatchInserts
{
    protected $orgId;
    protected $policyId;
    protected $defaultPassword = '$2y$10$abcdefghijklmnopqrstuv1234567890abcdefghiJKLmnopQRS';

    public function __construct($orgId, $policyId)
    {
        $this->orgId = $orgId;
        $this->policyId = $policyId;
    }

    public function collection(Collection $rows)
    {
        DB::disableQueryLog();

        // 🔥 PASS 1: पहले सभी SELF members बनाओ
        Log::info('Starting PASS 1: Creating SELF members');

        foreach ($rows as $index => $row) {
            $relation = strtolower(trim($row['relation'] ?? 'self'));

            if ($relation !== 'self') {
                continue;
            }

            $this->createMember($row, $index);
        }

        // 🔥 PASS 2: अब dependents बनाओ
        Log::info('Starting PASS 2: Creating Dependents');

        foreach ($rows as $index => $row) {
            $relation = strtolower(trim($row['relation'] ?? 'self'));

            if ($relation === 'self') {
                continue;
            }

            $this->createDependent($row, $index);
        }
    }

    protected function createMember($row, $index)
    {
        // Excel columns (with exact spacing as shown)
        $employeeId    = trim($row['employee_id'] ?? '');
        $employeeName  = trim($row['employee_name'] ?? '');
        $dobRaw        = $row['date_of_birth'] ?? null;
        $memberNumber  = trim($row['member_id'] ?? uniqid('mem_'));
        $ecard         = trim($row['ecard_file_name'] ?? '');
        $phone         = trim($row['member_phone_no_optional'] ?? '');

        if (empty($employeeName) || empty($employeeId)) {
            Log::warning("Row {$index}: Skipped - Missing employee name or ID");
            return;
        }

        $dob = $this->parseDob($dobRaw);

        try {
            // Create user
            $email = $employeeId . '@temp.com'; // Using employee_id as unique identifier

            $user = User::updateOrCreate(
                ['email' => $email],
                [
                    'name'     => $employeeName,
                    'role'     => 'employee',
                    'org_id'   => $this->orgId,
                    'phone'    => $phone ?: null,
                    'password' => $this->defaultPassword,
                ]
            );

            // Create member
            Member::updateOrCreate(
                ['member_number' => $memberNumber],
                [
                    'org_id'           => $this->orgId,
                    'user_id'          => $user->id,
                    'policy_id'        => $this->policyId,
                    'employee_code'    => $employeeId,
                    'dob'              => $dob,
                    'ecard_url'        => $ecard ?: null,
                    'coverage_details' => null,
                    'status'           => 'active',
                ]
            );

            Log::info("Row {$index}: Member created", [
                'employee_id' => $employeeId,
                'name' => $employeeName
            ]);

        } catch (\Exception $e) {
            Log::error("Row {$index}: Member Import Error - " . $e->getMessage(), [
                'employee_id' => $employeeId,
                'error' => $e->getMessage()
            ]);
        }
    }

    protected function createDependent($row, $index)
    {
        // Excel columns
        $employeeName  = trim($row['employee_name'] ?? '');
        $dobRaw        = $row['date_of_birth'] ?? null;
        $memberNumber  = trim($row['member_id'] ?? uniqid('dep_'));
        $relation      = strtolower(trim($row['relation'] ?? ''));
        $parentEmpId   = trim($row['parent_emp_id'] ?? '');

        // Gender field nahi hai Excel mein, so default 'other'
        $gender = 'other';

        if (empty($employeeName)) {
            Log::warning("Row {$index}: Dependent skipped - Missing name");
            return;
        }

        if (empty($parentEmpId)) {
            Log::warning("Row {$index}: Dependent skipped - Missing parent_emp_id", [
                'dependent_name' => $employeeName,
                'relation' => $relation
            ]);
            return;
        }

        $dob = $this->parseDob($dobRaw);

        // Validate relation
        $validRelations = ['spouse', 'child', 'son', 'daughter', 'father', 'mother', 'other'];
        $relation = in_array($relation, $validRelations) ? $relation : 'other';

        try {
            // Find parent member by employee_code
            $parentMember = Member::where('employee_code', $parentEmpId)
                                  ->where('org_id', $this->orgId)
                                  ->first();

            if (!$parentMember) {
                Log::error("Row {$index}: Parent member NOT FOUND", [
                    'parent_emp_id' => $parentEmpId,
                    'dependent_name' => $employeeName,
                    'relation' => $relation
                ]);
                return;
            }

            // Create dependent
            Dependent::updateOrCreate(
                [
                    'member_id'     => $parentMember->id,
                    'member_number' => $memberNumber,
                ],
                [
                    'policy_id'        => $this->policyId, // ✅ Added policy_id
                    'name'             => $employeeName,
                    'relation'         => $relation,
                    'dob'              => $dob,
                    'gender'           => $gender,
                    'coverage_details' => null,
                    'status'           => 'active',
                ]
            );

            Log::info("Row {$index}: Dependent created", [
                'dependent_name' => $employeeName,
                'parent_emp_id' => $parentEmpId,
                'relation' => $relation
            ]);

        } catch (\Exception $e) {
            Log::error("Row {$index}: Dependent Import Error - " . $e->getMessage(), [
                'dependent_name' => $employeeName,
                'parent_emp_id' => $parentEmpId,
                'error' => $e->getMessage()
            ]);
        }
    }

    protected function parseDob($dobRaw)
    {
        if (empty($dobRaw)) return null;

        try {
            if (is_numeric($dobRaw)) {
                return Carbon::instance(ExcelDate::excelToDateTimeObject($dobRaw))->format('Y-m-d');
            } else {
                // Handle format like "27-Jan-83"
                return Carbon::parse($dobRaw)->format('Y-m-d');
            }
        } catch (\Exception $e) {
            Log::warning('Invalid DOB format', ['value' => $dobRaw]);
            return null;
        }
    }

    public function chunkSize(): int
    {
        return 500;
    }

    public function batchSize(): int
    {
        return 500;
    }
}
