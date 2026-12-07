<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Api\AssetController;
use App\Models\Player;
use Illuminate\Http\Request;
use Illuminate\View\View;

class AppController extends Controller
{
    public function index(Request $request): View
    {
        $daftarFoto = AssetController::scanFotoMateri();
        $daftarVideo = AssetController::scanVideoMateri();
        $authPlayer = null;
        $sessionKey = $request->session()->get('auth_player_key');

        if ($sessionKey) {
            $player = Player::with('quizScores')->where('player_key', $sessionKey)->first();
            if ($player) {
                $authPlayer = $player->toAppPayload();
            } else {
                $request->session()->forget('auth_player_key');
            }
        }

        return view('app', [
            'appTitle' => 'Rakit PC Edukasi - Belajar & Simulasi Merakit Komputer SMP, SMA, & SMK',
            'authorCredit' => 'By Firdaus P.K.R',
            'coverLogo' => '/assets/images/logo-unuha-fip.png',
            'daftarFoto' => $daftarFoto,
            'laravelConfig' => [
                'apiBase' => '/api',
                'authBase' => '/auth',
                'assetBase' => '/',
                'csrfToken' => csrf_token(),
                'daftarFoto' => $daftarFoto,
                'daftarVideo' => $daftarVideo,
                'authorCredit' => 'By Firdaus P.K.R',
                'authPlayer' => $authPlayer,
            ],
        ]);
    }
}
