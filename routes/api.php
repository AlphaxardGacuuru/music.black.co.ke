<?php

use App\Http\Controllers\Admin\AdminAiAgentsController;
use App\Http\Controllers\Admin\AdminDashboardController;
use App\Http\Controllers\Admin\AdminReferralController;
use App\Http\Controllers\Admin\AdminUserLoginController;
use App\Http\Controllers\FilePondController;
use App\Http\Controllers\IntegrationController;
use App\Http\Controllers\KopokopoRecipientController;
use App\Http\Controllers\KopokopoTransferController;
use App\Http\Controllers\MPESATransactionController;
use App\Http\Controllers\NotificationController;
use App\Http\Controllers\OnboardingController;
use App\Http\Controllers\PushActionController;
use App\Http\Controllers\PushSubscriptionController;
use App\Http\Controllers\ReferralController;
use App\Http\Controllers\SettingController;
use App\Http\Controllers\SocialFeaturesController;
use App\Http\Controllers\SupportTicketController;
use App\Http\Controllers\TermsAcceptanceController;
use App\Http\Controllers\UserController;
use App\Http\Middleware\VerifyKopokopoSignature;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| is assigned the "api" middleware group. Enjoy building your API!
|
 */

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});

Route::middleware('auth:sanctum')->group(function () {

    Route::get('auth', [UserController::class, 'auth']);

    // Profiles are public (see the users/{id} route below). The parameter is
    // named "id" to match UserController and UpdateUserRequest.
    Route::apiResource('users', UserController::class)
        ->except('show')
        ->parameters(['users' => 'id']);

    Route::apiResources([
        "notifications" => NotificationController::class,
        "integrations" => IntegrationController::class,
        "support-tickets" => SupportTicketController::class,
        "settings" => SettingController::class,
    ]);

    Route::get('referrals/mine', [ReferralController::class, 'mine'])->name('referrals.mine');

    Route::post('push-subscriptions', [PushSubscriptionController::class, 'store']);
    Route::delete('push-subscriptions', [PushSubscriptionController::class, 'destroy']);

    Route::post('onboarding/install', [OnboardingController::class, 'completeInstall']);
    Route::post('onboarding/permissions', [OnboardingController::class, 'completePermissions']);
    Route::post('onboarding/pwa-installed', [OnboardingController::class, 'recordPwaInstalled']);

    Route::post('terms/accept', [TermsAcceptanceController::class, 'store'])
        ->name('terms.accept');
});

Route::middleware(['auth:sanctum', 'admin'])
    ->prefix('admin')
    ->name('admin.')
    ->group(function () {
        Route::get('dashboard', [AdminDashboardController::class, 'index'])->name('dashboard');
        Route::get('users', [UserController::class, 'index'])->name('users.index');
        Route::get('user-logins', [AdminUserLoginController::class, 'index'])->name('user-logins.index');
        Route::patch('users/{id}/verify', [UserController::class, 'update'])->name('users.verify');
        Route::post('users/{user}/referrer', [AdminReferralController::class, 'attach'])->name('users.referrer');
        Route::get('referrals', [AdminReferralController::class, 'index'])->name('referrals.index');
        Route::get('referrals/recent', [AdminReferralController::class, 'recent'])->name('referrals.recent');
        Route::get('kopokopo-transfers', [KopokopoTransferController::class, 'index'])->name('kopokopo-transfers.index');
        Route::post('kopokopo-transfers/initiate', [KopokopoTransferController::class, 'initiateTransfer'])->name('kopokopo-transfers.initiate');
        Route::get('kopokopo-recipients', [KopokopoRecipientController::class, 'index'])->name('kopokopo-recipients.index');
        Route::post('kopokopo-recipients', [KopokopoRecipientController::class, 'store'])->name('kopokopo-recipients.store');
        Route::get('ai-agents', [AdminAiAgentsController::class, 'show'])->name('ai-agents.show');
        Route::put('ai-agents', [AdminAiAgentsController::class, 'update'])->name('ai-agents.update');
        Route::put('social-features', [SocialFeaturesController::class, 'update'])->name('social-features.update');
    });

// Whether stories and chats are switched on, so the app can hide them.
Route::get('social-features', [SocialFeaturesController::class, 'show'])->name('social-features.show');

// Public profiles, by "@username" or id, and musicians to discover.
Route::get('users/{id}', [UserController::class, 'show'])->name('users.show');
Route::get('artists', [UserController::class, 'artists']);

// Background buttons on web push notifications. The signature stands in
// for the user's token, since the service worker doesn't have it.
Route::prefix('push-actions/{user}')
    ->middleware(['signed:relative', 'throttle:30,1'])
    ->name('push-actions.')
    ->controller(PushActionController::class)
    ->group(function () {
        Route::post('users/{subject}/verify', 'verifyUser')
            ->name('users.verify');
    });

// Kopokopo's send_money callback — hit by Kopokopo itself, not the admin UI.
Route::post('kopokopo-transfers', [KopokopoTransferController::class, 'store'])->middleware(VerifyKopokopoSignature::class);

// Kopokopo's STK push (incoming payment) callback, hit by Kopokopo itself.
Route::post('mpesa-transactions', [MPESATransactionController::class, 'store'])->middleware(VerifyKopokopoSignature::class);

/*
 * Filepond Controller
 */
Route::prefix('filepond')->group(function () {
    Route::controller(FilePondController::class)->group(function () {
        // User
        Route::post('avatar/{id}', 'updateAvatar')->middleware('auth:sanctum');

        // Support Tickets
        Route::post('support-tickets/attachments', 'storeSupportTicketAttachment');
        Route::delete('support-tickets/attachments/{id}', 'destroySupportTicketAttachment');

    });
});

/*
 * Black Music: audio, video, karaoke, social and commerce endpoints. Each
 * area keeps its routes in its own file under routes/music.
 */
foreach (glob(__DIR__ . '/music/*.php') as $musicRoutes) {
    require $musicRoutes;
}
