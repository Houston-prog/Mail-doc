import React from 'react';
import { useForm, Head } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import PrimaryButton from '@/Components/PrimaryButton';

export default function CreateAp({ auth }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        objet: '',
        date_ap: '',
        montant: '',
        matricule: '',
        nom: '',
        banque: '',
        sygesca: '',
        fichier: null,
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('ap.store'), {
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
                        Ajouter une Autorisation de Paiement
                    </h2>
                </div>
            }
        >
            <Head title="Ajouter AP" />

            <div className="py-12">
                <div className="max-w-4xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white dark:bg-blue-100 overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900 dark:text-gray-900 border-b border-gray-200 dark:border-gray-700">
                            <h3 className="text-lg font-medium">Informations de l'autorisation</h3>
                            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                                Veuillez remplir tous les champs nécessaires pour enregistrer l'autorisation de paiement.
                            </p>
                        </div>

                        <form onSubmit={submit} className="p-6 space-y-6">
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

                                {/* Date AP */}
                                <div>
                                    <InputLabel htmlFor="date_ap" value="Date AP" />
                                    <TextInput
                                        id="date_ap"
                                        type="date"
                                        className="mt-1 block w-full"
                                        value={data.date_ap}
                                        onChange={(e) => setData('date_ap', e.target.value)}
                                        required
                                    />
                                    <InputError message={errors.date_ap} className="mt-2" />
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

                                {/* Banque */}
                                <div>
                                    <InputLabel htmlFor="banque" value="Banque" />
                                    <TextInput
                                        id="banque"
                                        className="mt-1 block w-full"
                                        value={data.banque}
                                        onChange={(e) => setData('banque', e.target.value)}
                                    />
                                    <InputError message={errors.banque} className="mt-2" />
                                </div>

                                {/* SYGESCA */}
                                <div>
                                    <InputLabel htmlFor="sygesca" value="SYGESCA" />
                                    <TextInput
                                        id="sygesca"
                                        className="mt-1 block w-full"
                                        value={data.sygesca}
                                        onChange={(e) => setData('sygesca', e.target.value)}
                                    />
                                    <InputError message={errors.sygesca} className="mt-2" />
                                </div>

                                {/* Montant */}
                                <div>
                                    <InputLabel htmlFor="montant" value="Montant" />
                                    <TextInput
                                        id="montant"
                                        className="mt-1 block w-full"
                                        value={data.montant}
                                        onChange={(e) => setData('montant', e.target.value)}
                                    />
                                    <InputError message={errors.montant} className="mt-2" />
                                </div>

                                {/* Fichier */}
                                <div className="md:col-span-2">
                                    <InputLabel value="Importer le document (PDF, Image...)" />
                                    <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 dark:border-gray-700 border-dashed rounded-md">
                                        <div className="space-y-1 text-center">
                                            <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                                                <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                            <div className="flex text-sm text-gray-600 dark:text-gray-400">
                                                <label className="relative cursor-pointer bg-white dark:bg-blue-100 rounded-md font-medium text-indigo-600 hover:text-indigo-500 focus-within:outline-none">
                                                    <span>{data.fichier ? "Changer le fichier" : "Télécharger un fichier"}</span>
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
                                    <InputError message={errors.fichier} className="mt-2" />
                                </div>
                            </div>

                            <div className="flex items-center justify-end mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
                                <PrimaryButton disabled={processing}>
                                    Enregistrer l'autorisation
                                </PrimaryButton>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
