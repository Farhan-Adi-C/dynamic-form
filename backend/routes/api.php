<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\DevFormController;
use App\Http\Controllers\QuestionController;
use App\Http\Controllers\ResponseController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::prefix('v1')->group(function () {

    Route::post("auth/login", [AuthController::class, 'login']);
    Route::post("auth/logout", [AuthController::class, 'logout'])->middleware("auth:sanctum");

    Route::post("forms", [DevFormController::class, 'store'])->middleware("auth:sanctum");
    Route::get("forms", [DevFormController::class, 'getAll'])->middleware("auth:sanctum");
    Route::get("forms/{slug}", [DevFormController::class, 'detail'])->middleware("auth:sanctum");

    Route::post("forms/{slug}/questions", [QuestionController::class, 'store'])->middleware("auth:sanctum");
    Route::delete("forms/{form_slug}/questions/{question_id}", [QuestionController::class, 'remove'])->middleware("auth:sanctum");

    Route::post("forms/{form_slug}/responses", [ResponseController::class, 'submit'])->middleware("auth:sanctum");

    Route::get("responses", [ResponseController::class, 'getAllResponse'])->middleware("auth:sanctum");
    Route::get("responses/{id}", [ResponseController::class, 'detailResponse'])->middleware("auth:sanctum");

});
