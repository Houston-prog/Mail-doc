import React, { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import PrimaryButton from '@/Components/PrimaryButton';

export default function Report({ auth }) {
    const [params, setParams] = useState({
        date_coter: '',
        direction: '',
    });
    const [pdfUrl, setPdfUrl] = useState(null);

    const handleChange = (e) => {
        setParams({ ...params, [e.target.name]: e.target.value });
    };

    const generateReport = (e) => {
        e.preventDefault();
        // Construction de l'URL avec les paramètres de requête
        const queryString = new URLSearchParams(params).toString();
        setPdfUrl(route('coter.pdf.export') + '?' + queryString);
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 dark:text-gray-200 leading-tight">Bordereau de Transmission</h2>}
        >
            <Head title="Rapport Cotations" />

            <div className="py-6 h-[calc(100vh-100px)]">
                <div className="max-w-9xl mx-auto sm:px-6 lg:px-8 h-full">
                    <div className="flex flex-col md:flex-row gap-6 h-full">

                        {/* Formulaire à gauche (1/4 de l'écran) */}
                        <div className="w-full md:w-1/4 bg-white dark:bg-gray-800 p-6 shadow sm:rounded-lg self-start">
                            <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-4">Filtrer les données</h3>
                            <form onSubmit={generateReport} className="space-y-4">
                                <div>
                                    <InputLabel htmlFor="date_coter" value="Date de cotation" />
                                    <TextInput
                                        id="date_coter"
                                        name="date_coter"
                                        type="date"
                                        className="mt-1 block w-full"
                                        value={params.date_coter}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div>
                                    <InputLabel htmlFor="direction" value="Direction" />
                                    <TextInput
                                        id="direction"
                                        name="direction"
                                        className="mt-1 block w-full"
                                        value={params.direction}
                                        onChange={handleChange}
                                        placeholder="Ex: Informatique"
                                    />
                                </div>

                                <div className="pt-4">
                                    <PrimaryButton className="w-full justify-center">
                                        Générer le Bordereau
                                    </PrimaryButton>
                                </div>
                            </form>
                        </div>

                        {/* Visionneur PDF à droite (3/4 de l'écran) */}
                        <div className="w-full md:w-3/4 bg-white dark:bg-gray-800 shadow sm:rounded-lg overflow-hidden flex items-center justify-center min-h-[500px]">
                            {pdfUrl ? (
                                <iframe
                                    src={pdfUrl}
                                    className="w-full h-full border-none"
                                    title="Rapport PDF"
                                ></iframe>
                            ) : (
                                <div className="text-center p-12">
                                    <div className="text-6xl mb-4">📊</div>
                                    <p className="text-gray-500 dark:text-gray-400">
                                        Remplissez les filtres et cliquez sur le bouton pour générer l'aperçu du document.
                                    </p>
                                </div>
                            )}
                        </div>

                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
