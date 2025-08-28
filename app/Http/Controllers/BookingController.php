<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreBookingRequest;
use App\Models\Booking;
use App\Models\Room;
use Illuminate\Http\Request;
use Inertia\Inertia;

class BookingController extends Controller
{
    /**
     * Display a listing of the user's bookings.
     */
    public function index()
    {
        $bookings = auth()->user()->bookings()
            ->with(['room.boardingHouse', 'payment'])
            ->latest()
            ->paginate(10);

        return Inertia::render('bookings/index', [
            'bookings' => $bookings,
        ]);
    }

    /**
     * Show the form for creating a new booking.
     */
    public function create(Request $request)
    {
        $room = Room::with('boardingHouse')->findOrFail($request->room_id);

        if (!$room->isAvailable()) {
            return redirect()->back()->with('error', 'Room is not available for booking.');
        }

        return Inertia::render('bookings/create', [
            'room' => $room,
        ]);
    }

    /**
     * Store a newly created booking.
     */
    public function store(StoreBookingRequest $request)
    {
        $room = Room::findOrFail($request->room_id);

        if (!$room->isAvailable()) {
            return redirect()->back()->with('error', 'Room is not available for booking.');
        }

        $booking = Booking::create([
            'user_id' => auth()->id(),
            'room_id' => $room->id,
            'amount' => $room->price_monthly,
            'status' => 'pending',
        ]);

        return redirect()->route('bookings.show', $booking)
            ->with('success', 'Booking created successfully! Please proceed with payment.');
    }

    /**
     * Display the specified booking.
     */
    public function show(Booking $booking)
    {
        // Ensure user can only view their own bookings (or admin can view all)
        if (!auth()->user()->isAdmin() && $booking->user_id !== auth()->id()) {
            abort(403);
        }

        $booking->load(['room.boardingHouse', 'payment', 'user']);

        return Inertia::render('bookings/show', [
            'booking' => $booking,
        ]);
    }

    /**
     * Cancel the specified booking.
     */
    public function destroy(Booking $booking)
    {
        // Ensure user can only cancel their own bookings
        if ($booking->user_id !== auth()->id()) {
            abort(403);
        }

        if ($booking->status === 'active') {
            return redirect()->back()->with('error', 'Cannot cancel an active booking.');
        }

        $booking->markAsCancelled();

        return redirect()->route('bookings.index')
            ->with('success', 'Booking cancelled successfully.');
    }
}