import { Head, Link } from '@inertiajs/react';
import Login from './Auth/Login';

export default function Welcome({ auth, laravelVersion, phpVersion }) {
    const handleImageError = () => {
        document
            .getElementById('screenshot-container')
            ?.classList.add('!hidden');
        document.getElementById('docs-card')?.classList.add('!row-span-1');
        document
            .getElementById('docs-card-content')
            ?.classList.add('!flex-row');
        document.getElementById('background')?.classList.add('!hidden');
    };

    return (
        <>
            <Head title="Welcome" />

            <div className="bg-blue-400 text-black/50 dark:bg-blue-400 dark:text-white/50">
                <Login />
            </div>
        </>
    );
}
