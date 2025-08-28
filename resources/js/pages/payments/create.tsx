import { Head, useForm, router } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';
import { Button } from '@/components/ui/button';
import { FormEventHandler, useState } from 'react';

interface Booking {
    id: number;
    booking_id: string;
    amount: number;
    room: {
        code: string;
        boarding_house: {
            name: string;
            address: string | null;
        };
    };
}

interface Props {
    booking: Booking;
    [key: string]: unknown;
}

export default function CreatePayment({ booking }: Props) {
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const { data, setData, post, processing, errors } = useForm({
        booking_id: booking.id,
        receipt: null as File | null,
        notes: '',
    });

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
        }).format(amount);
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] || null;
        setSelectedFile(file);
        setData('receipt', file);
    };

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('payments.store'));
    };

    return (
        <AppShell>
            <Head title="Make Payment" />
            
            <div className="max-w-2xl mx-auto space-y-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Make Payment</h1>
                    <p className="text-gray-600 dark:text-gray-400">
                        Complete your payment for booking {booking.booking_id}
                    </p>
                </div>

                {/* Booking Summary */}
                <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6">
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                        Booking Summary
                    </h2>
                    
                    <div className="space-y-3">
                        <div className="flex justify-between">
                            <span className="text-sm text-gray-600 dark:text-gray-400">Booking ID:</span>
                            <span className="text-sm font-medium text-gray-900 dark:text-white font-mono">
                                {booking.booking_id}
                            </span>
                        </div>
                        
                        <div className="flex justify-between">
                            <span className="text-sm text-gray-600 dark:text-gray-400">Room:</span>
                            <span className="text-sm font-medium text-gray-900 dark:text-white">
                                {booking.room.code} - {booking.room.boarding_house.name}
                            </span>
                        </div>
                        
                        <div className="flex justify-between items-center pt-3 border-t">
                            <span className="text-lg font-medium text-gray-900 dark:text-white">
                                Total Amount:
                            </span>
                            <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                                {formatCurrency(booking.amount)}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Bank Transfer Information */}
                <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
                    <h2 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-4">
                        💳 Bank Transfer Information
                    </h2>
                    
                    <div className="space-y-3">
                        <div>
                            <label className="block text-sm font-medium text-blue-800 dark:text-blue-200">
                                Bank Name
                            </label>
                            <p className="mt-1 text-sm text-blue-900 dark:text-blue-100 font-mono">
                                Bank Central Asia (BCA)
                            </p>
                        </div>
                        
                        <div>
                            <label className="block text-sm font-medium text-blue-800 dark:text-blue-200">
                                Account Number
                            </label>
                            <p className="mt-1 text-lg font-mono font-bold text-blue-900 dark:text-blue-100">
                                1234567890
                            </p>
                        </div>
                        
                        <div>
                            <label className="block text-sm font-medium text-blue-800 dark:text-blue-200">
                                Account Name
                            </label>
                            <p className="mt-1 text-sm text-blue-900 dark:text-blue-100">
                                PT. KostHub Indonesia
                            </p>
                        </div>
                        
                        <div className="pt-3 border-t border-blue-200 dark:border-blue-700">
                            <p className="text-sm text-blue-800 dark:text-blue-200">
                                💡 <strong>Important:</strong> Please transfer the exact amount and upload your receipt below for faster verification.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Payment Form */}
                <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6">
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                        Upload Payment Proof
                    </h2>
                    
                    <form onSubmit={submit} className="space-y-4">
                        <div>
                            <label htmlFor="receipt" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                Transfer Receipt (Optional)
                            </label>
                            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md dark:border-gray-600">
                                <div className="space-y-1 text-center">
                                    <svg
                                        className="mx-auto h-12 w-12 text-gray-400"
                                        stroke="currentColor"
                                        fill="none"
                                        viewBox="0 0 48 48"
                                        aria-hidden="true"
                                    >
                                        <path
                                            d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                                            strokeWidth={2}
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                    <div className="flex text-sm text-gray-600 dark:text-gray-400">
                                        <label
                                            htmlFor="receipt"
                                            className="relative cursor-pointer bg-white dark:bg-gray-800 rounded-md font-medium text-blue-600 hover:text-blue-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-blue-500"
                                        >
                                            <span>Upload a file</span>
                                            <input
                                                id="receipt"
                                                name="receipt"
                                                type="file"
                                                accept="image/*"
                                                className="sr-only"
                                                onChange={handleFileChange}
                                            />
                                        </label>
                                        <p className="pl-1">or drag and drop</p>
                                    </div>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">
                                        PNG, JPG, JPEG up to 2MB
                                    </p>
                                </div>
                            </div>
                            {selectedFile && (
                                <p className="mt-2 text-sm text-green-600 dark:text-green-400">
                                    ✓ Selected: {selectedFile.name}
                                </p>
                            )}
                            {errors.receipt && (
                                <p className="mt-2 text-sm text-red-600 dark:text-red-400">
                                    {errors.receipt}
                                </p>
                            )}
                        </div>

                        <div>
                            <label htmlFor="notes" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                Additional Notes (Optional)
                            </label>
                            <textarea
                                id="notes"
                                rows={3}
                                className="mt-1 block w-full border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm dark:bg-gray-700 dark:text-white"
                                placeholder="Any additional information about your payment..."
                                value={data.notes}
                                onChange={(e) => setData('notes', e.target.value)}
                            />
                            {errors.notes && (
                                <p className="mt-2 text-sm text-red-600 dark:text-red-400">
                                    {errors.notes}
                                </p>
                            )}
                        </div>

                        <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
                            <div className="flex">
                                <div className="flex-shrink-0">
                                    <span className="text-yellow-500 text-xl">⚠️</span>
                                </div>
                                <div className="ml-3">
                                    <h3 className="text-sm font-medium text-yellow-800 dark:text-yellow-200">
                                        Payment Verification
                                    </h3>
                                    <div className="mt-2 text-sm text-yellow-700 dark:text-yellow-300">
                                        <ul className="space-y-1">
                                            <li>• Payment verification may take up to 24 hours</li>
                                            <li>• You will receive confirmation once payment is verified</li>
                                            <li>• Your room will be reserved during verification process</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="flex space-x-4">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => router.visit(route('bookings.show', booking.id))}
                                disabled={processing}
                                className="flex-1"
                            >
                                Cancel
                            </Button>
                            <Button
                                type="submit"
                                disabled={processing}
                                className="flex-1"
                            >
                                {processing ? 'Submitting...' : 'Submit Payment'}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </AppShell>
    );
}