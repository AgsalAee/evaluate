<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Document extends Model
{
    use HasFactory;

    protected $primaryKey = 'id';

    protected $fillable = [
        'remarks_number',
        'title',
        'department_id',
        'type',
        'description',
        'file_path',
        'created_by',
        'version',
    ];

    public function department()
    {
        return $this->belongsTo(Department::class, 'department_id', 'id');
    }

    public function revisions()
    {
        return $this->hasMany(Revision::class);
    }
}
