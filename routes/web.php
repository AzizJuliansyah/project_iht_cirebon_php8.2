<?php

use App\Http\Controllers\LetterController;
use App\Http\Controllers\VerifyController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;

Route::get('/', function () {
    return Inertia::render('welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');
});

Route::middleware(['auth', 'verified', 'user'])->prefix('/user')->name('user.')->group(function () {
    
    Route::prefix('/letter')->name('letter.')->group(function () {
        Route::get('/', [LetterController::class, 'index'])->name('index');
        Route::post('/store', [LetterController::class, 'store'])->name('store');
        Route::post('/update/{id}', [LetterController::class, 'update'])->name('update');
        Route::delete('/destroy/{id}', [LetterController::class, 'destroy'])->name('destroy');
        Route::get('/show/{id}', [LetterController::class, 'show'])->name('show');
    });
    
});

Route::middleware(['auth', 'verified', 'admin'])->prefix('/admin')->name('admin.')->group(function () {

    Route::prefix('/letter')->name('letter.')->group(function () {
        Route::get('/', [LetterController::class, 'adminIndex'])->name('index');
        Route::get('/show/{id}', [LetterController::class, 'adminShow'])->name('show');
        Route::patch('/approve/{id}', [LetterController::class, 'adminApprove'])->name('approve');
        Route::get('/reject/{id}', [LetterController::class, 'adminReject'])->name('reject');
    });
    
});

Route::get('/verify-form', [VerifyController::class, 'verifyForm'])->name('verify-form');
Route::get('/verify-page', [VerifyController::class, 'verifyPage'])->name('verify-page');

require __DIR__.'/settings.php';