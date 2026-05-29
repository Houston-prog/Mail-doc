<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use App\Models\Paiement;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;

class ApController extends Controller
{
    /**
     * Affiche la liste des Autorisations de Paiement (AP).
     */
    public function show(Request $request)
    {
        // En production, décommentez la logique ci-dessous une fois votre modèle créé

        $aps = Paiement::query()
            ->when($request->input('search'), function ($query, $search) {
                $query->where('objet', 'like', "%{$search}%")
                      ->orWhere('nom', 'like', "%{$search}%")
                      ->orWhere('matricule', 'like', "%{$search}%")
                      ->orWhere('banque', 'like', "%{$search}%");
            })
            ->latest()
            ->paginate(10)
            ->withQueryString();


        return Inertia::render('Aps/Index', [
            'aps' => $aps, // Remplacez par $aps pour envoyer les données réelles
            'filters' => $request->only(['search']),
        ]);
    }

    /**
     * Affiche le formulaire de création.
     */
    public function create()
    {
        return Inertia::render('Aps/CreateAp');
    }
    public function store(Request $request)
    {
        $validated = $request->validate([
            'objet' => 'required|string|max:255',
            'date_ap' => 'required|string|max:255',
            'matricule' => 'nullable|string|max:255',
            'nom' => 'required|string|max:255',
            'banque' => 'nullable|string|max:255',
            'sygesca' => 'nullable|string|max:255',
            'montant' => 'nullable|string',
            'fichier' => 'nullable|file|mimes:pdf,jpg,jpeg,png|max:10240',
        ]);

        $validated['user_id'] = Auth::id();

        // 1. Génération de la référence courrier (ref_courrier) : AP26XXXX
        $lastCourrier = Paiement::where('ref_courrier', 'like', 'AP26%')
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
        $validated['ref_courrier'] = 'AP26' . str_pad($nextNumber, 4, '0', STR_PAD_LEFT);


        // 2. Génération de la référence dossier (ref_dossier) : DA26XXXX
        $lastDossier = Paiement::where('ref_dossier', 'like', 'DA26%')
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
            $path = $request->file('fichier')->store('autorisations_paiement', 'public');
            $validated['fichier_path'] = $path;
        }

        // Action de création en base de données (Exemple)
        Paiement::create($validated);

        return redirect()->route('ap.create')->with('success', 'L\'autorisation de paiement a été enregistrée.');
    }
}
