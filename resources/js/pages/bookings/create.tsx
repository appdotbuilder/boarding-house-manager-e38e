import { Head, useForm, router } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';
import { Button } from '@/components/ui/button';
import { FormEventHandler } from 'react';

interface Room {
    id: number;
    code: string;
    price_monthly: number;
    status: string;
    boarding_house: {
        id: number;
        name: string;
        address: string | null;
        description: string | null;
    };
}

interface Props {
    room: Room;
    [key: string]: unknown;
}

export default function CreateBooking({ room }: Props) {
    const { post, processing } = useForm({
        room_id: room.id,
    });

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
        }).format(amount);
    };

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('bookings.store'));
    };

    return (
        <AppShell>
            <Head title="Book Room" />
            
            <div className="max-w-2xl mx-auto space-y-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Book Room</h1>
                    <p className="text-gray-600 dark:text-gray-400">
                        Confirm your room booking details
                    </p>
                </div>

                {/* Room Details Card */}
                <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6">
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                        Room Details
                    </h2>
                    
                    <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                    Boarding House
                                </label>
                                <p className="mt-1 text-sm text-gray-900 dark:text-white">
                                    {room.boarding_house.name}
                                </p>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                    Room Code
                                </label>
                                <p className="mt-1 text-sm text-gray-900 dark:text-white">
                                    {room.code}
                                </p>
                            </div>
                        </div>

                        {room.boarding_house.address && (
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                    Address
                                </label>
                                <p className="mt-1 text-sm text-gray-900 dark:text-white">
                                    {room.boarding_house.address}
                                </p>
                            </div>
                        )}

                        {room.boarding_house.description && (
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                    Description
                                </label>
                                <p className="mt-1 text-sm text-gray-900 dark:text-white">
                                    {room.boarding_house.description}
                                </p>
                            </div>
                        )}

                        <div className="border-t pt-4">
                            <div className="flex justify-between items-center">
                                <span className="text-lg font-medium text-gray-900 dark:text-white">
                                    Monthly Rent
                                </span>
                                <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                                    {formatCurrency(room.price_monthly)}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Booking Form */}
                <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6">
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                        Confirm Booking
                    </h2>
                    
                    <form onSubmit={submit} className="space-y-4">
                        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                            <div className="flex">
                                <div className="flex-shrink-0">
                                    <span className="text-blue-500 text-xl">ℹ️</span>
                                </div>
                                <div className="ml-3">
                                    <h3 className="text-sm font-medium text-blue-800 dark:text-blue-200">
                                        Booking Information
                                    </h3>
                                    <div className="mt-2 text-sm text-blue-700 dark:text-blue-300">
                                        <ul className="space-y-1">
                                            <li>• A unique booking ID will be generated for your reservation</li>
                                            <li>• You'll need to complete payment to activate your booking</li>
                                            <li>• Your room will be reserved until payment is confirmed</li>
                                            <li>• Payment verification may take up to 24 hours</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="flex space-x-4">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => router.visit(route('home'))}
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
                                {processing ? 'Processing...' : 'Confirm Booking'}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </AppShell>
    );
}