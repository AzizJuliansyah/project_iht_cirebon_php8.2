<?php

namespace App\Http\Controllers;

use App\Models\Letter;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;

class LetterController extends Controller
{
    public function index(Request $request) {
        $status = $request->query('status', 'pending');
        $letters = Letter::where('user_id', Auth::id())
            ->where('status', $status)
            ->get();

        return Inertia::render('user/letter/index', [
            'status' => $status,
            'letters' => $letters,
        ]);
    }

    public function adminIndex(Request $request) {
        $status = $request->query('status', 'pending');
        $letters = Letter::where('status', $status)->get();

        return Inertia::render('admin/letter/index', [
            'status' => $status,
            'letters' => $letters,
        ]);
    }

    public function show($id) {
        $letter = Letter::find($id);
        if (!$letter) {
            return back()->with('error', 'Gagal, ID tidak ditemukan');
        }

        return Inertia::render('user/letter/show', [
            'letter' => $letter,
        ]);
    }

    public function adminShow($id) {
        $letter = Letter::find($id)->load('user');
        if (!$letter) {
            return back()->with('error', 'Gagal, ID tidak ditemukan');
        }

        return Inertia::render('admin/letter/show', [
            'letter' => $letter,
        ]);
    }
    
    public function store(Request $request) {
        $request->validate([
            'subject' => ['required', 'min:2', 'max:100'],
            'description' => ['required', 'min:2'],
            'letter_type' => ['required'],
            'file_pdf' => ['required', 'file', 'mimes:pdf', 'max:2048']
        ]);

        $data = [
            'uuid' => Str::uuid(),
            'subject' => $request->input('subject'),
            'description' => $request->input('description'),
            'letter_type' => $request->input('letter_type'),
            'user_id' => Auth::id(),
        ];

        if ($request->hasFile('file_pdf')) {
            $new_file = $request->file('file_pdf');

            $fileName = time() . '.' . $new_file->getClientOriginalExtension();
            $path = $new_file->storeAs('letters/', $fileName, 'public');
            $data['file_pdf'] = $fileName;
        }

        Letter::create($data);

        return back()->with('success', 'Berhasil mengajukan surat');
    }
    
    public function update(Request $request, $id) {
        $letter = Letter::find($id);
        if (!$letter) {
            return back()->with('error', 'Gagal, ID tidak ditemukan');
        }

        $request->validate([
            'subject' => ['required', 'min:2', 'max:100'],
            'description' => ['required', 'min:2'],
            'letter_type' => ['required'],
            'file_pdf' => ['nullable', 'file', 'mimes:pdf', 'max:2048']
        ]);

        $data = [
            'uuid' => Str::uuid(),
            'subject' => $request->input('subject'),
            'description' => $request->input('description'),
            'letter_type' => $request->input('letter_type'),
            'user_id' => Auth::id(),
        ];

        if ($request->hasFile('file_pdf')) {
            $new_file = $request->file('file_pdf');

            if ($letter->file_pdf && Storage::disk('public')->exists('letters/' . $letter->file_pdf)) {
                Storage::disk('public')->delete('letters/' . $letter->file_pdf);
            }

            $fileName = time() . '.' . $new_file->getClientOriginalExtension();
            $path = $new_file->storeAs('letters/', $fileName, 'public');
            $data['file_pdf'] = $fileName;
        }

        $letter->update($data);

        return back()->with('success', 'Berhasil mengubah data surat');
    }

    public function adminApprove(Request $request, $id) {
        $letter = Letter::find($id);
        if (!$letter) {
            return back()->with('error', 'Gagal, ID tidak ditemukan');
        }
        
        $request->validate([
            'university_official' => ['required'],
        ]);

        $data = [
            'status' => 'approved',
            'university_official' => $request->input('university_official'),
            'approved_at' => now(),
        ];

        $letter->update($data);

        return back()->with('success', 'Berhasil menyetujui surat');
    }

    public function adminReject($id) {
        $letter = Letter::find($id);
        if (!$letter) {
            return back()->with('error', 'Gagal, ID tidak ditemukan');
        }

        $data = [
            'status' => 'rejected',
            'university_official' => null,
            'approved_at' => null,
        ];

        $letter->update($data);

        return back()->with('success', 'Berhasil menolak surat');
    }
    
    public function destroy($id) {
        $letter = Letter::find($id);
        if (!$letter) {
            return back()->with('error', 'Gagal, ID tidak ditemukan');
        }

        if ($letter->file_pdf && Storage::disk('public')->exists('letters/'.$letter->file_pdf)) {
            Storage::disk('public')->delete('letters/'.$letter->file_pdf);
        }

        $letter->delete();

        return back()->with('success', 'Berhasil menghapus data surat');
    }

    
}