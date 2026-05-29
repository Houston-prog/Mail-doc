import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

export default function Dashboard({ auth, statsData, chartData }) {

    return (
        <AuthenticatedLayout
            user={auth.user}
        >
            <Head title="Dashboard" />

            <div className="py-12 px-4 sm:px-6 lg:px-8">
                    <div className="max-w-7xl mx-auto">
                        {/* Header Statistics */}
                        <div className="mb-8">
                            <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-800">Statistiques Globales</h3>
                        <p className="text-gray-500 dark:text-gray-400">Bienvenue, {auth.user?.name || 'Utilisateur'}. Voici un aperçu de l'activité.</p>
                        </div>

                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8">
                            {statsData?.map((stat) => (
                                <div
                                    key={stat.name}
                                    className="bg-white dark:bg-blue-100 overflow-hidden shadow rounded-lg border border-blue-100 dark:border-blue-700"
                                >
                                    <div className="p-5">
                                        <div className="flex items-center">
                                            <div className="flex-shrink-0 text-2xl">
                                                {stat.icon}
                                            </div>
                                            <div className="ml-5 w-0 flex-1">
                                                <dl>
                                                    <dt className="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">
                                                        {stat.name}
                                                    </dt>
                                                    <dd className="flex items-baseline">
                                                        <div className="text-2xl font-semibold text-gray-900 dark:text-white">
                                                            {stat.value}
                                                        </div>
                                                        <div className={`ml-2 flex items-baseline text-sm font-semibold ${
                                                            stat.change?.startsWith('+') ? 'text-green-600' : 'text-red-600'
                                                        }`}>
                                                            {stat.change}
                                                        </div>
                                                    </dd>
                                                </dl>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Dynamic Content Placeholder */}
                        <div className="bg-white dark:bg-blue-100 shadow sm:rounded-lg border border-blue-100 dark:border-blue-700">
                            <div className="px-4 py-5 sm:p-6">
                                <h3 className="text-lg leading-6 font-medium text-gray-900 dark:text-gray-400">
                                    Flux de travail récent
                                </h3>
                                <div className="mt-5">
                                    <div className="h-80 border-4 border-dashed border-gray-200 dark:border-blue-800 rounded-lg flex items-center justify-center">
                                        <span className="text-gray-500 dark:text-gray-400">Contenu du flux de travail à venir</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
            </div>
        </AuthenticatedLayout>
    );
}
