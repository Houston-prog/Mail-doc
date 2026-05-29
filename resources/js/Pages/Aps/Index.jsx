import React from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import TextInput from '@/Components/TextInput';
import { useState, useEffect } from 'react';

export default function Index({ auth, aps, filters = {} }) {
    const [search, setSearch] = useState(filters.search || '');

    // Debounce pour la recherche
    useEffect(() => {
        // Empêche le déclenchement au chargement initial si la valeur n'a pas changé
        if (search === (filters.search || '')) return;

        const timer = setTimeout(() => {
            router.get(route('ap.show'), { search }, {
                preserveState: true,
                replace: true
            });
        }, 300);
        return () => clearTimeout(timer);
    }, [search]);

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 dark:text-gray-200 leading-tight">Liste des AP</h2>}
        >
            <Head title="Liste des AP" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white dark:bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">

                        <div className="flex justify-between items-center mb-6">
                            <div className="w-1/3">
                                <TextInput
                                    placeholder="Rechercher par objet ou expéditeur..."
                                    className="w-full"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                />
                            </div>
                            <Link
                                href={route('ap.create')}
                                className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition"
                            >
                                + Nouveau AP
                            </Link>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-sm text-left text-gray-500 dark:text-gray-900">
                                <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                                    <tr>
                                        <th className="px-6 py-3">Ref Courrier</th>
                                        <th className="px-6 py-3">Objet</th>
                                        <th className="px-6 py-3">Date</th>
                                        <th className="px-6 py-3">Nom / Prénom</th>
                                        <th className="px-6 py-3">Matricule</th>
                                        <th className="px-6 py-3">Banque</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {aps.data && aps.data.length > 0 ? (
                                        aps.data.map((item) => (
                                            <tr key={item.id} className="bg-white dark:bg-gray-100 hover:bg-gray-50 dark:hover:bg-gray-50 transition-colors">
                                                <td className="px-6 py-4">{item.ref_courrier}</td>
                                                <td className="px-6 py-4">{item.objet}</td>
                                                <td className="px-6 py-4">{item.date_ap}</td>
                                                <td className="px-6 py-4">{item.nom}</td>
                                                <td className="px-6 py-4">{item.matricule}</td>
                                                <td className="px-6 py-4">{item.banque}</td>
                                                {/* <td className="px-6 py-4 text-right">
                                                    <Link href="#" className="text-indigo-600 hover:underline mr-3">Voir</Link>
                                                    <Link href="#" className="text-yellow-600 hover:underline">Modifier</Link>
                                                </td> */}
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="5" className="px-6 py-10 text-center">
                                                Aucun courrier trouvé.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination simplifiée */}
                        {aps.links && (
                            <div className="mt-6 flex justify-center">
                                <nav className="inline-flex rounded-md shadow-sm">
                                    {aps.links.map((link, k) => (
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
                                                k === aps.links.length - 1 ? 'rounded-r-md' : ''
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
