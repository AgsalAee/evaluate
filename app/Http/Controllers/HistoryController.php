<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Revision;
use Illuminate\Support\Facades\Storage;

class HistoryController extends Controller
{
    public function index(Request $request)
    {
        $revisions = Revision::with('document', 'user')
            ->when($request->has('document_id'), function ($query) use ($request) {
                $query->where('document_id', $request->document_id);
            })
            ->orderByDesc('created_at')
            ->get();

        return response()->json(['history' => $revisions]);
    }

    public function show(Revision $revision)
    {
        $revision->load('document', 'user');

        if (!$revision) {
            return response()->json(['message' => 'Revision not found'], 404);
        }

        return response()->json(['revision' => $revision]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'document_id' => 'required|exists:documents,id',
            'revision_type' => 'required|string',
            'description_of_changes' => 'required|string',
            'new_file_path' => 'nullable|string',
            'user_id' => 'required|exists:users,id',
        ]);

        $revision = Revision::create($validated);

        return response()->json(['message' => 'Revision created successfully', 'revision' => $revision], 201);
    }

    public function destroy(Revision $revision)
    {
        Storage::disk('public')->delete($revision->new_file_path);
        $revision->delete();

        return response()->json(['message' => 'Revision deleted successfully']);
    }
}
