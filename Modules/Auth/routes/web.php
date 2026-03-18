<?php

use Illuminate\Support\Facades\Route;
use Modules\Auth\App\Http\Controllers\LoginAdminController;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/

//Route::group(['prefix' => 'admin'], function () {
//    Route::get('login', [LoginAdminController::class, 'index'])->name('admin.login');
//    Route::middleware(['admin.login'])->group(function () {
//        Route::get('dashboard', [LoginAdminController::class, 'dashboard'])->name('admin.dashboard');
//    });
//});
