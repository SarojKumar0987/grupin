<?php
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Auth\AuthController;
use App\Http\Controllers\User\OrganizationController;
use App\Http\Controllers\User\PolicyController;
use App\Http\Controllers\User\MemberController;
use App\Http\Controllers\User\DependentController;
use App\Http\Controllers\User\ECardController;
use App\Http\Controllers\User\InvoiceController;
use App\Http\Controllers\User\TicketController;
use App\Http\Controllers\EnquiryController;
use App\Http\Controllers\NewsletterController;
use App\Http\Controllers\NotificationController;
Route::post('/send-otp', [AuthController::class, 'SendOTP']);
Route::post('/{org_name}/send-otp', [AuthController::class, 'SendOTPForEmployee']);
Route::post('/verify-otp', [AuthController::class, 'VerifyOTP']);
Route::post('/login', [AuthController::class, 'Login']);
Route::post('/refresh-token', [AuthController::class, 'RefreshToken']);
Route::post('/login-otp', [AuthController::class, 'LoginOTP']);
Route::post('/store-enquiry', [EnquiryController::class, 'store']);
Route::post('/loginbymember', [AuthController::class, 'loginbymember']);
Route::post('/subscribe-newsletter', [NewsletterController::class, 'subscribe']);

Route::prefix('user')->middleware(['multi_auth:user,member'])->group(function () {
    // Protected user routes go here
    Route::post('/logout', [AuthController::class, 'Logout']);
    Route::get('/User-Profile', [AuthController::class, 'UserProfile']);
    Route::post('/register', [AuthController::class, 'register']);
    Route::put('/update/{id}', [AuthController::class, 'updateSuperAdminOrSupport']);
    Route::put('/update-employee/{id}', [AuthController::class, 'updateEmployee']);
    Route::get('/admin-list/{id}', [AuthController::class, 'getSuperAdminOrSupportById']);
    Route::get('/employee-list/{id}', [AuthController::class, 'getEmployeeById']);
    Route::get('/admin-list', [AuthController::class, 'listSuperAdminAndSupport']);
    Route::delete('/delete-admin/{id}', [AuthController::class, 'deleteSuperAdminOrSupport']);
    Route::delete('/delete-employee/{id}', [AuthController::class, 'deleteEmployee']);
    Route::get('/notifications/list', [NotificationController::class, 'listNotifications']);
    Route::get('/notifications/user', [NotificationController::class, 'listNotificationsforuser']);

    Route::get('/org-list', [AuthController::class, 'listOrgAdmin']);
    Route::post('/register-organization', [OrganizationController::class, 'registerOrgination']);
    Route::post('/update-organization/{id}', [OrganizationController::class, 'updateOrganization']);
    Route::delete('/delete-organization/{id}', [OrganizationController::class, 'deleteOrganization']);
    Route::get('/organization-list', [OrganizationController::class, 'organizationList']);
    Route::get('/organization-details/{id}', [OrganizationController::class, 'organizationDetails']);
    Route::delete('/organizations/{id}', [OrganizationController::class, 'organizationDelete']);


    Route::post('/policies', [PolicyController::class, 'store']);
    Route::get('/policies', [PolicyController::class, 'index']);
    Route::get('/policies/{id}', [PolicyController::class, 'show']);
    Route::post('/policies/{id}', [PolicyController::class, 'update']);
    Route::delete('/policies/{id}', [PolicyController::class, 'destroy']);
    Route::get('/policy-details/{id}', [PolicyController::class, 'PolicyDetails']);
    Route::get('/members', [MemberController::class, 'index']);
    Route::post('/members', [MemberController::class, 'store']);
    Route::get('/members/{id}', [MemberController::class, 'show']);
    Route::put('/members/{id}', [MemberController::class, 'update']);
    Route::get('/member-user/{id}', [MemberController::class, 'UserDetals']);
    Route::delete('/members/{id}', [MemberController::class, 'destroy']);
    Route::get('/members-details/{id}', [MemberController::class, 'organizationDetails']);
    Route::post('/members/upload', [MemberController::class, 'uploadMembers']);
Route::post('/members/bulk-pdf', [MemberController::class, 'uploadMultiplePDFs']);
    Route::get('/dependents', [DependentController::class, 'index']);        // List dependents
    Route::get('/dependents/{id}', [DependentController::class, 'show']);    // Show dependent
    Route::delete('/dependents/{id}', [DependentController::class, 'destroy']);

    Route::post('/ecard/download', [ECardController::class, 'downloadECard']);

    Route::post('/invoice/upload', [InvoiceController::class, 'uploadInvoice']);
    Route::post('/invoice/download', [InvoiceController::class, 'download']);
    Route::post('/invoice/update-status', [InvoiceController::class, 'updateStatus']);

    Route::delete('/invoice/{invoice_number}', [InvoiceController::class, 'deleteInvoice']);    
    Route::post('/invoice/{invoice_number}', [InvoiceController::class, 'updateInvoice']);
    Route::get('/invoices', [InvoiceController::class, 'listInvoices']);
    Route::get('/invoice/{invoice_number}',[InvoiceController::class, 'getSingleInvoices']);
    Route::post('/tickets', [TicketController::class, 'store']);
    Route::get('/tickets', [TicketController::class, 'index']);
    Route::get('/tickets/{ticket}', [TicketController::class, 'show']);
    Route::post('/tickets/{ticket}/reply', [TicketController::class, 'reply']);
    Route::patch('/tickets/{ticket}/status', [TicketController::class, 'updateStatus']);


    Route::get('all-enquiries', [EnquiryController::class, 'List']);
    Route::delete('delete-enquiry/{id}', [EnquiryController::class, 'destroy']);
    Route::post('update-enquiry-status/{id}', [EnquiryController::class, 'updateStatus']);
    Route::get('newsletter-list', [NewsletterController::class, 'list']);
    Route::get('newsletter-unsubscribe', [NewsletterController::class, 'unsubscribe']);
});
