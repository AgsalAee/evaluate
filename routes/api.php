
<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\DocumentController;
use App\Http\Controllers\RevisionController;
use App\Http\Controllers\HistoryController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\DepartmentController;

Route::post('/login', [AuthController::class, 'login'])->name('login');

// Route::middleware('auth:sanctum')->group(function () {
Route::get('/doc', [DocumentController::class, 'index'])->name('documents.index');
Route::post('/documents', [DocumentController::class, 'store'])->name('documents.store');
Route::get('/documents/{document}', [DocumentController::class, 'show'])->name('documents.show');
Route::put('/documents/{document}', [DocumentController::class, 'update'])->name('documents.update');
Route::delete('/documents/{document}', [DocumentController::class, 'destroy'])->name('documents.destroy');
Route::get('/departments/{department}/documents', [DocumentController::class, 'getByDepartment']);
Route::get('/departments', [DepartmentController::class, 'index'])->name('departments.index');



Route::post('/revisions', [RevisionController::class, 'store'])->name('revisions.store');

Route::get('/history', [HistoryController::class, 'index'])->name('history.index');
Route::delete('/history/{revision}', [HistoryController::class, 'destroy'])->name('history.destroy');
// });
