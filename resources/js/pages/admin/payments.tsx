import { Head, Link, router } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';
import { Button } from '@/components/ui/button';

interface Payment {
    id: number;
    amount: number;
    method: string;
    status: 'pending' | 'confirmed' | 'failed';
    receipt_path: string | null;
    created_at: string;
    booking: {
        booking_id: string;
        user: {
            name: string;
            email: string;
        };
        room: {
            code: string;
            boarding_house: {
                name: string;
            };
        };
    };
}

interface Props {
    payments: {
        data: Payment[];
        links: unknown[];
        meta: unknown;
    };
    [key: string]: unknown;
}

export default function AdminPayments({ payments }: Props) {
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
            confirmed: 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400',
            failed: 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400',
        };

        return (
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${styles[status as keyof typeof styles]}`}>
                {status.charAt(0).toUpperCase() + status.slice(1)}
            </span>
        );
    };

    const handleConfirmPayment = (paymentId: number) => {
        if (confirm('Are you sure you want to confirm this payment?')) {
            router.patch(route('payments.update', paymentId), { action: 'confirm' });
        }
    };

    const handleRejectPayment = (paymentId: number) => {
        if (confirm('Are you sure you want to reject this payment?')) {
            router.patch(route('payments.update', paymentId), { action: 'reject' });
        }
    };

    return (
        <AppShell>
            <Head title="Payment Management" />
            
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                            💳 Payment Management
                        </h1>
                        <p className="text-gray-600 dark:text-gray-400">
                            Verify and manage customer payments
                        </p>
                    </div>
                    <Link
                        href={route('admin.dashboard')}
                        className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
                    >
                        ← Back to Dashboard
                    </Link>
                </div>

                {payments.data.length === 0 ? (
                    <div className="text-center py-12">
                        <div className="text-6xl mb-4">💳</div>
                        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                            No payments to review
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400">
                            Payment submissions will appear here for verification
                        </p>
                    </div>
                ) : (
                    <div className="bg-white dark:bg-gray-800 shadow rounded-lg overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                                <thead className="bg-gray-50 dark:bg-gray-900">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                            Booking
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                            Customer
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                            Room
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                            Amount
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                            Status
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                            Receipt
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                            Actions
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                                    {payments.data.map((payment) => (
                                        <tr key={payment.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div>
                                                    <div className="text-sm font-medium text-gray-900 dark:text-white font-mono">
                                                        {payment.booking.booking_id}
                                                    </div>
                                                    <div className="text-sm text-gray-500 dark:text-gray-400">
                                                        {new Date(payment.created_at).toLocaleDateString()}
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div>
                                                    <div className="text-sm font-medium text-gray-900 dark:text-white">
                                                        {payment.booking.user.name}
                                                    </div>
                                                    <div className="text-sm text-gray-500 dark:text-gray-400">
                                                        {payment.booking.user.email}
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div>
                                                    <div className="text-sm font-medium text-gray-900 dark:text-white">
                                                        {payment.booking.room.code}
                                                    </div>
                                                    <div className="text-sm text-gray-500 dark:text-gray-400">
                                                        {payment.booking.room.boarding_house.name}
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                                                {formatCurrency(payment.amount)}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                {getStatusBadge(payment.status)}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm">
                                                {payment.receipt_path ? (
                                                    <a
                                                        href={`/storage/${payment.receipt_path}`}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
                                                    >
                                                        View Receipt
                                                    </a>
                                                ) : (
                                                    <span className="text-gray-400">No receipt</span>
                                                )}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                                {payment.status === 'pending' ? (
                                                    <div className="flex space-x-2">
                                                        <Button
                                                            size="sm"
                                                            onClick={() => handleConfirmPayment(payment.id)}
                                                            className="bg-green-600 hover:bg-green-700 text-white"
                                                        >
                                                            Confirm
                                                        </Button>
                                                        <Button
                                                            size="sm"
                                                            variant="outline"
                                                            onClick={() => handleRejectPayment(payment.id)}
                                                            className="text-red-600 border-red-600 hover:bg-red-50"
                                                        >
                                                            Reject
                                                        </Button>
                                                    </div>
                                                ) : (
                                                    <span className="text-gray-400">
                                                        {payment.status === 'confirmed' ? 'Confirmed' : 'Rejected'}
                                                    </span>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* Summary Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-6">
                        <div className="flex items-center">
                            <div className="flex-shrink-0">
                                <span className="text-3xl">⏳</span>
                            </div>
                            <div className="ml-4">
                                <div className="text-sm font-medium text-yellow-800 dark:text-yellow-200">
                                    Pending Payments
                                </div>
                                <div className="text-2xl font-bold text-yellow-900 dark:text-yellow-100">
                                    {payments.data.filter(p => p.status === 'pending').length}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-6">
                        <div className="flex items-center">
                            <div className="flex-shrink-0">
                                <span className="text-3xl">✅</span>
                            </div>
                            <div className="ml-4">
                                <div className="text-sm font-medium text-green-800 dark:text-green-200">
                                    Confirmed Payments
                                </div>
                                <div className="text-2xl font-bold text-green-900 dark:text-green-100">
                                    {payments.data.filter(p => p.status === 'confirmed').length}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-6">
                        <div className="flex items-center">
                            <div className="flex-shrink-0">
                                <span className="text-3xl">❌</span>
                            </div>
                            <div className="ml-4">
                                <div className="text-sm font-medium text-red-800 dark:text-red-200">
                                    Rejected Payments
                                </div>
                                <div className="text-2xl font-bold text-red-900 dark:text-red-100">
                                    {payments.data.filter(p => p.status === 'failed').length}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppShell>
    );
}