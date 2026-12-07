<?php

use App\Http\Controllers\Api\AssetController;
use App\Http\Controllers\Api\LeaderboardController;
use App\Http\Controllers\Api\PlayerController;
use Illuminate\Cookie\Middleware\AddQueuedCookiesToResponse;
use Illuminate\Cookie\Middleware\EncryptCookies;
use Illuminate\Session\Middleware\StartSession;
use Illuminate\Support\Facades\Route;

Route::get('/health', fn () => response()->json([
    'status' => 'ok',
    'app' => config('app.name'),
    'stack' => 'Full-Stack Laravel',
]));

Route::get('/foto-materi', [AssetController::class, 'daftarFoto'])->name('api.foto-materi');
Route::get('/video-materi', [AssetController::class, 'daftarVideo'])->name('api.video-materi');

Route::middleware([
    EncryptCookies::class,
    AddQueuedCookiesToResponse::class,
    StartSession::class,
])->group(function () {
    Route::prefix('player')->group(function () {
        Route::get('/{playerKey}', [PlayerController::class, 'show'])->name('api.player.show');
        Route::put('/{playerKey}', [PlayerController::class, 'upsert'])->name('api.player.upsert');
        Route::delete('/{playerKey}', [PlayerController::class, 'destroy'])->name('api.player.destroy');
    });

    Route::prefix('leaderboard')->group(function () {
        Route::get('/', [LeaderboardController::class, 'index'])->name('api.leaderboard.index');
        Route::post('/', [LeaderboardController::class, 'store'])->name('api.leaderboard.store');
        Route::post('/reset', [LeaderboardController::class, 'reset'])->name('api.leaderboard.reset');
    });
});
