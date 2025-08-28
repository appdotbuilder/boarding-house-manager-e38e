<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Http\Requests\StorePaymentRequest;
use App\Models\Booking;
use App\Models\Payment;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class PaymentController extends Controller
{
    /**
     * Show the form for creating a new payment.
     */
    public function create(Request $request)
    {
        $booking = Booking::with(['room.boardingHouse'])
            ->where('user_id', auth()->id())
            ->findOrFail($request->booking_id);

        if ($booking->payment) {
            return redirect()->route('bookings.show', $booking)
                ->with('error', 'Payment already exists for this booking.');
        }

        return Inertia::render('payments/create', [
            'booking' => $booking,
        ]);
    }

    /**
     * Store a newly created payment.
     */
    public function store(StorePaymentRequest $request)
    {
        $booking = Booking::where('user_id', auth()->id())
            ->findOrFail($request->booking_id);

        if ($booking->payment) {
            return redirect()->route('bookings.show', $booking)
                ->with('error', 'Payment already exists for this booking.');
        }

        $receiptPath = null;
        if ($request->hasFile('receipt')) {
            $receiptPath = $request->file('receipt')->store('receipts', 'public');
        }

        Payment::create([
            'booking_id' => $booking->id,
            'amount' => $booking->amount,
            'method' => 'transfer',
            'status' => 'pending',
            'receipt_path' => $receiptPath,
            'notes' => $request->notes,
        ]);

        return redirect()->route('bookings.show', $booking)
            ->with('success', 'Payment submitted successfully! Please wait for admin verification.');
    }

    /**
     * Update the specified payment (Admin only).
     */
    public function update(Payment $payment, Request $request)
    {
        if (!auth()->user()->isAdmin()) {
            abort(403);
        }

        $action = $request->input('action');
        
        if ($action === 'confirm') {
            $payment->markAsConfirmed();
            
            // Update booking status and room status
            $booking = $payment->booking;
            $booking->markAsActive();
            $booking->room->markAsOccupied();

            return redirect()->back()
                ->with('success', 'Payment confirmed successfully!');
        }
        
        if ($action === 'reject') {
            $payment->markAsFailed();

            return redirect()->back()
                ->with('success', 'Payment rejected.');
        }

        return redirect()->back()
            ->with('error', 'Invalid action.');
    }
}