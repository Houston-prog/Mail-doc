import React from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import TextInput from '@/Components/TextInput';
import { useState, useEffect, useCallback } from 'react';

export default function Index({ auth, arrives, filters }) {
    const [search, setSearch] = useState(filters.search || '');
    const [nonCote, setNonCote] = useState(filters.non_cote !== 'false'); // true par défaut

    // Debounce pour la recherche et le filtre
    useEffect(() => {
        const timer = setTimeout(() => {
            router.get(route('coter.index'),
                { search, non_cote: nonCote ? 'true' : 'false' },
                { preserveState: true, replace: true }
            );
        }, 300);
        return () => clearTimeout(timer);
    }, [search, nonCote]);

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 dark:text-gray-200 leading-tight">Liste des Courriers Arrivés</h2>}
        >
            <Head title="Courriers Arrivés" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white dark:bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">

                        <div className="flex justify-between items-center mb-6">
                            <div className="flex items-center space-x-4 w-1/2">
                                <TextInput
                                    placeholder="Rechercher par nom ou matricule..."
                                    className="w-64"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                />
                            </div>
                            <Link
                                href={route('courriers.arrive.create')}
                                className="px-4 py-2 bg-blue-300 text-white rounded-md hover:bg-indigo-700 transition"
                            >
                                + Nouveau Courrier
                            </Link>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-sm text-left text-gray-500 dark:text-gray-900">
                                <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                                    <tr>
                                        <th className="px-6 py-3">Ref Courrier</th>
                                        {/* <th className="px-6 py-3">Ref Dossier</th> */}
                                        <th className="px-6 py-3">SYGESCA</th>
                                        <th className="px-6 py-3">Objet</th>
                                        <th className="px-6 py-3">Expéditeur</th>
                                        <th className="px-6 py-3">Date</th>
                                        <th className="px-6 py-3">Type</th>
                                        <th className="px-6 py-3">Nom</th>
                                        <th className="px-6 py-3">Matricule</th>
                                        <th className="px-6 py-3">Service</th>
                                        <th className="px-6 py-3">Instructions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {arrives.data && arrives.data.length > 0 ? (
                                        arrives.data.map((item) => (
                                            <tr
                                                key={item.id}
                                                className="bg-white dark:bg-gray-100 hover:bg-gray-50 dark:hover:bg-gray-50 transition-colors"
                                            >
                                                <td className="px-6 py-4">{item.ref_courrier}</td>
                                                {/* <td className="px-6 py-4">{item.ref_dossier}</td> */}
                                                <td className="px-6 py-4">{item.sygesca}</td>
                                                <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">
                                                    {item.objet}
                                                </td>
                                                <td className="px-6 py-4">{item.expediteur}</td>
                                                <td className="px-6 py-4">{item.date_arriver}</td>
                                                <td className="px-6 py-4">{item.type_courrier}</td>
                                                <td className="px-6 py-4">{item.nom}</td>
                                                <td className="px-6 py-4">{item.matricule}</td>
                                                <td className="px-6 py-4">{item.direction}</td>
                                                <td className="px-6 py-4">{item.instructions}</td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr><td colSpan="7" className="px-6 py-10 text-center">Aucun courrier trouvé.</td></tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination simplifiée */}
                        {arrives.links && (
                            <div className="mt-6 flex justify-center">
                                <nav className="inline-flex rounded-md shadow-sm">
                                    {arrives.links.map((link, k) => (
                                        <Link
                                            key={k}
                                            href={link.url || '#'}
                                            dangerouslySetInnerHTML={{ __html: link.label }}
                                            className={`px-4 py-2 border text-sm font-medium ${
                                                link.active
                                                    ? 'z-10 bg-indigo-50 border-indigo-500 text-indigo-600'
                                                    : 'bg-white border-gray-300 text-gray-500 hover:bg-gray-50'
                                            } ${!link.url ? 'opacity-50 cursor-not-allowed' : ''} ${
                                                k === 0 ? 'rounded-l-md' : ''
                                            } ${
                                                k === arrives.links.length - 1 ? 'rounded-r-md' : ''
                                            }`}
                                        />
                                    ))}
                                </nav>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
