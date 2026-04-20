<?php

use App\Http\Controllers\ComplaintController;
use App\Http\Controllers\DashboardController;
use App\Http\Middleware\IsAdmin;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::get('submit', [ComplaintController::class, 'create'])->name('complaints.create');
Route::post('submit', [ComplaintController::class, 'store'])->name('complaints.store');
Route::post('reclamations/find', [ComplaintController::class, 'findByTrackingNumber'])->name('complaints.track.find');
Route::get('reclamations/tracking/{trackingNumber}', [ComplaintController::class, 'showTracking'])->name('complaints.track.show');
Route::get('reclamations/{complaint}', [ComplaintController::class, 'show'])->name('complaints.show');

Route::middleware(['auth'])->group(function () {
    Route::get('my-complaints', [ComplaintController::class, 'userComplaints'])->name('complaints.user');
    Route::get('dashboard', [DashboardController::class, 'index'])->middleware(IsAdmin::class)->name('dashboard');

    Route::middleware(IsAdmin::class)->group(function () {
        Route::get('admin/reclamations', [ComplaintController::class, 'index'])->name('admin.reclamations.index');
        Route::get('admin/reclamations/{complaint}', [ComplaintController::class, 'show'])->name('admin.reclamations.show');
        Route::patch('admin/reclamations/{complaint}/status', [ComplaintController::class, 'updateStatus'])->name('admin.reclamations.updateStatus');
        Route::post('admin/reclamations/{complaint}/response', [ComplaintController::class, 'respond'])->name('admin.reclamations.respond');
        Route::get('admin/reclamations/export', [ComplaintController::class, 'export'])->name('admin.reclamations.export');
    });
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
