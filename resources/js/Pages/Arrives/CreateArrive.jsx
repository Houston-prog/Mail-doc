import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, usePage } from '@inertiajs/react';

export default function CreateArrive({ auth }) {
    const { flash } = usePage().props;
    const { data, setData, post, processing, errors, reset } = useForm({
        objet: '',
        expediteur: '',
        date_arriver: '',
        type_courrier: '',
        pieces: '',
        matricule: '',
        nom: '',
        origine: '',
        sygesca: '',
        fichier: null,
    });

    const submit = (e) => {
        e.preventDefault();
        // Remplacez 'courriers.arrivee.store' par votre route réelle
        post(route('courriers.arrive.store'), { // Utilisation temporaire de dashboard pour l'exemple
            onSuccess: () => reset(),
            forceFormData: true, // Requis pour l'envoi de fichiers
        });
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex items-center gap-2">
                    <span className="text-2xl">📤</span>
                    <h2 className="font-semibold text-xl text-gray-800 dark:text-gray-200 leading-tight">
                        Enregistrer un nouveau courrier arrivé
                    </h2>
                </div>
            }
        >
            <Head title="Ajouter un courrier arrivé" />

            <div className="py-12">
                <div className="max-w-4xl mx-auto sm:px-6 lg:px-8">
                    {/* Affichage du message de succès */}
                    {flash.success && (
                        <div className="mb-4 p-4 bg-green-100 border-l-4 border-green-500 text-green-700 shadow-sm rounded-r">
                            <div className="flex items-center">
                                <span className="mr-2">✅</span>
                                {flash.success}
                            </div>
                        </div>
                    )}

                    <div className="bg-white dark:bg-blue-100 overflow-hidden shadow-sm sm:rounded-lg p-8">
                        <div className="mb-6 border-b border-gray-200 dark:border-gray-700 pb-4">
                            <p className="text-gray-500 dark:text-gray-400">Remplissez les informations ci-dessous pour archiver le document.</p>
                        </div>

                        <form onSubmit={submit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Objet */}
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-500">Objet du courrier</label>
                                    <input
                                        type="text"
                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:bg-gray-100 dark:border-gray-700 dark:text-gray-500"
                                        value={data.objet}
                                        onChange={e => setData('objet', e.target.value)}
                                    />
                                    {errors.objet && <div className="text-red-500 text-xs mt-1">{errors.objet}</div>}
                                </div>

                                {/* Expediteur */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-500">Expéditeur</label>
                                    <input
                                        type="text"
                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:bg-gray-100 dark:border-gray-700 dark:text-gray-500"
                                        value={data.expediteur}
                                        onChange={e => setData('expediteur', e.target.value)}
                                    />
                                </div>

                                {/* Date Arrivée */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-500">Date d'arrivée</label>
                                    <input
                                        type="date"
                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:bg-gray-100 dark:border-gray-700 dark:text-gray-500"
                                        value={data.date_arriver}
                                        onChange={e => setData('date_arriver', e.target.value)}
                                    />
                                </div>

                                {/* Type du courrier */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-500">Type du courrier</label>
                                    <select
                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:bg-gray-100 dark:border-gray-700 dark:text-gray-500"
                                        value={data.type_courrier}
                                        onChange={e => setData('type_courrier', e.target.value)}
                                    >
                                        <option value="">Sélectionner un type</option>
                                        <option value="Administratif">Administratif</option>
                                        <option value="Personnel">Personnel</option>
                                        <option value="Facture">Facture</option>
                                        <option value="Autre">Autre</option>
                                    </select>
                                </div>

                                {/* Origine */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-500">Origine</label>
                                    <input
                                        type="text"
                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:bg-gray-100 dark:border-gray-700 dark:text-gray-500"
                                        value={data.origine}
                                        onChange={e => setData('origine', e.target.value)}
                                    />
                                </div>

                                {/* Matricule */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-500">Matricule</label>
                                    <input
                                        type="text"
                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:bg-gray-100 dark:border-gray-700 dark:text-gray-500"
                                        value={data.matricule}
                                        onChange={e => setData('matricule', e.target.value)}
                                    />
                                </div>

                                {/* Nom et Prénom */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-500">Nom et Prénom</label>
                                    <input
                                        type="text"
                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:bg-gray-100 dark:border-gray-700 dark:text-gray-500"
                                        value={data.nom}
                                        onChange={e => setData('nom', e.target.value)}
                                    />
                                </div>

                                {/* SYGESCA */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-500">SYGESCA</label>
                                    <input
                                        type="text"
                                        placeholder="Référence SYGESCA"
                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:bg-gray-100 dark:border-gray-700 dark:text-gray-500"
                                        value={data.sygesca}
                                        onChange={e => setData('sygesca', e.target.value)}
                                    />
                                </div>

                                {/* Pièces jointes (Texte descriptif) */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-500">Pièces jointes (Note)</label>
                                    <input
                                        type="text"
                                        placeholder="Ex: 3 photos, 1 RIB..."
                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:bg-gray-100 dark:border-gray-700 dark:text-gray-500"
                                        value={data.pieces}
                                        onChange={e => setData('pieces', e.target.value)}
                                    />
                                </div>

                                {/* Fichier (Upload) */}
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-500">Importer le document (PDF, Image...)</label>
                                    <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 dark:border-gray-700 border-dashed rounded-md">
                                        <div className="space-y-1 text-center">
                                            <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                                                <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                            <div className="flex text-sm text-gray-600 dark:text-gray-400">
                                                <label className="relative cursor-pointer bg-white dark:bg-blue-100 rounded-md font-medium text-indigo-600 hover:text-indigo-500 focus-within:outline-none">
                                                    <span>Télécharger un fichier</span>
                                                    <input
                                                        type="file"
                                                        className="sr-only"
                                                        onChange={e => setData('fichier', e.target.files[0])}
                                                    />
                                                </label>
                                            </div>
                                            <p className="text-xs text-gray-500">{data.fichier ? data.fichier.name : "PNG, JPG, PDF jusqu'à 10MB"}</p>
                                        </div>
                                    </div>
                                    {errors.fichier && <div className="text-red-500 text-xs mt-1">{errors.fichier}</div>}
                                </div>
                            </div>

                            <div className="flex justify-end pt-4">
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="inline-flex justify-center py-2 px-6 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 transition"
                                >
                                    {processing ? 'Enregistrement...' : 'Enregistrer le courrier'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
