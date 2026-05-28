<?php

namespace App\Http\Controllers\User;

use App\Http\Controllers\Controller;
use App\Models\Invoice;
use Illuminate\Support\Facades\Auth;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class InvoiceController extends Controller
{
    // Role-based authorization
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

    // Upload invoice
    public function uploadInvoice(Request $request)
    {
        $authCheck = $this->authorizeRoles(['super_admin', 'support', 'employee']);
        if ($authCheck !== true)
            return $authCheck;

        $request->validate([
            'org_id' => 'required|integer',
            'invoice_number' => 'required|string|max:50',
            'invoice_date' => 'required|date',
            'amount' => 'required|numeric',
            'status' => 'required|in:Pending,Paid,Overdue',
            'pdf_file' => 'required|file|mimes:pdf|max:10240', // 10 MB max
        ]);

        $file = $request->file('pdf_file');
        $fileName = $file->getClientOriginalName();

        // If the file already exists, delete it first
        if (Storage::exists('invoices/' . $fileName)) {
            Storage::delete('invoices/' . $fileName);
        }

        $filePath = $file->storeAs('invoices', $fileName);

        $invoice = Invoice::create([
            'org_id' => $request->org_id,
            'invoice_number' => $request->invoice_number,
            'invoice_date' => $request->invoice_date,
            'amount' => $request->amount,
            'status' => $request->status,
            'pdf_file' => $filePath,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Invoice uploaded successfully',
            'invoice' => $invoice
        ]);
    }

    public function download(Request $request)
    {
        $authCheck = $this->authorizeRoles(['super_admin', 'support', 'employee']);
        if ($authCheck !== true)
            return $authCheck;

        $request->validate([
            'invoice_number' => 'required|string',
        ]);

        $invoice = Invoice::where('invoice_number', $request->invoice_number)->first();

        if (!$invoice) {
            return response()->json([
                'success' => false,
                'message' => 'Invoice not found',
            ], 404);
        }

        // Check if file exists
        if (!Storage::exists($invoice->pdf_file)) {
            return response()->json([
                'success' => false,
                'message' => 'File not found',
            ], 404);
        }

        // Return file as download
        return Storage::download($invoice->pdf_file, $invoice->invoice_number . '.pdf');
    }

    public function updateStatus(Request $request)
    {
        $authCheck = $this->authorizeRoles(['super_admin', 'support', 'employee']);
        if ($authCheck !== true)
            return $authCheck;

        $request->validate([
            'invoice_number' => 'required|string',
            'status' => 'required|in:Pending,Paid,Overdue',
        ]);

       $invoice = Invoice::where('invoice_number', $request->invoice_number)->first();
 if (!$invoice) {
            return response()->json([
                'success' => false,
                'message' => 'Invoice not found',
            ], 404);
        }

if ($invoice) {
    $invoice->status = $request->status;
    $invoice->save(); }




        return response()->json([
            'success' => true,
            'message' => 'Invoice status updated successfully',
            'data' => $invoice,
        ]);
    }
    public function listInvoices(Request $request)
{
    $this->authorizeRoles(['super_admin', 'support']);

    // Get per_page and page from request
    $perPage = $request->input('per_page', 10);
    $perPage = is_numeric($perPage) ? max(1, min((int)$perPage, 100)) : 10;

    $invoices = Invoice::with('organization')->paginate($perPage);

    return response()->json([
        'status'   => true,
        'message'  => 'Invoices retrieved successfully',
        'data'     => $invoices, // contains pagination info
    ], 200);
}
public function deleteInvoice($invoice_number)
{
    try{
        $authCheck=$this->authorizeRoles(['super_admin', 'support']);
        if ($authCheck !== true){
            return $authCheck;
        }
        if(!$invoice_number){
            return response()->json([
                'success' => false,
                'message' => 'Invoice number is required',
            ], 400);
        }
        $invoice = Invoice::where('invoice_number', $invoice_number)->first();
        if (!$invoice) {
            return response()->json([
                'success' => false,
                'message' => 'Invoice not found',
            ], 404);
        }
        $invoice->delete();

        // Delete the associated PDF file
        if (Storage::exists($invoice->pdf_file)) {
            Storage::delete($invoice->pdf_file);
        }

        // Delete the invoice record
        $invoice->delete();

        return response()->json([
            'success' => true,
            'message' => 'Invoice deleted successfully',
        ]);
    }
    catch(\Exception $e){
        return response()->json([
            'success' => false,
            'message' => 'An error occurred: ' . $e->getMessage(),
        ], 500);


    }
}
public function updateInvoice(Request $request, $invoice_number)
{
    $authCheck = $this->authorizeRoles(['super_admin', 'support']);
    if ($authCheck !== true) {
        return $authCheck;
    }

    $invoice = Invoice::where('invoice_number', $invoice_number)->first();
    if (!$invoice) {
        return response()->json([
            'success' => false,
            'message' => 'Invoice not found',
        ], 404);
    }
    $request->validate([
        'invoice_number' => 'sometimes|required|string|max:50',
        'invoice_date' => 'sometimes|required|date',
        'amount' => 'sometimes|required|numeric',
        'status' => 'sometimes|required|in:Pending,Paid,Overdue',
        'pdf_file' => 'sometimes|file|mimes:pdf|max:10240', // 10 MB max
    ]);
    
    // Update fields if provided
    if ($request->has('invoice_number')) {
        $invoice->invoice_number = $request->invoice_number;
    }
    if ($request->has('invoice_date')) {
        $invoice->invoice_date = $request->invoice_date;
    }
    if ($request->has('amount')) {
        $invoice->amount = $request->amount;
    }
    if ($request->has('status')) {
        $invoice->status = $request->status;
    }
    if ($request->hasFile('pdf_file')) {
        // Delete old file
        if (Storage::exists($invoice->pdf_file)) {
            Storage::delete($invoice->pdf_file);
        }
        // Store new file
        $file = $request->file('pdf_file');
        $fileName = $file->getClientOriginalName();
        $filePath = $file->storeAs('invoices', $fileName);
        $invoice->pdf_file = $filePath;
    }

    $invoice->save();

    return response()->json([
        'success' => true,
        'message' => 'Invoice updated successfully',
        'invoice' => $invoice
    ]);   
}
public function getSingleInvoices($invoice_number)
{
    try{
        $authCheck = $this->authorizeRoles(['super_admin', 'support', 'employee']);
        if ($authCheck !== true) {
            return $authCheck;
        }
        if(!$invoice_number){
            return response()->json([
                'success' => false,
                'message' => 'Invoice number is required',
            ], 400);
        }

        $invoice = Invoice::where('invoice_number', $invoice_number)->with('organization')->first();

        if (!$invoice) {
            return response()->json([
                'success' => false,
                'message' => 'Invoice not found',
            ], 404);
        }

        return response()->json([
            'success' => true,
            'message' => 'Invoice retrieved successfully',
            'invoice' => $invoice
        ]);
    }
    catch(\Exception $e){
        return response()->json([
            'success' => false,
            'message' => 'An error occurred: ' . $e->getMessage(),
        ], 500);
    }
}
}
