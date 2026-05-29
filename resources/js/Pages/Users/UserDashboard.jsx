import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function UserDashboard({ auth, stats, chartData }) {
    // Navigation items definition
    const allNavigationItems = [
        { name: 'Statistiques (Admin)', href: route('dashboard'), icon: '📊', current: true, roles: ['admin'] },
        {
            name: 'Courriers Arrivés',
            children: [
                { name: 'Ajouter un courrier', href: '#' },
                { name: 'Liste des arrivés', href: '#' },
            ],
            roles: ['admin', 'user']
        },
        {
            name: 'Courriers Départs',
            children: [
                { name: 'Ajouter un courrier', href: '#' },
                { name: 'Liste des départs', href: '#' },
            ],
            roles: ['admin', 'user']
        },
        {
            name: 'Gestion AP',
            children: [
                { name: 'Ajouter un AP', href: '#' },
                { name: 'Liste des AP', href: '#' },
            ],
            roles: ['admin', 'user']
        },
        { name: 'Courriers Cotés', href: '#', icon: '📝', roles: ['admin', 'user'] },
        {
            name: 'Utilisateurs',
            children: [
                { name: 'Nouveau compte', href: '#' },
                { name: 'Liste des comptes', href: '#' },
            ],
            roles: ['admin']
        },
    ];

    const userRole = auth.user?.role;

    const navigation = allNavigationItems.filter(item => {
        if (!item.roles) {
            return true; // If no roles are specified, the item is visible to everyone
        }
        return item.roles.includes(userRole);
    });

    return (
        <AuthenticatedLayout
            user={auth.user}
        >
            <Head title="Dashboard" />

            <div className="flex h-screen bg-gray-100 dark:bg-gray-900 overflow-hidden">
                {/* Sidebar Aside */}
                <aside className="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col">
                    <div className="p-6">
                        <span className="text-lg font-bold text-indigo-600 dark:text-indigo-400">MAIL-DOC Manager</span>
                    </div>
                    <nav className="flex-1 px-4 space-y-2 overflow-y-auto">
                        {navigation.map((item) => (
                            <div key={item.name}>
                                {item.children ? (
                                    <div className="space-y-1">
                                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-3 mt-4 mb-2">
                                            {item.name}
                                        </p>
                                        {item.children.map((child) => (
                                            <Link
                                                key={child.name}
                                                href={child.href}
                                                className="block px-3 py-2 text-sm text-gray-600 dark:text-gray-300 hover:bg-indigo-50 dark:hover:bg-gray-700 hover:text-indigo-600 dark:hover:text-white rounded-md transition"
                                            >
                                                {child.name}
                                            </Link>
                                        ))}
                                    </div>
                                ) : (
                                    <Link
                                        href={item.href}
                                        className={`flex items-center px-3 py-2 text-sm font-medium rounded-md transition mt-2 ${
                                            item.current
                                            ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900 dark:text-indigo-200'
                                            : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
                                        }`}
                                    >
                                        <span className="mr-3">{item.icon}</span>
                                        {item.name}
                                    </Link>
                                )}
                            </div>
                        ))}
                    </nav>

                    {/* User Profile & Logout Section */}
                    <div className="p-4 border-t border-gray-200 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50">
                        <div className="flex items-center mb-4 px-3">
                            <div className="flex-shrink-0">
                                <div className="h-9 w-9 rounded-full bg-indigo-600 flex items-center justify-center text-white text-sm font-bold shadow-sm">
                                    {auth.user?.name?.charAt(0) || 'U'}
                                </div>
                            </div>
                            <div className="ml-3 min-w-0 flex-1">
                                <div className="flex items-center justify-between">
                                    <p className="text-sm font-semibold text-gray-700 dark:text-gray-200 truncate">
                                        {auth.user?.name}
                                    </p>
                                    <button className="relative p-1 text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors focus:outline-none" title="Notifications">
                                        <span className="text-base">🔔</span>
                                        <span className="absolute top-0 right-0 block h-2.5 w-2.5 rounded-full bg-red-600 ring-2 ring-white dark:ring-gray-800" aria-hidden="true"></span>
                                    </button>
                                </div>
                                <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                                    {auth.user?.email || 'N/A'}
                                </p>
                            </div>
                        </div>
                        <Link
                            href={route('logout')}
                            method="post"
                            as="button"
                            className="w-full flex items-center px-3 py-2 text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-md transition duration-150"
                        >
                            <span className="mr-3 text-lg">🚪</span>
                            Déconnexion
                        </Link>
                    </div>
                </aside>

                {/* Main Content Area */}
                <main className="flex-1 overflow-y-auto p-8">
                    <div className="max-w-7xl mx-auto">
                        {/* Header Statistics */}
                        <div className="mb-8">
                            <h3 className="text-2xl font-bold text-gray-800 dark:text-white">Statistiques Globales</h3>
                            <p className="text-gray-500 dark:text-gray-400">Bienvenue, {auth.user?.name || 'Utilisateur'}. Voici un aperçu de l'activité.</p>
                        </div>

                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8">
                            {stats.map((stat) => (
                                <div
                                    key={stat.name}
                                    className="bg-white dark:bg-gray-800 overflow-hidden shadow rounded-lg border border-gray-100 dark:border-gray-700"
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
                                                            stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'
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
                        <div className="bg-white dark:bg-gray-800 shadow sm:rounded-lg border border-gray-100 dark:border-gray-700">
                            <div className="px-4 py-5 sm:p-6">
                                <h3 className="text-lg leading-6 font-medium text-gray-900 dark:text-white">
                                    Flux de travail récent
                                </h3>
                                <div className="mt-5">
                                    <div className="h-80 w-full">
                                        <ResponsiveContainer width="100%" height="100%">
                                            <BarChart data={chartData}>
                                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#374151" opacity={0.1} />
                                                <XAxis dataKey="day" stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                                                <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                                                <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                                                <Legend />
                                                <Bar dataKey="arrivés" fill="#4f46e5" radius={[4, 4, 0, 0]} barSize={20} />
                                                <Bar dataKey="départs" fill="#10b981" radius={[4, 4, 0, 0]} barSize={20} />
                                            </BarChart>
                                        </ResponsiveContainer>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </AuthenticatedLayout>
    );
}
