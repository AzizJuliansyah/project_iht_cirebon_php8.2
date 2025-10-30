<?php

namespace App\Http\Controllers;

use App\Models\Letter;
use Illuminate\Http\Request;
use Inertia\Inertia;

class VerifyController extends Controller
{
    public function verifyForm() {
        return Inertia::render('verify/verify-form');
    }
    
    public function verifyPage(Request $request) {
        $uuid = $request->input('uuid');
        if (!$uuid) {
            return back()->with('error', 'Gagal, UUID tidak ada');
        }

        $letter = Letter::where('uuid', $uuid)->where('status', 'approved')->with('user')->first();
        if (!$letter) {
            return back()->with('error', 'Gagal, Surat tidak ditemukan atau status surat belum disetujui');
        }
        
        return Inertia::render('verify/verify-page', [
            'letter' => $letter
        ]);
    }
}