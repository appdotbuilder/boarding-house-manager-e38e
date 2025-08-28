import { type SharedData } from '@/types';
import { Head, Link, router } from '@inertiajs/react';

interface BoardingHouse {
    id: number;
    name: string;
    address: string | null;
    description: string | null;
    rooms: Room[];
}

interface Room {
    id: number;
    code: string;
    price_monthly: number;
    status: 'available' | 'occupied';
}

interface Props extends SharedData {
    boardingHouses: BoardingHouse[];
    [key: string]: unknown;
}

export default function Welcome({ auth, boardingHouses }: Props) {
    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
        }).format(amount);
    };

    const handleBookRoom = (roomId: number) => {
        if (!auth.user) {
            router.visit(route('login'));
            return;
        }
        router.visit(route('bookings.create', { room_id: roomId }));
    };

    return (
        <>
            <Head title="KostHub - Find Your Perfect Boarding House">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600" rel="stylesheet" />
            </Head>
            <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
                {/* Header */}
                <header className="w-full bg-white/95 backdrop-blur-sm border-b border-gray-200 dark:bg-gray-800/95 dark:border-gray-700">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex items-center justify-between h-16">
                            <div className="flex items-center space-x-2">
                                <span className="text-2xl">🏠</span>
                                <h1 className="text-xl font-bold text-gray-900 dark:text-white">KostHub</h1>
                            </div>
                            <nav className="flex items-center space-x-4">
                                {auth.user ? (
                                    <div className="flex items-center space-x-4">
                                        <span className="text-sm text-gray-600 dark:text-gray-300">
                                            Welcome, {auth.user.name}
                                        </span>
                                        {auth.user.role === 'admin' ? (
                                            <Link
                                                href={route('admin.dashboard')}
                                                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
                                            >
                                                Admin Dashboard
                                            </Link>
                                        ) : (
                                            <Link
                                                href={route('bookings.index')}
                                                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                                            >
                                                My Bookings
                                            </Link>
                                        )}
                                    </div>
                                ) : (
                                    <div className="flex items-center space-x-3">
                                        <Link
                                            href={route('login')}
                                            className="text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white transition-colors"
                                        >
                                            Log in
                                        </Link>
                                        <Link
                                            href={route('register')}
                                            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                                        >
                                            Register
                                        </Link>
                                    </div>
                                )}
                            </nav>
                        </div>
                    </div>
                </header>

                {/* Hero Section */}
                <section className="py-20 text-center">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
                            🏠 Find Your Perfect <span className="text-blue-600">Boarding House</span>
                        </h1>
                        <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
                            Discover comfortable, affordable rooms with easy booking and secure payments
                        </p>
                        <div className="flex flex-wrap justify-center gap-6 text-lg">
                            <div className="flex items-center space-x-2">
                                <span className="text-2xl">✅</span>
                                <span>Easy Online Booking</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <span className="text-2xl">💳</span>
                                <span>Secure Payments</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <span className="text-2xl">📱</span>
                                <span>24/7 Support</span>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Boarding Houses Section */}
                <section className="py-16 bg-white dark:bg-gray-800">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                                🏢 Available Boarding Houses
                            </h2>
                            <p className="text-lg text-gray-600 dark:text-gray-300">
                                Choose from our carefully selected boarding houses
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 gap-8">
                            {boardingHouses.map((house) => (
                                <div key={house.id} className="bg-gray-50 dark:bg-gray-700 rounded-xl p-6 shadow-lg">
                                    <div className="mb-4">
                                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                                            {house.name}
                                        </h3>
                                        {house.address && (
                                            <p className="text-gray-600 dark:text-gray-300 mb-2">
                                                📍 {house.address}
                                            </p>
                                        )}
                                        {house.description && (
                                            <p className="text-gray-600 dark:text-gray-300">
                                                {house.description}
                                            </p>
                                        )}
                                    </div>

                                    <div className="mb-4">
                                        <div className="flex items-center justify-between mb-3">
                                            <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
                                                Available Rooms
                                            </h4>
                                            <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-sm">
                                                {house.rooms.filter(room => room.status === 'available').length} available
                                            </span>
                                        </div>
                                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                            {house.rooms.slice(0, 6).map((room) => (
                                                <div
                                                    key={room.id}
                                                    className={`p-3 rounded-lg border ${
                                                        room.status === 'available'
                                                            ? 'bg-green-50 border-green-200 dark:bg-green-900/20 dark:border-green-800'
                                                            : 'bg-red-50 border-red-200 dark:bg-red-900/20 dark:border-red-800'
                                                    }`}
                                                >
                                                    <div className="font-semibold text-gray-900 dark:text-white">
                                                        {room.code}
                                                    </div>
                                                    <div className="text-sm text-gray-600 dark:text-gray-300">
                                                        {formatCurrency(room.price_monthly)}/mo
                                                    </div>
                                                    <div className="mt-2">
                                                        {room.status === 'available' ? (
                                                            <button
                                                                onClick={() => handleBookRoom(room.id)}
                                                                className="w-full bg-blue-600 text-white text-xs py-1 px-2 rounded hover:bg-blue-700 transition-colors"
                                                            >
                                                                Book Now
                                                            </button>
                                                        ) : (
                                                            <span className="text-xs text-red-600 dark:text-red-400 font-semibold">
                                                                Occupied
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                        {house.rooms.length > 6 && (
                                            <p className="text-sm text-gray-500 mt-2">
                                                +{house.rooms.length - 6} more rooms available
                                            </p>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                {!auth.user && (
                    <section className="py-16 bg-blue-600 text-white">
                        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                            <h2 className="text-3xl font-bold mb-4">
                                Ready to Find Your New Home? 🏠
                            </h2>
                            <p className="text-xl mb-8">
                                Join thousands of satisfied tenants who found their perfect room
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link
                                    href={route('register')}
                                    className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                                >
                                    Get Started - It's Free!
                                </Link>
                                <Link
                                    href={route('login')}
                                    className="border border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
                                >
                                    Already have an account?
                                </Link>
                            </div>
                        </div>
                    </section>
                )}

                {/* Footer */}
                <footer className="bg-gray-900 text-white py-12">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center">
                            <div className="flex items-center justify-center space-x-2 mb-4">
                                <span className="text-2xl">🏠</span>
                                <h3 className="text-xl font-bold">KostHub</h3>
                            </div>
                            <p className="text-gray-400 mb-4">
                                Your trusted platform for boarding house rentals
                            </p>
                            <div className="flex justify-center space-x-6 text-sm text-gray-400">
                                <span>📧 support@kosthub.com</span>
                                <span>📞 +62 123 456 7890</span>
                                <span>🕒 24/7 Customer Support</span>
                            </div>
                        </div>
                    </div>
                </footer>
            </div>
        </>
    );
}