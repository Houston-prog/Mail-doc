<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use App\Models\Arriver;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage; // Assuming you have this model

class ArriverController extends Controller
{
    public function index(Request $request)
    {
        $query = Arriver::query();

        // Filtre de recherche par texte
        $query->when($request->input('search'), function ($q, $search) {
            $q->where(function($inner) use ($search) {
                $inner->where('nom', 'like', "%{$search}%")
                      ->orWhere('matricule', 'like', "%{$search}%");
            });
        });

        // Filtre "Non cotés" par défaut : si le paramètre 'non_cote' est 'true' ou absent
        $onlyUnquoted = $request->input('non_cote', 'true') === 'true';
        if ($onlyUnquoted) {
            $query->where('est_cote', false);
        }

        $arrives = $query->latest()->paginate(10)->withQueryString();

        return Inertia::render('Arrives/Index', [
            'arrives' => $arrives,
            'filters' => [
                'search' => $request->input('search'),
                'non_cote' => $onlyUnquoted ? 'true' : 'false',
            ],
        ]);
    }

    public function create()
    {
        return Inertia::render('Arrives/CreateArrive');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'objet' => 'required|string|max:255',
            'expediteur' => 'required|string|max:255',
            'date_arriver' => 'required|string',
            'type_courrier' => 'required|string',
            'pieces' => 'nullable|string',
            'matricule' => 'nullable|string|max:255',
            'nom' => 'nullable|string|max:255',
            'origine' => 'nullable|string|max:255',
            'sygesca' => 'nullable|string|max:255',
            'fichier' => 'nullable|file|mimes:pdf,jpg,jpeg,png|max:10240', // 10MB max
        ]);
        $validated['user_id'] = Auth::id();

        // 1. Génération de la référence courrier (ref_courrier) : CA26XXXX
        $lastCourrier = Arriver::where('ref_courrier', 'like', 'CA26%')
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
        $validated['ref_courrier'] = 'CA26' . str_pad($nextNumber, 4, '0', STR_PAD_LEFT);


        // 2. Génération de la référence dossier (ref_dossier) : DA26XXXX
        $lastDossier = Arriver::where('ref_dossier', 'like', 'DA26%')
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


        // 4. Gestion du fichier joint
        if ($request->hasFile('fichier')) {
            // Enregistre le fichier dans storage/app/public/courriers
            $path = $request->file('fichier')->store('courriers', 'public');
            $validated['fichier_path'] = $path;
        }

        // Ici, vous devriez créer l'entrée en base de données :
        Arriver::create($validated);

        return redirect()->route('courriers.arrive.create')->with('success', 'Le courrier a été enregistré avec succès.');
    }

    /**
     * Met à jour un courrier arrivé existant.
     */
    public function update(Request $request, Arriver $courrierArrive)
    {
        $validated = $request->validate([
            'objet' => 'required|string|max:255',
            'expediteur' => 'required|string|max:255',
            'date_arriver' => 'required|string',
            'type_courrier' => 'required|string',
            'pieces' => 'nullable|string',
            'matricule' => 'nullable|string|max:255',
            'nom' => 'nullable|string|max:255',
            'origine' => 'nullable|string|max:255',
            'sygesca' => 'nullable|string|max:255',
            'fichier' => 'nullable|file|mimes:pdf,jpg,jpeg,png|max:10240', // Fichier est optionnel pour la mise à jour
        ]);

        if ($request->hasFile('fichier')) {
            // Supprimer l'ancien fichier si un nouveau est téléchargé
            if ($courrierArrive->fichier_path) {
                Storage::disk('public')->delete($courrierArrive->fichier_path);
            }
            $validated['fichier_path'] = $request->file('fichier')->store('courriers', 'public');
        }

        $courrierArrive->update($validated);
        return redirect()->back()->with('success', 'Le courrier a été mis à jour avec succès.');
    }

    /**
     * Affiche les détails d'un courrier arrivé.
     */
    public function show(Arriver $courrierArrive)
    {
        return Inertia::render('Arrives/Show', [
            'courrier' => $courrierArrive,
        ]);
    }
}
