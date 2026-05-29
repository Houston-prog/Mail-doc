<?php

namespace App\Http\Controllers;

use Carbon\Carbon;
use Inertia\Inertia;
use App\Models\Depart;
use App\Models\Arriver;
use App\Models\Paiement;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    public function index()
    {
        // Définition des périodes avec Carbon
        $startOfCurrentMonth = Carbon::now()->startOfMonth();
        $startOfLastMonth = Carbon::now()->subMonth()->startOfMonth();
        $endOfLastMonth = Carbon::now()->subMonth()->endOfMonth();

        /**
         * Calcule le pourcentage de progression entre le mois actuel et le mois précédent.
         */
        $calculateChange = function ($query) use ($startOfCurrentMonth, $startOfLastMonth, $endOfLastMonth) {
            $currentCount = (clone $query)->where('created_at', '>=', $startOfCurrentMonth)->count();
            $lastMonthCount = (clone $query)->whereBetween('created_at', [$startOfLastMonth, $endOfLastMonth])->count();

            if ($lastMonthCount === 0) {
                return $currentCount > 0 ? '+100%' : '0%';
            }

            $percentage = (($currentCount - $lastMonthCount) / $lastMonthCount) * 100;
            return ($percentage >= 0 ? '+' : '') . round($percentage, 1) . '%';
        };

        // Préparation des requêtes de base pour le calcul du "change"
        $arriverQuery = Arriver::query();
        $departQuery = Depart::query();
        $attenteQuery = Arriver::where('est_cote', false);
        $paiementQuery = Paiement::query();

        $stats = [
            [
                'name' => 'Courriers Arrivés',
                'value' => Arriver::count(),
                'icon' => '📥',
                'change' => $calculateChange($arriverQuery),
            ],
            [
                'name' => 'Courriers Départs',
                'value' => Depart::count(),
                'icon' => '📤',
                'change' => $calculateChange($departQuery),
            ],
            [
                'name' => 'Attente Cotation',
                'value' => (clone $attenteQuery)->count(),
                'icon' => '⏳',
                'change' => $calculateChange($attenteQuery),
            ],
            [
                'name' => 'Autorisations Paiement',
                'value' => Paiement::count(),
                'icon' => '💰',
                'change' => $calculateChange($paiementQuery),
            ],
        ];

        // Données pour le graphique (7 derniers jours)
        $days = collect(range(6, 0))->map(function ($i) {
            return Carbon::now()->subDays($i)->format('Y-m-d');
        });

        $arrivalsByDay = Arriver::where('created_at', '>=', Carbon::now()->subDays(6)->startOfDay())
            ->selectRaw('DATE(created_at) as date, count(*) as count')
            ->groupBy('date')
            ->pluck('count', 'date');

        $departsByDay = Depart::where('created_at', '>=', Carbon::now()->subDays(6)->startOfDay())
            ->selectRaw('DATE(created_at) as date, count(*) as count')
            ->groupBy('date')
            ->pluck('count', 'date');

        $chartData = $days->map(fn($date) => [
            'day' => Carbon::parse($date)->translatedFormat('D d'),
            'arrivés' => $arrivalsByDay->get($date, 0),
            'départs' => $departsByDay->get($date, 0),
        ]);

        return Inertia::render('Dashboard', [
            'statsData' => $stats,
            'chartData' => $chartData,
        ]);
    }
}
