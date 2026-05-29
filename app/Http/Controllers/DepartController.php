<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use App\Models\Depart;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;

class DepartController extends Controller
{
    public function index(Request $request)
    {
        // En production, décommentez la logique ci-dessous une fois le modèle créé

        $departs = Depart::query()
            ->when($request->input('search'), function ($query, $search) {
                $query->where('destinataire', 'like', "%{$search}%")
                      ->orWhere('nom', 'like', "%{$search}%")
                      ->orWhere('matricule', 'like', "%{$search}%");
            })
            ->latest()
            ->paginate(10)
            ->withQueryString();


        return Inertia::render('Departs/Index', [
            'departs' => $departs, // Remplacer par $departs en production
            'filters' => $request->only(['search']),
        ]);
    }

    public function create()
    {
        return Inertia::render('Departs/CreateDepart');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'objet' => 'required|string|max:255',
            'date_depart' => 'required|string|max:255',
            'nom' => 'required|string|max:255',
            'matricule' => 'nullable|string|max:255',
            'destinataire' => 'nullable|string|max:255',
            'type_courrier' => 'required|string|max:255',
            'fichier' => 'nullable|file|mimes:pdf,jpg,jpeg,png|max:10240', // 10MB max
        ]);

        $validated['user_id'] = Auth::id();

        // 1. Génération de la référence courrier (ref_courrier) : CD26XXXX
        $lastCourrier = Depart::where('ref_courrier', 'like', 'CD26%')
            ->orderBy('id', 'desc')
            ->first();

        if ($lastCourrier) {
            // On extrait les 4 derniers chiffres, on ajoute 1
            $lastNumber = (int) substr($lastCourrier->ref_courrier, 4);
            $nextNumber = $lastNumber + 1;
        } else {
            $nextNumber = 1;
        }
        // str_pad permet de garder le format sur 4 chiffres (ex: 0001)
        $validated['ref_courrier'] = 'CD26' . str_pad($nextNumber, 4, '0', STR_PAD_LEFT);


        // 2. Génération de la référence dossier (ref_dossier) : DA26XXXX
        $lastDossier = Depart::where('ref_dossier', 'like', 'DA26%')
            ->orderBy('id', 'desc')
            ->first();

        if ($lastDossier) {
            $lastDossierNumber = (int) substr($lastDossier->ref_dossier, 4);
            $nextDossierNumber = $lastDossierNumber + 1;
        } else {
            $nextDossierNumber = 1;
        }
        $validated['ref_dossier'] = 'DA26' . str_pad($nextDossierNumber, 4, '0', STR_PAD_LEFT);


        // 3. Récupération du nom de l'utilisateur connecté
        // Ajustez 'name' par le champ correspondant dans votre table users (ex: 'name', 'username', etc.)
        $validated['operateur'] = Auth::check() ? (Auth::user()->firstName ?? Auth::user()->lastName) : 'Système';


        if ($request->hasFile('fichier')) {
            // Enregistre le fichier dans storage/app/public/courriers_depart
            $path = $request->file('fichier')->store('courriers_depart', 'public');
            $validated['fichier_path'] = $path;
        }

        // Une fois que vous aurez créé le modèle CourrierDepart, décommentez la ligne suivante :
        Depart::create($validated);

        return redirect()->route('departs.create')->with('success', 'Le courrier départ a été enregistré avec succès.');
    }
}
