<?php

use App\Http\Controllers\Admin\AuthController;
use App\Http\Controllers\Admin\ContentController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\InboxController;
use App\Http\Controllers\Admin\ResourceController;
use App\Http\Controllers\AppointmentController;
use App\Http\Controllers\ChatController;
use App\Http\Controllers\SiteController;
use Illuminate\Support\Facades\Route;

Route::get('/', [SiteController::class, 'home'])->name('home');
Route::get('/treatments', [SiteController::class, 'treatments'])->name('treatments');
Route::get('/treatments/{treatment:slug}', [SiteController::class, 'treatment'])->name('treatments.show');
Route::get('/about', [SiteController::class, 'about'])->name('about');
Route::get('/contact', [SiteController::class, 'contact'])->name('contact');

Route::post('/appointments', [AppointmentController::class, 'store'])
    ->middleware('throttle:5,1')
    ->name('appointments.store');

Route::post('/chat', [ChatController::class, 'reply'])
    ->middleware('throttle:20,1')
    ->name('chat.reply');

Route::middleware('guest')->group(function (): void {
    Route::get('/admin/login', [AuthController::class, 'create'])->name('login');
    Route::post('/admin/login', [AuthController::class, 'store'])->middleware('throttle:5,1');
});

Route::post('/admin/logout', [AuthController::class, 'destroy'])
    ->middleware('auth')
    ->name('admin.logout');

Route::middleware(['auth', 'admin'])->prefix('admin')->name('admin.')->group(function (): void {
    Route::get('/', DashboardController::class)->name('dashboard');

    Route::get('/content/{group}', [ContentController::class, 'show'])->name('content.show');
    Route::post('/content/{group}', [ContentController::class, 'update'])->name('content.update');

    Route::get('/inbox', [InboxController::class, 'index'])->name('inbox.index');
    Route::post('/inbox/{appointment}/status', [InboxController::class, 'updateStatus'])->name('inbox.status');
    Route::delete('/inbox/{appointment}', [InboxController::class, 'destroy'])->name('inbox.destroy');

    Route::get('/{resource}', [ResourceController::class, 'index'])
        ->where('resource', 'treatments|doctors|testimonials|faqs')
        ->name('resources.index');
    Route::post('/{resource}', [ResourceController::class, 'store'])
        ->where('resource', 'treatments|doctors|testimonials|faqs')
        ->name('resources.store');
    Route::post('/{resource}/{id}', [ResourceController::class, 'update'])
        ->where('resource', 'treatments|doctors|testimonials|faqs')
        ->name('resources.update');
    Route::delete('/{resource}/{id}', [ResourceController::class, 'destroy'])
        ->where('resource', 'treatments|doctors|testimonials|faqs')
        ->name('resources.destroy');
});
