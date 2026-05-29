import React, { useState, useEffect, useRef } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';

export default function Index({ auth, departs, filters = {} }) {
    const [search, setSearch] = useState(filters.search || '');
    const prevSearchRef = useRef(search);

    useEffect(() => {
        if (prevSearchRef.current !== search) {
            router.get(route('departs.index'), { search }, {
                preserveState: true,
                replace: true,
            });
            prevSearchRef.current = search;
        }
    }, [search]);

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Liste des Courriers Départs</h2>}
        >
            <Head title="Courriers Départs" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                        <div className="flex justify-between mb-6">
                            <input
                                type="text"
                                placeholder="Rechercher un courrier..."
                                className="border-gray-300 rounded-md shadow-sm focus:border-indigo-500 focus:ring-indigo-500 w-1/3"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                            <Link
                                href={route('departs.create')}
                                className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700"
                            >
                                Nouveau Courrier Départ
                            </Link>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-sm text-left text-gray-500 dark:text-gray-900">
                                <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ref. Courrier</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Objet</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type Courrier</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date Départ</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nom / Prénom</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Matricule</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Destinataire</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {departs.data && departs.data.length > 0 ? (
                                        departs.data.map((depart) => (
                                            <tr key={depart.id} className="bg-white dark:bg-gray-100 hover:bg-gray-50 dark:hover:bg-gray-50 transition-colors">
                                                <td className="px-6 py-4">{depart.ref_courrier}</td>
                                                <td className="px-6 py-4">{depart.objet}</td>
                                                <td className="px-6 py-4">{depart.type_courrier}</td>
                                                <td className="px-6 py-4">{depart.date_depart}</td>
                                                <td className="px-6 py-4">{depart.nom}</td>
                                                <td className="px-6 py-4">{depart.matricule}</td>
                                                <td className="px-6 py-4">{depart.destinataire}</td>
                                                {/* <td className="px-6 py-4">
                                                    <a href={`/storage/${depart.fichier_path}`} target="_blank" className="text-indigo-600 hover:underline">Voir PDF</a>
                                                </td> */}
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="7" className="px-6 py-4 text-center text-gray-500">Aucun courrier trouvé.</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination simple */}
                        {departs.links && (
                            <div className="mt-6 flex justify-center">
                                {departs.links.map((link, index) => (
                                    link.url ? (
                                        <Link
                                            key={index}
                                            href={link.url}
                                            className={`mx-1 px-3 py-1 border rounded ${
                                                link.active ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700'
                                            }`}
                                            dangerouslySetInnerHTML={{ __html: link.label }}
                                        />
                                    ) : (
                                        <span
                                            key={index}
                                            className="mx-1 px-3 py-1 border rounded bg-white text-gray-700 opacity-50 cursor-not-allowed"
                                            dangerouslySetInnerHTML={{ __html: link.label }}
                                        />
                                    )
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
