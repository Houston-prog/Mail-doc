<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Attributes\Fillable;

#[Fillable([
    'ref_courrier',
    'ref_dossier',
    'objet',
    'date_arriver',
    'date_coter',
    'type_courrier',
    'instructions',
    'direction',
    'status',
    'matricule',
    'nom',
    'origine',
    'sygesca',
    'operateur',
    'fichier',
    'user_id'
])]
class Coter extends Model
{
    //
}
