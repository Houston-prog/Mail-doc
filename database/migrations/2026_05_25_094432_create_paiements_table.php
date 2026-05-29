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
        Schema::create('paiements', function (Blueprint $table) {
            $table->id();
            $table->string('ref_courrier')->nullable();
            $table->string('ref_dossier')->nullable();
            $table->string('objet');
            $table->string('operateur');
            $table->string('date_ap');
            $table->string('fichier')->nullable();
            $table->string('nom');
            $table->string('montant')->nullable();
            $table->string('sygesca')->nullable();
            $table->string('banque')->nullable();
            $table->string('matricule')->nullable();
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
        Schema::dropIfExists('paiements');
    }
};
