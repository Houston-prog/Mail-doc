<?php

use Inertia\Inertia;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ApController;
use Illuminate\Foundation\Application;
use App\Http\Controllers\CoterController;
use App\Http\Controllers\DepartController;
use App\Http\Controllers\ArriverController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\DashboardController;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::get('/dashboard', [DashboardController::class, 'index'])->middleware(['auth', 'verified'])->name('dashboard');

// Routes pour les courriers arrivés
Route::middleware(['auth'])->group(function () {
    Route::get('/courriers-arrives', [ArriverController::class, 'index'])->name('arrive.index');
    Route::get('/courriers-arrives/creer', [ArriverController::class, 'create'])->name('courriers.arrive.create');
    Route::post('/courriers-arrives', [ArriverController::class, 'store'])->name('courriers.arrive.store');
    Route::get('/courriers-arrives/{id}', [ArriverController::class, 'show'])->name('arrive.show');

    // Route pour la mise à jour et la cotation
    Route::post('/courriers-arrives/{id}', [ArriverController::class, 'update'])->name('arrive.update');
    Route::put('/courriers-arrives/{id}/coter', [CoterController::class, 'coter'])->name('arrive.coter');
    Route::get('/courriers-cotes', [CoterController::class, 'indexCote'])->name('coter.index');
    Route::get('/reports/cotations', [CoterController::class, 'report'])->name('coter.report');
    Route::get('/reports/cotations/export', [CoterController::class, 'exportPdf'])->name('coter.pdf.export');

    // Routes pour les courriers départ
    Route::get('/courriers-departs', [DepartController::class, 'index'])->name('departs.index');
    Route::get('/courriers-departs/creer', [DepartController::class, 'create'])->name('departs.create');
    Route::post('/courriers-departs', [DepartController::class, 'store'])->name('departs.store');

    // Routes pour les autorisations de paiement (AP)
    Route::get('/autorisations-paiement', [ApController::class, 'show'])->name('ap.show');
    Route::get('/autorisations-paiement/creer', [ApController::class, 'create'])->name('ap.create');
    Route::post('/autorisations-paiement', [ApController::class, 'store'])->name('ap.store');
});

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
