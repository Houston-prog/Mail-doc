<?php

use Illuminate\Support\Facades\Schema;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Database\Migrations\Migration;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('coters', function (Blueprint $table) {
            $table->id();
            $table->string('ref_courrier')->nullable();
            $table->string('ref_dossier')->nullable();
            $table->string('objet');
            $table->string('date_arriver');
            $table->string('date_coter');
            $table->string('type_courrier');
            $table->string('instructions')->nullable();
            $table->string('direction')->nullable();
            $table->string('status')->nullable();
            $table->string('matricule')->nullable();
            $table->string('nom');
            $table->string('origine')->nullable();
            $table->string('sygesca')->nullable();
            $table->string('operateur');
            $table->string('fichier')->nullable();
            $table->unsignedBigInteger('user_id');
            $table->timestamps();

            $table->foreign('user_id')->references('id')->on('users')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('coters');
    }
};
