import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';

export default function CreateDepart({ auth }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        objet: '',
        date_depart: '',
        nom: '',
        matricule: '',
        destinataire: '',
        type_courrier: '',
        sygesca: '',
        fichier: null,
    });

    const submit = (e) => {
        e.preventDefault();
        // Note: Assurez-vous d'avoir défini cette route dans vos fichiers web.php
        post(route('departs.store'), {
            forceFormData: true,
            onSuccess: () => reset(),
        });
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex items-center gap-2">
                    <span className="text-2xl">📤</span>
                    <h2 className="font-semibold text-xl text-gray-800 dark:text-gray-200 leading-tight">
                        Ajouter un Courrier Départ
                    </h2>
                </div>
            }
        >
            <Head title="Ajouter Courrier Départ" />

            <div className="py-12">
                <div className="max-w-4xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white dark:bg-blue-100 overflow-hidden shadow sm:rounded-lg border border-gray-100 dark:border-gray-700">
                        <div className="p-6 text-gray-900 dark:text-gray-100">
                            <div className="mb-8 border-b border-gray-100 dark:border-gray-700 pb-4">
                                <p className="text-gray-500 dark:text-gray-400">Veuillez renseigner les détails du courrier sortant pour l'archivage numérique.</p>
                            </div>
                            <form onSubmit={submit} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {/* Objet */}
                                    <div className="md:col-span-2">
                                        <InputLabel htmlFor="objet" value="Objet" />
                                        <TextInput
                                            id="objet"
                                            className="mt-1 block w-full"
                                            value={data.objet}
                                            onChange={(e) => setData('objet', e.target.value)}
                                            required
                                        />
                                        <InputError message={errors.objet} className="mt-2" />
                                    </div>

                                    {/* Date Départ */}
                                    <div>
                                        <InputLabel htmlFor="date_depart" value="Date de départ" />
                                        <TextInput
                                            id="date_depart"
                                            type="date"
                                            className="mt-1 block w-full"
                                            value={data.date_depart}
                                            onChange={(e) => setData('date_depart', e.target.value)}
                                            required
                                        />
                                        <InputError message={errors.date_depart} className="mt-2" />
                                    </div>

                                    {/* Nom et Prénom */}
                                    <div>
                                        <InputLabel htmlFor="nom" value="Nom et Prénom" />
                                        <TextInput
                                            id="nom"
                                            className="mt-1 block w-full"
                                            value={data.nom}
                                            onChange={(e) => setData('nom', e.target.value)}
                                        />
                                        <InputError message={errors.nom} className="mt-2" />
                                    </div>

                                    {/* Matricule */}
                                    <div>
                                        <InputLabel htmlFor="matricule" value="Matricule" />
                                        <TextInput
                                            id="matricule"
                                            className="mt-1 block w-full"
                                            value={data.matricule}
                                            onChange={(e) => setData('matricule', e.target.value)}
                                        />
                                        <InputError message={errors.matricule} className="mt-2" />
                                    </div>

                                    {/* Destinataire */}
                                    <div>
                                        <InputLabel htmlFor="destinataire" value="Destinataire" />
                                        <TextInput
                                            id="destinataire"
                                            type="text"
                                            className="mt-1 block w-full"
                                            value={data.destinataire}
                                            onChange={(e) => setData('destinataire', e.target.value)}
                                        />
                                        <InputError message={errors.destinataire} className="mt-2" />
                                    </div>

                                    {/* Type du courrier */}
                                    <div className="md:col-span-2">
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

                                    {/* Fichier (Upload) */}
                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Importer le document (PDF, Image...)</label>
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

                                <div className="flex items-center justify-end mt-4">
                                    <PrimaryButton className="ml-4" disabled={processing}>
                                        💾 Enregistrer le courrier départ
                                    </PrimaryButton>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
