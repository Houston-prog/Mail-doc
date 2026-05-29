<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Bordereau de Transmission</title>
    <style>
        body {
            font-family: 'Arial', sans-serif;
            font-size: 11px;
            color: #333;
            margin: 0;
            padding: 0;
        }
        .header {
            text-align: center;
            margin-bottom: 30px;
            border-bottom: 2px solid #444;
            padding-bottom: 10px;
        }
        .header h1 {
            margin: 0;
            font-size: 18px;
            text-transform: uppercase;
            color: #000;
        }
        .info-section {
            margin-bottom: 20px;
        }
        table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 20px;
        }
        th, td {
            border: 1px solid #ccc;
            padding: 8px;
            text-align: left;
            vertical-align: top;
        }
        th {
            background-color: #f2f2f2;
            font-weight: bold;
            text-transform: uppercase;
            font-size: 10px;
        }
        .text-center { text-align: center; }
    </style>
</head>
<body>
    <div class="header">
        <h1>Bordereau de Transmission des Courriers Cotés</h1>
        <p>Date d'extraction : {{ now()->format('d/m/Y H:i') }}</p>
    </div>

    <div class="info-section">
        @if($date_coter) <strong>Période :</strong> Depuis le {{ \Carbon\Carbon::parse($date_coter)->format('d/m/Y') }} <br> @endif
        @if($direction) <strong>Direction ciblée :</strong> {{ $direction }} @endif
    </div>

    <table>
        <thead>
            <tr>
                <th>Réf. Courrier</th>
                <th>Objet</th>
                <th>Expéditeur / Origine</th>
                <th>Nom & Matricule</th>
                <th>Direction</th>
                <th>Instructions</th>
            </tr>
        </thead>
        <tbody>
            @forelse($cotations as $cotation)
                <tr>
                    <td>{{ $cotation->ref_courrier }}</td>
                    <td>{{ $cotation->objet }}</td>
                    <td>{{ $cotation->origine }}</td>
                    <td>{{ $cotation->nom }}<br><small>{{ $cotation->matricule }}</small></td>
                    <td>{{ $cotation->direction }}</td>
                    <td>{{ $cotation->instructions }}</td>
                </tr>
            @empty
                <tr>
                    <td colspan="6" class="text-center">Aucune donnée disponible pour les critères sélectionnés.</td>
                </tr>
            @endforelse
        </tbody>
    </table>
</body>
</html>
