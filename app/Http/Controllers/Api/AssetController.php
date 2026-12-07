<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\File;

class AssetController extends Controller
{
    public static function scanFotoMateri(): array
    {
        $folder = public_path('assets/images/materi');
        if (! File::isDirectory($folder)) {
            return [];
        }

        $ekstensi = ['jpg', 'jpeg', 'png', 'webp'];
        $daftar = [];

        $files = collect(File::files($folder))
            ->sortBy(fn ($f) => $f->getFilename());

        foreach ($files as $file) {
            $ext = strtolower($file->getExtension());
            if (! in_array($ext, $ekstensi, true)) {
                continue;
            }
            $dasar = pathinfo($file->getFilename(), PATHINFO_FILENAME);
            if (! isset($daftar[$dasar])) {
                $daftar[$dasar] = $file->getFilename();
            }
        }

        return $daftar;
    }

    public static function scanVideoMateri(): array
    {
        $folder = public_path('assets/videos');
        if (! File::isDirectory($folder)) {
            return [];
        }

        $ekstensi = ['mp4', 'webm', 'ogg', 'mov'];
        $daftar = [];

        $files = collect(File::files($folder))
            ->sortBy(fn ($f) => $f->getFilename());

        foreach ($files as $file) {
            $ext = strtolower($file->getExtension());
            if (! in_array($ext, $ekstensi, true)) {
                continue;
            }
            $dasar = pathinfo($file->getFilename(), PATHINFO_FILENAME);
            $judul = ucwords(str_replace(['-', '_'], ' ', $dasar));
            $daftar[] = [
                'id' => $dasar,
                'judul' => $judul,
                'file' => $file->getFilename(),
                'url' => '/assets/videos/' . $file->getFilename(),
            ];
        }

        return $daftar;
    }

    public function daftarFoto(): JsonResponse
    {
        return response()->json(self::scanFotoMateri());
    }

    public function daftarVideo(): JsonResponse
    {
        return response()->json(self::scanVideoMateri());
    }
}
