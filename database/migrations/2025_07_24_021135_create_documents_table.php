<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::create('documents', function (Blueprint $table) {
            $table->id();
            $table->string('remarks_number')->unique();
            $table->string('title');
            $table->foreignId('department_id')->constrained()->onDelete('cascade');
            $table->string('type');
            $table->text('description');
            $table->string('file_path');
            $table->foreignId('created_by')->constrained('users')->onDelete('cascade');
            $table->integer('version')->default(1);
            $table->enum('status', ['draft', 'pending', 'approved', 'rejected'])->default('draft');
            $table->timestamps();
        });
    }

    public function down()
    {
        Schema::dropIfExists('documents');
    }
};
