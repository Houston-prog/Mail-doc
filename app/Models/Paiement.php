<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Attributes\Fillable;

#[Fillable([
    'ref_courrier',
    'ref_dossier',
    'objet',
    'operateur',
    'date_ap',
    'fichier',
    'nom',
    'montant',
    'sygesca',
    'banque',
    'matricule',
    'user_id',
])]
class Paiement extends Model
{
    //
}
