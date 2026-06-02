<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\ContactController;
use App\Http\Controllers\Api\DevisController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
*/

Route::post('/contact', [ContactController::class, 'store'])->middleware('throttle:contact');
Route::post('/devis', [DevisController::class, 'store'])->middleware('throttle:devis');
