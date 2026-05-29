<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use App\Models\Coter;
use App\Models\Arriver;
use Illuminate\Http\Request;
use Spatie\Browsershot\Browsershot;
use Illuminate\Support\Facades\Auth;

class CoterController extends Controller
{
    /**
     * Enregistre la cotation d'un courrier.
     */
    public function coter(Request $request, $id)
    {
        // On récupère explicitement le courrier pour éviter les erreurs d'injection
        $courrierArrive = Arriver::findOrFail($id);

        $validated = $request->validate([
            'instructions' => 'required|string',
            'direction' => 'required|string',
        ]);

        // Enregistre toutes les informations dans la table Coter
        Coter::create([
            'ref_courrier' => $courrierArrive->ref_courrier,
            'ref_dossier' => $courrierArrive->ref_dossier,
            'objet'         => $courrierArrive->objet,
            'date_arriver'  => $courrierArrive->date_arriver,
            'type_courrier' => $courrierArrive->type_courrier,
            'operateur'     => $courrierArrive->operateur,
            'matricule'     => $courrierArrive->matricule,
            'nom'           => $courrierArrive->nom,
            'origine'       => $courrierArrive->origine,
            'sygesca'        => $courrierArrive->sygesca,
            'instructions' => $validated['instructions'],
            'direction' => $validated['direction'],
            'status' => 'true', // Indique que le courrier a été coté
            'date_coter' => now(),
            'user_id' => Auth::id(),
        ]);

        // Met à jour l'état du courrier original pour indiquer qu'il a été coté
        $courrierArrive->update(['est_cote' => true]);

        return redirect()->back()->with('success', 'Le courrier a été coté avec succès.');
    }

    public function indexCote(Request $request)
    {
        $query = Coter::query();

        // Filtre de recherche par texte
        $query->when($request->input('search'), function ($q, $search) {
            $q->where(function($inner) use ($search) {
                $inner->where('nom', 'like', "%{$search}%")
                      ->orWhere('matricule', 'like', "%{$search}%");
            });
        });

        $arrives = $query->latest()->paginate(10)->withQueryString();

        return Inertia::render('Coter/Index', [
            'arrives' => $arrives,
            'filters' => [
                'search' => $request->input('search'),
            ],
        ]);
    }

    /**
     * Affiche la vue du rapport.
     */
    public function report()
    {
        return Inertia::render('Coter/Report');
    }

    /**
     * Génère le PDF filtré.
     */
    public function exportPdf(Request $request)
    {
        $query = Coter::query();

        // Filtrage par plage de dates
        if ($request->filled('date_coter')) {
            $query->whereDate('date_coter', '>=', $request->date_coter);
        }

        // Filtrage par direction
        if ($request->filled('direction')) {
            $query->where('direction', 'like', "%{$request->direction}%");
        }

        $cotations = $query->get();

        // Récupération robuste des styles via le manifest de Vite
        $styles = '';
        $manifestPath = public_path('build/manifest.json');

        if (file_exists($manifestPath)) {
            $manifest = json_decode(file_get_contents($manifestPath), true);
            // On récupère le fichier CSS compilé à partir de l'entrée principale
            $cssFile = $manifest['resources/css/pdf.css']['file'] ?? null;
            if ($cssFile) {
                $styles = file_get_contents(public_path('build/' . $cssFile));
            }
        }

        $html = view('pdf.report_coter', [
            'cotations' => $cotations,
            'date_coter' => $request->date_coter,
            'direction' => $request->direction,
            'styles' => $styles,
            'brandColor' => '#1e40af', // Exemple de variable dynamique
        ])->render();

        $pdf = Browsershot::html($html)
            ->noSandbox()
            ->setRemoteInstance('127.0.0.1') // Optionnel, aide parfois sur Windows
            ->format('A4')
            ->showBrowserHeaderAndFooter()
            ->footerHtml('
                <div style="font-family: Arial, sans-serif; font-size: 10px; width: 100%; text-align: center; color: #555; border-top: 1px solid #ccc; padding-top: 5px;">
                    Bordereau de transmission - Généré le ' . now()->format('d/m/Y') . '
                    - Page <span class="pageNumber"></span> sur <span class="totalPages"></span>
                </div>')
            ->margins(10, 10, 20, 10)
            ->pdf();

        return response($pdf)
            ->header('Content-Type', 'application/pdf')
            ->header('Content-Disposition', 'inline; filename="bordereau_transmission.pdf"');
    }
}
