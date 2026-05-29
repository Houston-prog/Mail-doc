<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Bordereau de Transmission</title>
    <style>
        /* Injection de Tailwind */
        {!! $styles !!}

        /* Variables CSS personnalisées utilisables avec Tailwind */
        :root {
            --brand-color: {{ $brandColor ?? '#000' }};
            --text-align: {{ $textAlign ?? 'center' }};
            --table-width: 100%; /* Vous pouvez mettre 95% pour un centrage plus visible */
            --font-style: {{ $fontStyle ?? 'uppercase' }};
        }

        /* Styles personnalisés pour le PDF */
        .styled-table {
            width: var(--table-width);
            margin-left: auto;
            margin-right: auto;
            table-layout: auto; /* Permet aux colonnes de s'ajuster selon le contenu */
            border-collapse: collapse;
            border: 1px solid #727272;
        }

        .report-metadata {
            font-size: 0.9rem;
            color: var(--brand-color);
            background-color: var(--row-even-bg, #cccaca);
            padding: 0.5rem;
            border-radius: 4px;
            margin-bottom: 1rem;
            font-size: 25px;
        }

        .styled-table thead {
            background-color: var(--brand-color);
            color: #d91111;
        }

        .styled-table th,
        .styled-table td {
            word-break: break-word; /* Empêche le contenu de déborder */
            border: 1px solid #727272;
        }

        .styled-table tbody tr.even {
            background-color: var(--row-even-bg, #f9f9f9);
            border-color: #9e1212;
        }

        .signature-left {
            margin-bottom: 2rem;
            text-align: left;
        }

        .signature-right {
            margin-bottom: 2rem;
            text-align: right;
        }
    </style>
</head>
<body class="bg-white p-4 text-slate-800 antialiased">
    <!-- Entête avec Logo / Timbre -->
    <div class="mb-8 flex flex-col items-center justify-center border-b-2 border-slate-900 pb-6">
        @php
            // Exemple pour charger le logo (assurez-vous que le fichier existe)
            $logoPath = public_path('images/Entete-ddpp.png');
            $logoData = base64_encode(file_get_contents($logoPath));
            $logoSrc = 'data:image/png;base64,' . $logoData;
        @endphp
        <div class="mb-4">
            <img src="{{ $logoSrc }}" alt="Logo" class="h-20">
        </div>

        <h1 style="color: var(--brand-color); text-align: var(--text-align); font-style: var(--font-style);">
            BORDEREAU DE TRANSMISSION
        </h1>
    </div>

    <div class="report-metadata space-y-1">
        @if($date_coter) <strong>Date :</strong> {{ \Carbon\Carbon::parse($date_coter)->format('d/m/Y') }} <br> @endif
        @if($direction) <strong>Direction :</strong> {{ $direction }} @endif
    </div>

    <table class="styled-table border-collapse text-sm border-2 border-slate-400">
        <thead class="styled-thead">
            <tr class="text-left font-semibold uppercase">
                <th class="border border-slate-400 p-3">Réf. Courrier</th>
                <th class="border border-slate-400 p-3">Objet</th>
                <th class="border border-slate-400 p-3 text-xs">Nom & Prenom</th>
                <th class="border border-slate-400 p-3">Matricule</th>
                <th class="border border-slate-400 p-3">Type du courrier</th>
            </tr>
        </thead>
        <tbody class="style-tbody">
            @forelse($cotations as $cotation)
                <tr class="even:bg-[var(--row-even-bg)]">
                    <td class="border border-slate-300 p-2 font-mono text-xs">{{ $cotation->ref_courrier }}</td>
                    <td class="border border-slate-300 p-2 leading-tight">{{ $cotation->objet }}</td>
                    <td class="border border-slate-300 p-2">{{ $cotation->nom }}</td>
                    <td class="border border-slate-300 p-2 italic">{{ $cotation->matricule }}</td>
                    <td class="border border-slate-300 p-2 text-xs">{{ $cotation->type_courrier }}</td>
                </tr>
            @empty
                <tr>
                    <td colspan="6" class="border border-slate-300 p-4 text-center text-slate-400">
                        Aucune donnée disponible pour les critères sélectionnés.
                    </td>
                </tr>
            @endforelse
        </tbody>
    </table>

    <!-- Espace pour signatures -->
    <div class="mt-20 grid grid-cols-3 gap-8 signature-block">
        <div class="text-center signature-left">
            <p class="font-bold mb-2 uppercase text-[10px] underline"> .......................</p>
            <div class="h-24">...............................................</div> <!-- Espace pour signature -->
            <div class="border-t border-dotted border-slate-400 w-3/4 mx-auto"></div>
        </div>
        {{-- <div class="text-center">
            <p class="font-bold mb-2 uppercase text-[10px] underline">Le Responsable Direction</p>
            <div class="h-24"></div>
            <div class="border-t border-dotted border-slate-400 w-3/4 mx-auto"></div>
        </div> --}}
        <div class="text-center signature-right">
            <p class="font-bold mb-2 uppercase text-[10px] underline">Reçu le .........................</p>
            <div class="h-24">...............................................</div>
            <div class="border-t border-dotted border-slate-400 w-3/4 mx-auto"></div>
        </div>
    </div>

</body>
</html>
