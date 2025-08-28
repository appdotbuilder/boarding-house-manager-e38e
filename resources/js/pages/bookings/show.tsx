import { Head, Link, router } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';
import { Button } from '@/components/ui/button';

interface Booking {
    id: number;
    booking_id: string;
    status: 'pending' | 'active' | 'cancelled';
    amount: number;
    created_at: string;
    check_in_date: string | null;
    user: {
        name: string;
        email: string;
    };
    room: {
        id: number;
        code: string;
        price_monthly: number;
        boarding_house: {
            name: string;
            address: string | null;
        };
    };
    payment: {
        id: number;
        status: 'pending' | 'confirmed' | 'failed';
        amount: number;
        method: string;
        receipt_path: string | null;
        created_at: string;
    } | null;
}

interface Props {
    booking: Booking;
    [key: string]: unknown;
}

export default function ShowBooking({ booking }: Props) {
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
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${styles[status as keyof typeof styles]}`}>
                {status.charAt(0).toUpperCase() + status.slice(1)}
            </span>
        );
    };

    const handleCancelBooking = () => {
        if (confirm('Are you sure you want to cancel this booking?')) {
            router.delete(route('bookings.destroy', booking.id));
        }
    };

    return (
        <AppShell>
            <Head title={`Booking ${booking.booking_id}`} />
            
            <div className="max-w-4xl mx-auto space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                            Booking {booking.booking_id}
                        </h1>
                        <p className="text-gray-600 dark:text-gray-400">
                            Created on {new Date(booking.created_at).toLocaleDateString()}
                        </p>
                    </div>
                    <div className="flex space-x-3">
                        <Link
                            href={route('bookings.index')}
                            className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
                        >
                            ← Back to Bookings
                        </Link>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    {/* Booking Details */}
                    <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                                Booking Details
                            </h2>
                            {getStatusBadge(booking.status)}
                        </div>
                        
                        <div className="space-y-3">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                    Booking ID
                                </label>
                                <p className="mt-1 text-sm text-gray-900 dark:text-white font-mono">
                                    {booking.booking_id}
                                </p>
                            </div>
                            
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                    Customer
                                </label>
                                <p className="mt-1 text-sm text-gray-900 dark:text-white">
                                    {booking.user.name}
                                </p>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    {booking.user.email}
                                </p>
                            </div>
                            
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                    Amount
                                </label>
                                <p className="mt-1 text-lg font-semibold text-gray-900 dark:text-white">
                                    {formatCurrency(booking.amount)}
                                </p>
                            </div>
                            
                            {booking.check_in_date && (
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                        Check-in Date
                                    </label>
                                    <p className="mt-1 text-sm text-gray-900 dark:text-white">
                                        {new Date(booking.check_in_date).toLocaleDateString()}
                                    </p>
                                </div>
                            )}
                        </div>
                        
                        {booking.status === 'pending' && !booking.payment && (
                            <div className="mt-6 pt-4 border-t">
                                <div className="flex space-x-3">
                                    <Link
                                        href={route('payments.create', { booking_id: booking.id })}
                                        className="flex-1 bg-blue-600 text-white text-center px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                                    >
                                        Make Payment
                                    </Link>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={handleCancelBooking}
                                        className="flex-1"
                                    >
                                        Cancel Booking
                                    </Button>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Room Details */}
                    <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6">
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                            Room Details
                        </h2>
                        
                        <div className="space-y-3">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                    Boarding House
                                </label>
                                <p className="mt-1 text-sm text-gray-900 dark:text-white">
                                    {booking.room.boarding_house.name}
                                </p>
                            </div>
                            
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                    Room Code
                                </label>
                                <p className="mt-1 text-sm text-gray-900 dark:text-white font-mono">
                                    {booking.room.code}
                                </p>
                            </div>
                            
                            {booking.room.boarding_house.address && (
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                        Address
                                    </label>
                                    <p className="mt-1 text-sm text-gray-900 dark:text-white">
                                        {booking.room.boarding_house.address}
                                    </p>
                                </div>
                            )}
                            
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                    Monthly Rent
                                </label>
                                <p className="mt-1 text-lg font-semibold text-gray-900 dark:text-white">
                                    {formatCurrency(booking.room.price_monthly)}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Payment Details */}
                {booking.payment && (
                    <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                                Payment Details
                            </h2>
                            {getStatusBadge(booking.payment.status)}
                        </div>
                        
                        <div className="grid md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                    Amount
                                </label>
                                <p className="mt-1 text-lg font-semibold text-gray-900 dark:text-white">
                                    {formatCurrency(booking.payment.amount)}
                                </p>
                            </div>
                            
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                    Payment Method
                                </label>
                                <p className="mt-1 text-sm text-gray-900 dark:text-white capitalize">
                                    {booking.payment.method}
                                </p>
                            </div>
                            
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                    Payment Date
                                </label>
                                <p className="mt-1 text-sm text-gray-900 dark:text-white">
                                    {new Date(booking.payment.created_at).toLocaleDateString()}
                                </p>
                            </div>
                            
                            {booking.payment.receipt_path && (
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                        Receipt
                                    </label>
                                    <a
                                        href={`/storage/${booking.payment.receipt_path}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="mt-1 text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
                                    >
                                        View Receipt
                                    </a>
                                </div>
                            )}
                        </div>
                        
                        {booking.payment.status === 'pending' && (
                            <div className="mt-4 p-3 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
                                <p className="text-sm text-yellow-800 dark:text-yellow-200">
                                    ⏱️ Your payment is pending verification. This usually takes up to 24 hours.
                                </p>
                            </div>
                        )}
                        
                        {booking.payment.status === 'confirmed' && (
                            <div className="mt-4 p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
                                <p className="text-sm text-green-800 dark:text-green-200">
                                    ✅ Payment confirmed! Your booking is now active.
                                </p>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </AppShell>
    );
}