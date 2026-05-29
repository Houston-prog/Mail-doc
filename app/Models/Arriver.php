<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Attributes\Fillable;

#[Fillable([
    'ref_courrier',
    'ref_dossier',
    'objet',
    'operateur',
    'expediteur',
    'date_arriver',
    'type_courrier',
    'pieces',
    'matricule',
    'nom',
    'origine',
    'sygesca',
    'fichier',
    'user_id',
    'est_cote',
])]
class Arriver extends Model
{
    //
}
