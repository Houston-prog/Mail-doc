import React from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import TextInput from '@/Components/TextInput';
import { useState, useEffect, useCallback } from 'react';
import EditArriveModal from './EditArriveModal'; // Import the new modal component
import CoterModal from './CoterModal';

export default function Index({ auth, arrives, filters }) {
    const [search, setSearch] = useState(filters.search || '');
    const [nonCote, setNonCote] = useState(filters.non_cote !== 'false'); // true par défaut
    const [showEditModal, setShowEditModal] = useState(false);
    const [editingCourrier, setEditingCourrier] = useState(null);
    const [showCoterModal, setShowCoterModal] = useState(false);
    const [cotatingCourrier, setCotatingCourrier] = useState(null);

    // Debounce pour la recherche et le filtre
    useEffect(() => {
        const timer = setTimeout(() => {
            router.get(route('arrive.index'),
                { search, non_cote: nonCote ? 'true' : 'false' },
                { preserveState: true, replace: true }
            );
        }, 300);
        return () => clearTimeout(timer);
    }, [search, nonCote]);

    const openEditModal = useCallback((courrier) => {
        setEditingCourrier(courrier);
        setShowEditModal(true);
    }, []);

    const closeEditModal = useCallback(() => {
        setShowEditModal(false);
        setEditingCourrier(null);
    }, []);

    const openCoterModal = useCallback((courrier) => {
        setCotatingCourrier(courrier);
        setShowCoterModal(true);
    }, []);

    const closeCoterModal = useCallback(() => {
        setShowCoterModal(false);
        setCotatingCourrier(null);
    }, []);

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
                                    placeholder="Rechercher par objet ou expéditeur..."
                                    className="w-64"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                />

                                <label className="inline-flex items-center cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={nonCote}
                                        onChange={(e) => setNonCote(e.target.checked)}
                                        className="rounded border-gray-300 text-indigo-600 shadow-sm focus:ring-indigo-500"
                                    />
                                    <span className="ml-2 text-sm text-gray-600 dark:text-gray-400 font-medium">
                                        Non cotés uniquement
                                    </span>
                                </label>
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
                                        <th className="px-6 py-3 text-center">Statut</th>
                                        <th className="px-6 py-3 text-center">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {arrives.data && arrives.data.length > 0 ? (
                                        arrives.data.map((item) => (
                                            <tr
                                                key={item.id}
                                                className={`${
                                                    item.est_cote ? 'bg-blue-50 dark:bg-blue-900/20 opacity-75' : 'bg-white dark:bg-gray-800'
                                                } border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-50 transition-colors`}
                                            >
                                                <td className="px-6 py-4">{item.ref_courrier}</td>
                                                {/* <td className="px-6 py-4">{item.ref_dossier}</td> */}
                                                <td className="px-6 py-4">{item.sygesca}</td>
                                                <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">
                                                    <Link href={route('arrive.show', item.id)} className="text-gray-600 hover:underline">{item.objet}</Link>
                                                </td>
                                                <td className="px-6 py-4">{item.expediteur}</td>
                                                <td className="px-6 py-4">{item.date_arriver}</td>
                                                <td className="px-6 py-4">{item.type_courrier}</td>
                                                <td className="px-6 py-4">{item.nom}</td>
                                                <td className="px-6 py-4">{item.matricule}</td>
                                                <td className="px-6 py-4 text-center">
                                                    {item.est_cote ? (
                                                        <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-gray-50 dark:bg-green-500 dark:text-white border border-blue-200 dark:border-blue-800">
                                                            Coté
                                                        </span>
                                                    ) : (
                                                        <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                                                            En attente
                                                        </span>
                                                    )}
                                                </td>
                                                <td className="px-6 py-4 text-center">
                                                    {/* <Link href={route('arrive.show', item.id)} className="text-gray-600 hover:underline mr-2">Voir</Link> */}
                                                    <button onClick={() => openEditModal(item)} className="text-blue-900 hover:underline mr-2">
                                                        Editer
                                                    </button>
                                                    {!item.est_cote && (
                                                        <button onClick={() => openCoterModal(item)} className="text-green-600 hover:underline">
                                                            Coter
                                                        </button>
                                                    )}
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr><td colSpan="6" className="px-6 py-10 text-center">Aucun courrier trouvé.</td></tr>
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

            {/* Edit Modal */}
            <EditArriveModal
                show={showEditModal}
                onClose={closeEditModal}
                courrier={editingCourrier}
            />

            {/* Coter Modal */}
            <CoterModal
                show={showCoterModal}
                onClose={closeCoterModal}
                courrier={cotatingCourrier}
            />
        </AuthenticatedLayout>
    );
}
