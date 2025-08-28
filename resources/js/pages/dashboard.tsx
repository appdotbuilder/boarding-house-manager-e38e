import { AppShell } from '@/components/app-shell';
import { Head, Link, usePage } from '@inertiajs/react';
import { type SharedData } from '@/types';

interface Props extends SharedData {
    [key: string]: unknown;
}

export default function Dashboard() {
    const { auth } = usePage<Props>().props;
    const user = auth.user;

    if (!user) {
        return null;
    }

    return (
        <AppShell>
            <Head title="Dashboard" />
            
            <div className="space-y-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                        Welcome back, {user.name}! 👋
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400">
                        {user.role === 'admin' 
                            ? 'Manage your boarding house operations from here'
                            : 'Find and book your perfect room'
                        }
                    </p>
                </div>

                {user.role === 'admin' ? (
                    // Admin Dashboard
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <Link
                            href={route('admin.dashboard')}
                            className="block p-6 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/40 transition-colors"
                        >
                            <div className="flex items-center space-x-3">
                                <span className="text-3xl">🏛️</span>
                                <div>
                                    <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100">
                                        Admin Dashboard
                                    </h3>
                                    <p className="text-blue-700 dark:text-blue-200">
                                        View stats and analytics
                                    </p>
                                </div>
                            </div>
                        </Link>

                        <Link
                            href={route('admin.payments')}
                            className="block p-6 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/40 transition-colors"
                        >
                            <div className="flex items-center space-x-3">
                                <span className="text-3xl">💳</span>
                                <div>
                                    <h3 className="text-lg font-semibold text-green-900 dark:text-green-100">
                                        Payment Verification
                                    </h3>
                                    <p className="text-green-700 dark:text-green-200">
                                        Verify customer payments
                                    </p>
                                </div>
                            </div>
                        </Link>

                        <Link
                            href={route('admin.reports')}
                            className="block p-6 bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 rounded-lg hover:bg-purple-100 dark:hover:bg-purple-900/40 transition-colors"
                        >
                            <div className="flex items-center space-x-3">
                                <span className="text-3xl">📈</span>
                                <div>
                                    <h3 className="text-lg font-semibold text-purple-900 dark:text-purple-100">
                                        Financial Reports
                                    </h3>
                                    <p className="text-purple-700 dark:text-purple-200">
                                        View revenue reports
                                    </p>
                                </div>
                            </div>
                        </Link>

                        <Link
                            href={route('home')}
                            className="block p-6 bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 rounded-lg hover:bg-orange-100 dark:hover:bg-orange-900/40 transition-colors"
                        >
                            <div className="flex items-center space-x-3">
                                <span className="text-3xl">🏠</span>
                                <div>
                                    <h3 className="text-lg font-semibold text-orange-900 dark:text-orange-100">
                                        View Rooms
                                    </h3>
                                    <p className="text-orange-700 dark:text-orange-200">
                                        Browse available rooms
                                    </p>
                                </div>
                            </div>
                        </Link>
                    </div>
                ) : (
                    // User Dashboard
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Link
                            href={route('bookings.index')}
                            className="block p-6 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/40 transition-colors"
                        >
                            <div className="flex items-center space-x-3">
                                <span className="text-3xl">📋</span>
                                <div>
                                    <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100">
                                        My Bookings
                                    </h3>
                                    <p className="text-blue-700 dark:text-blue-200">
                                        View and manage your bookings
                                    </p>
                                </div>
                            </div>
                        </Link>

                        <Link
                            href={route('home')}
                            className="block p-6 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/40 transition-colors"
                        >
                            <div className="flex items-center space-x-3">
                                <span className="text-3xl">🏠</span>
                                <div>
                                    <h3 className="text-lg font-semibold text-green-900 dark:text-green-100">
                                        Browse Rooms
                                    </h3>
                                    <p className="text-green-700 dark:text-green-200">
                                        Find your perfect room
                                    </p>
                                </div>
                            </div>
                        </Link>
                    </div>
                )}

                {/* Quick Stats or Recent Activity */}
                <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6">
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                        {user.role === 'admin' ? '🎯 Quick Stats' : '🚀 Quick Actions'}
                    </h2>
                    
                    {user.role === 'admin' ? (
                        <div className="text-center py-8">
                            <div className="text-4xl mb-4">📊</div>
                            <p className="text-gray-600 dark:text-gray-400">
                                Visit the admin dashboard to view detailed statistics and manage operations.
                            </p>
                            <Link
                                href={route('admin.dashboard')}
                                className="mt-4 inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                            >
                                View Admin Dashboard
                            </Link>
                        </div>
                    ) : (
                        <div className="text-center py-8">
                            <div className="text-4xl mb-4">🏠</div>
                            <p className="text-gray-600 dark:text-gray-400">
                                Ready to find your new home? Browse our available rooms and book instantly.
                            </p>
                            <div className="mt-4 flex flex-col sm:flex-row gap-3 justify-center">
                                <Link
                                    href={route('home')}
                                    className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                                >
                                    Browse Rooms
                                </Link>
                                <Link
                                    href={route('bookings.index')}
                                    className="inline-flex items-center px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
                                >
                                    My Bookings
                                </Link>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </AppShell>
    );
}