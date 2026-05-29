<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Attributes\Fillable;

#[Fillable([
    'ref_courrier',
    'ref_dossier',
    'objet',
    'operateur',
    'date_depart',
    'type_courrier',
    'destinataire',
    'nom',
    'matricule',
    'fichier',
    'user_id'
])]
class Depart extends Model
{
    //
}
