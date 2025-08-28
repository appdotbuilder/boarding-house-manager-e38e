<?php

use App\Http\Controllers\AdminController;
use App\Http\Controllers\BookingController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\PaymentController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/health-check', function () {
    return response()->json([
        'status' => 'ok',
        'timestamp' => now()->toISOString(),
    ]);
})->name('health-check');

// Home page with boarding houses
Route::get('/', [HomeController::class, 'index'])->name('home');

// Authenticated routes
Route::middleware(['auth', 'verified'])->group(function () {
    // Dashboard
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');

    // Booking routes
    Route::controller(BookingController::class)->group(function () {
        Route::get('/bookings', 'index')->name('bookings.index');
        Route::get('/bookings/create', 'create')->name('bookings.create');
        Route::post('/bookings', 'store')->name('bookings.store');
        Route::get('/bookings/{booking}', 'show')->name('bookings.show');
        Route::delete('/bookings/{booking}', 'destroy')->name('bookings.destroy');
    });

    // Payment routes
    Route::controller(PaymentController::class)->group(function () {
        Route::get('/payments/create', 'create')->name('payments.create');
        Route::post('/payments', 'store')->name('payments.store');
        Route::patch('/payments/{payment}', 'update')->name('payments.update');
    });

    // Admin routes
    Route::prefix('admin')->name('admin.')->group(function () {
        Route::get('/dashboard', [AdminController::class, 'index'])->name('dashboard');
        Route::get('/payments', [AdminController::class, 'show'])->defaults('type', 'payments')->name('payments');
        Route::get('/reports', [AdminController::class, 'show'])->defaults('type', 'reports')->name('reports');
        Route::get('/export-revenue', [AdminController::class, 'create'])->name('export-revenue');
    });
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
