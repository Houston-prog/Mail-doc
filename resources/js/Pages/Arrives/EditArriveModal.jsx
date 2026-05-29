import React, { useEffect } from 'react';
import { useForm } from '@inertiajs/react';
import Modal from '@/Components/Modal'; // Assuming you have a Modal component

export default function EditArriveModal({ show, onClose, courrier }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        objet: '',
        expediteur: '',
        date_arrivee: '',
        type_courrier: '',
        pieces_jointes: '',
        matricule: '',
        nom_prenom: '',
        origine: '',
        sygesca: '',
        fichier: null, // File input cannot be pre-filled for security reasons.
        _method: 'put', // Important for Laravel PUT/PATCH requests
    });

    useEffect(() => {
        if (courrier) {
            setData({
                objet: courrier.objet || '',
                expediteur: courrier.expediteur || '',
                date_arriver: courrier.date_arriver || '',
                type_courrier: courrier.type_courrier || '',
                pieces: courrier.pieces || '',
                matricule: courrier.matricule || '',
                nom: courrier.nom || '',
                origine: courrier.origine || '',
                sygesca: courrier.sygesca || '',
                fichier: null, // Reset file input
                _method: 'put',
            });
        } else {
            reset();
        }
    }, [courrier]);

    const submit = (e) => {
        e.preventDefault();
        // Assuming you have a route like 'courriers.arrive.update'
        // and it expects the ID as a parameter.
        post(route('arrive.update', courrier.id), {
            onSuccess: () => {
                onClose();
                reset();
            },
            onError: (err) => console.error(err),
            forceFormData: true, // Required for file uploads
        });
    };

    return (
        <Modal show={show} onClose={onClose}>
            <div className="p-6">
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
                    Modifier le courrier arrivé
                </h2>
                <form onSubmit={submit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Objet */}
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Objet du courrier</label>
                            <input
                                type="text"
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:bg-gray-900 dark:border-gray-700 dark:text-white"
                                value={data.objet}
                                onChange={e => setData('objet', e.target.value)}
                            />
                            {errors.objet && <div className="text-red-500 text-xs mt-1">{errors.objet}</div>}
                        </div>

                        {/* Expediteur */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Expéditeur</label>
                            <input
                                type="text"
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:bg-gray-900 dark:border-gray-700 dark:text-white"
                                value={data.expediteur}
                                onChange={e => setData('expediteur', e.target.value)}
                            />
                            {errors.expediteur && <div className="text-red-500 text-xs mt-1">{errors.expediteur}</div>}
                        </div>

                        {/* Date Arrivée */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Date d'arrivée</label>
                            <input
                                type="date"
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:bg-gray-900 dark:border-gray-700 dark:text-white"
                                value={data.date_arriver}
                                onChange={e => setData('date_arriver', e.target.value)}
                            />
                            {errors.date_arriver && <div className="text-red-500 text-xs mt-1">{errors.date_arriver}</div>}
                        </div>

                        {/* Type du courrier */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Type du courrier</label>
                            <select
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:bg-gray-900 dark:border-gray-700 dark:text-white"
                                value={data.type_courrier}
                                onChange={e => setData('type_courrier', e.target.value)}
                            >
                                <option value="">Sélectionner un type</option>
                                <option value="Administratif">Administratif</option>
                                <option value="Personnel">Personnel</option>
                                <option value="Facture">Facture</option>
                                <option value="Autre">Autre</option>
                            </select>
                            {errors.type_courrier && <div className="text-red-500 text-xs mt-1">{errors.type_courrier}</div>}
                        </div>

                        {/* Origine */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Origine</label>
                            <input
                                type="text"
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:bg-gray-900 dark:border-gray-700 dark:text-white"
                                value={data.origine}
                                onChange={e => setData('origine', e.target.value)}
                            />
                            {errors.origine && <div className="text-red-500 text-xs mt-1">{errors.origine}</div>}
                        </div>

                        {/* Matricule */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Matricule</label>
                            <input
                                type="text"
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:bg-gray-900 dark:border-gray-700 dark:text-white"
                                value={data.matricule}
                                onChange={e => setData('matricule', e.target.value)}
                            />
                            {errors.matricule && <div className="text-red-500 text-xs mt-1">{errors.matricule}</div>}
                        </div>

                        {/* Nom et Prénom */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Nom et Prénom</label>
                            <input
                                type="text"
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:bg-gray-900 dark:border-gray-700 dark:text-white"
                                value={data.nom}
                                onChange={e => setData('nom', e.target.value)}
                            />
                            {errors.nom && <div className="text-red-500 text-xs mt-1">{errors.nom}</div>}
                        </div>

                        {/* SYGESCA */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">SYGESCA</label>
                            <input
                                type="text"
                                placeholder="Référence SYGESCA"
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:bg-gray-900 dark:border-gray-700 dark:text-white"
                                value={data.sygesca}
                                onChange={e => setData('sygesca', e.target.value)}
                            />
                            {errors.sygesca && <div className="text-red-500 text-xs mt-1">{errors.sygesca}</div>}
                        </div>

                        {/* Pièces jointes (Texte descriptif) */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Pièces jointes (Note)</label>
                            <input
                                type="text"
                                placeholder="Ex: 3 photos, 1 RIB..."
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:bg-gray-900 dark:border-gray-700 dark:text-white"
                                value={data.pieces}
                                onChange={e => setData('pieces', e.target.value)}
                            />
                            {errors.pieces && <div className="text-red-500 text-xs mt-1">{errors.pieces}</div>}
                        </div>

                        {/* Fichier (Upload) - Simplified for update, user re-uploads if needed */}
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Importer un nouveau document (PDF, Image...)</label>
                            <input
                                type="file"
                                className="mt-1 block w-full text-sm text-gray-500
                                           file:mr-4 file:py-2 file:px-4
                                           file:rounded-md file:border-0
                                           file:text-sm file:font-semibold
                                           file:bg-indigo-50 file:text-indigo-700
                                           hover:file:bg-indigo-100"
                                onChange={e => setData('fichier', e.target.files[0])}
                            />
                            {errors.fichier && <div className="text-red-500 text-xs mt-1">{errors.fichier}</div>}
                            {courrier && courrier.fichier_path && (
                                <p className="text-xs text-gray-500 mt-1">Fichier actuel: <a href={`/storage/${courrier.fichier_path}`} target="_blank" className="text-indigo-600 hover:underline">Voir</a></p>
                            )}
                        </div>
                    </div>

                    <div className="flex justify-end pt-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="mr-4 px-6 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition"
                        >
                            Annuler
                        </button>
                        <button
                            type="submit"
                            disabled={processing}
                            className="inline-flex justify-center py-2 px-6 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 transition"
                        >
                            {processing ? 'Mise à jour...' : 'Mettre à jour'}
                        </button>
                    </div>
                </form>
            </div>
        </Modal>
    );
}
