<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Document;
use App\Models\Department;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Auth;

class DocumentController extends Controller
{
    public function index(Request $request)
    {
        $documents = Document::with('department')
            ->when($request->has('department_id'), function ($query) use ($request) {
                $query->where('department_id', $request->department_id);
            })
            ->get();

        return response()->json(['documents' => $documents]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'remarks_number' => 'required|string',
            'title' => 'required|string',
            'department_id' => 'required|exists:departments,id',
            'type' => 'required|string',
            'description' => 'required|string',
            'file' => 'required|file|mimes:pdf,docx,xls,xlsx,ods|max:65536',
        ]);

        $filePath = $request->file('file')->store('documents', 'public');

        $document = Document::create([
            'remarks_number' => $validated['remarks_number'],
            'title' => $validated['title'],
            'department_id' => $validated['department_id'],
            'type' => $validated['type'],
            'description' => $validated['description'],
            'file_path' => $filePath,
            // 'created_by' => Auth::user()->id,
            'created_by' => 1,
            'version' => 1,
        ]);

        return response()->json(['message' => 'Document added successfully', 'document' => $document], 201);
    }

    public function show(Document $document)
    {
        $document->load('department');

        // if (!$document) {
        //     \Log::error("Document not found with ID: {$document->id}");
        //     return response()->json(['message' => 'Document not found'], 404);
        // }

        return response()->json([
            'document' => [
                'id' => $document->id,
                'title' => $document->title,
                'file_url' => $document->file_path,
                'remarks_number' => $document->remarks_number,
                'department' => $document->department ? [
                    'id' => $document->department->id,
                    'name' => $document->department->name,
                    'code' => $document->department->code,
                ] : null,
            ],
        ]);
    }


    public function update(Request $request, Document $document)
    {

        //// pakai _method=PUT di frontend untuk update contoh (formData.append('_method', 'PUT');)
        $validated = $request->validate([
            'title'         => 'nullable|string',
            'department_id' => 'nullable|exists:departments,id',
            'type'          => 'nullable|string',
            'description'   => 'nullable|string',
            'file'          => 'nullable|file|mimes:pdf,docx|max:2048',
        ]);

        if ($request->hasFile('file')) {
            if ($document->file_path && Storage::disk('public')->exists($document->file_path)) {
                Storage::disk('public')->delete($document->file_path);
            }
            $validated['file_path'] = $request->file('file')->store('documents', 'public');
        }
        if (!empty($validated)) {
            $document->fill($validated);
            $document->save();
        }

        // \Log::info('Validated input:', $validated);
        // \Log::info('Existing document before update:', $document->toArray());
        // \Log::info('All request data:', $request->all());


        return response()->json([
            'message'  => 'Document updated successfully',
            'document' => $document,
        ]);
    }


    public function destroy(Document $document)
    {
        Storage::disk('public')->delete($document->file_path);
        $document->delete();

        return response()->json(['message' => 'Document deleted successfully']);
    }

    public function getByDepartment(Department $department)
    {
        $documents = Document::with('department')
            ->where('department_id', $department->id)
            ->get();

        return response()->json([
            'documents' => $documents->map(function ($document) {
                return [
                    'id' => $document->id,
                    'title' => $document->title,
                    'department' => $document->department ? [
                        'id' => $document->department->id,
                        'name' => $document->department->name,
                        'code' => $document->department->code,
                    ] : null,
                ];
            }),
        ]);
    }
}
