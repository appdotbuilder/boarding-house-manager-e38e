import { Head, Link } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';

interface Stats {
    availableRooms: number;
    occupiedRooms: number;
    totalRevenue: number;
}

interface Booking {
    id: number;
    booking_id: string;
    status: string;
    created_at: string;
    user: {
        name: string;
    };
    room: {
        code: string;
        boarding_house: {
            name: string;
        };
    };
    payment: {
        status: string;
        amount: number;
    } | null;
}

interface MonthlyRevenue {
    year: number;
    month: number;
    total: number;
}

interface Props {
    stats: Stats;
    latestBookings: Booking[];
    monthlyRevenue: MonthlyRevenue[];
    [key: string]: unknown;
}

export default function AdminDashboard({ stats, latestBookings, monthlyRevenue }: Props) {
    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
        }).format(amount);
    };

    const getStatusBadge = (status: string) => {
        const styles = {
            pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400',
            active: 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400',
            cancelled: 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400',
            confirmed: 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400',
            failed: 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400',
        };

        return (
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${styles[status as keyof typeof styles]}`}>
                {status.charAt(0).toUpperCase() + status.slice(1)}
            </span>
        );
    };

    const getMonthName = (month: number) => {
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        return months[month - 1];
    };

    const maxRevenue = Math.max(...monthlyRevenue.map(item => item.total), 1);

    return (
        <AppShell>
            <Head title="Admin Dashboard" />
            
            <div className="space-y-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                        🏛️ Admin Dashboard
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400">
                        Manage bookings, payments, and view reports
                    </p>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6">
                        <div className="flex items-center">
                            <div className="flex-shrink-0">
                                <span className="text-3xl">🟢</span>
                            </div>
                            <div className="ml-4">
                                <div className="text-sm font-medium text-gray-500 dark:text-gray-400">
                                    Available Rooms
                                </div>
                                <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                                    {stats.availableRooms}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6">
                        <div className="flex items-center">
                            <div className="flex-shrink-0">
                                <span className="text-3xl">🔴</span>
                            </div>
                            <div className="ml-4">
                                <div className="text-sm font-medium text-gray-500 dark:text-gray-400">
                                    Occupied Rooms
                                </div>
                                <div className="text-2xl font-bold text-red-600 dark:text-red-400">
                                    {stats.occupiedRooms}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6">
                        <div className="flex items-center">
                            <div className="flex-shrink-0">
                                <span className="text-3xl">🏠</span>
                            </div>
                            <div className="ml-4">
                                <div className="text-sm font-medium text-gray-500 dark:text-gray-400">
                                    Total Rooms
                                </div>
                                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                                    {stats.availableRooms + stats.occupiedRooms}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6">
                        <div className="flex items-center">
                            <div className="flex-shrink-0">
                                <span className="text-3xl">💰</span>
                            </div>
                            <div className="ml-4">
                                <div className="text-sm font-medium text-gray-500 dark:text-gray-400">
                                    Total Revenue
                                </div>
                                <div className="text-lg font-bold text-blue-600 dark:text-blue-400">
                                    {formatCurrency(stats.totalRevenue)}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    {/* Monthly Revenue Chart */}
                    <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                                📊 Monthly Revenue (Last 12 Months)
                            </h2>
                            <Link
                                href={route('admin.reports')}
                                className="text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
                            >
                                View Reports →
                            </Link>
                        </div>
                        
                        <div className="space-y-3">
                            {monthlyRevenue.slice(-6).map((item) => (
                                <div key={`${item.year}-${item.month}`} className="flex items-center justify-between">
                                    <div className="text-sm font-medium text-gray-900 dark:text-white">
                                        {getMonthName(item.month)} {item.year}
                                    </div>
                                    <div className="flex items-center space-x-3 flex-1 ml-4">
                                        <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                            <div 
                                                className="bg-blue-600 h-2 rounded-full"
                                                style={{ width: `${(item.total / maxRevenue) * 100}%` }}
                                            />
                                        </div>
                                        <div className="text-sm font-semibold text-gray-900 dark:text-white min-w-0">
                                            {formatCurrency(item.total)}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Latest Bookings */}
                    <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                                📋 Latest Bookings
                            </h2>
                            <Link
                                href={route('admin.payments')}
                                className="text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
                            >
                                Manage Payments →
                            </Link>
                        </div>
                        
                        <div className="space-y-3">
                            {latestBookings.slice(0, 5).map((booking) => (
                                <div key={booking.id} className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-gray-700 last:border-b-0">
                                    <div className="flex-1 min-w-0">
                                        <div className="text-sm font-medium text-gray-900 dark:text-white truncate">
                                            {booking.booking_id}
                                        </div>
                                        <div className="text-sm text-gray-500 dark:text-gray-400 truncate">
                                            {booking.user.name} • {booking.room.code}
                                        </div>
                                    </div>
                                    <div className="flex flex-col items-end space-y-1">
                                        {getStatusBadge(booking.status)}
                                        {booking.payment && (
                                            <div className="text-xs">
                                                Payment: {getStatusBadge(booking.payment.status)}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                        
                        {latestBookings.length === 0 && (
                            <p className="text-center text-gray-500 dark:text-gray-400 py-8">
                                No bookings yet
                            </p>
                        )}
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6">
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                        ⚡ Quick Actions
                    </h2>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <Link
                            href={route('admin.payments')}
                            className="flex flex-col items-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/40 transition-colors"
                        >
                            <span className="text-2xl mb-2">💳</span>
                            <span className="text-sm font-medium text-blue-900 dark:text-blue-100">
                                Verify Payments
                            </span>
                        </Link>

                        <Link
                            href={route('admin.reports')}
                            className="flex flex-col items-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/40 transition-colors"
                        >
                            <span className="text-2xl mb-2">📈</span>
                            <span className="text-sm font-medium text-green-900 dark:text-green-100">
                                View Reports
                            </span>
                        </Link>

                        <Link
                            href={route('admin.export-revenue', { month: new Date().toISOString().slice(0, 7) })}
                            className="flex flex-col items-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg hover:bg-purple-100 dark:hover:bg-purple-900/40 transition-colors"
                        >
                            <span className="text-2xl mb-2">📊</span>
                            <span className="text-sm font-medium text-purple-900 dark:text-purple-100">
                                Export CSV
                            </span>
                        </Link>

                        <Link
                            href={route('home')}
                            className="flex flex-col items-center p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg hover:bg-orange-100 dark:hover:bg-orange-900/40 transition-colors"
                        >
                            <span className="text-2xl mb-2">🏠</span>
                            <span className="text-sm font-medium text-orange-900 dark:text-orange-100">
                                View Rooms
                            </span>
                        </Link>
                    </div>
                </div>
            </div>
        </AppShell>
    );
}