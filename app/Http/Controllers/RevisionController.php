<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Document;
use App\Models\Revision;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Auth;

class RevisionController extends Controller
{

    public function store(Request $request)
    {
        // Validate the request
        $validated = $request->validate([
            'document_id' => 'required|exists:documents,id',
            'revision_type' => 'required|string',
            'description_of_changes' => 'required|string',
            'file' => 'required|file|mimes:pdf,docx|max:65536',
        ]);

        // Store the revision file in revisions/
        $revisionFile = $request->file('file');
        $revisionPath = $revisionFile->store('revisions', 'public');

        // Copy the same file to documents/ and update the Document
        $documentPath = $revisionFile->store('documents', 'public');

        // Find the document and update it
        $document = Document::findOrFail($validated['document_id']);

        // Delete old document file if exists
        if ($document->file_path && Storage::disk('public')->exists($document->file_path)) {
            Storage::disk('public')->delete($document->file_path);
        }

        // Update file path and version
        $document->file_path = $documentPath;
        $document->increment('version');
        $document->save();

        // Create the revision record
        $revision = Revision::create([
            'document_id' => $validated['document_id'],
            'revision_type' => $validated['revision_type'],
            'description_of_changes' => $validated['description_of_changes'],
            'new_file_path' => $revisionPath, // keep track of original revision file
            'user_id' => 1, // or use Auth::id()
        ]);

        return response()->json([
            'message' => 'Revision submitted successfully and document updated',
            'revision' => $revision,
            'updated_document' => $document,
        ], 201);
    }
}
