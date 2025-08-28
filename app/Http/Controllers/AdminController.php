<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use App\Models\Payment;
use App\Models\Room;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class AdminController extends Controller
{
    /**
     * Display the admin dashboard.
     */
    public function index()
    {
        if (!auth()->user() || !auth()->user()->isAdmin()) {
            abort(403);
        }

        $availableRooms = Room::available()->count();
        $occupiedRooms = Room::occupied()->count();
        $totalRevenue = Payment::confirmed()->sum('amount');
        
        $latestBookings = Booking::with(['user', 'room.boardingHouse', 'payment'])
            ->latest()
            ->take(10)
            ->get();

        // Monthly revenue data for chart
        $monthlyRevenue = Payment::confirmed()
            ->select(
                DB::raw('YEAR(created_at) as year'),
                DB::raw('MONTH(created_at) as month'),
                DB::raw('SUM(amount) as total')
            )
            ->groupBy('year', 'month')
            ->orderBy('year', 'desc')
            ->orderBy('month', 'desc')
            ->take(12)
            ->get()
            ->reverse()
            ->values();

        return Inertia::render('admin/dashboard', [
            'stats' => [
                'availableRooms' => $availableRooms,
                'occupiedRooms' => $occupiedRooms,
                'totalRevenue' => $totalRevenue,
            ],
            'latestBookings' => $latestBookings,
            'monthlyRevenue' => $monthlyRevenue,
        ]);
    }

    /**
     * Show payments management page.
     */
    public function show(string $type = 'payments')
    {
        if (!auth()->user() || !auth()->user()->isAdmin()) {
            abort(403);
        }

        if ($type === 'payments') {
            $payments = Payment::with(['booking.user', 'booking.room.boardingHouse'])
                ->latest()
                ->paginate(20);

            return Inertia::render('admin/payments', [
                'payments' => $payments,
            ]);
        }

        if ($type === 'reports') {
            $currentMonth = now()->format('Y-m');
            $currentMonthRevenue = Payment::confirmed()
                ->whereRaw('DATE_FORMAT(created_at, "%Y-%m") = ?', [$currentMonth])
                ->sum('amount');

            $monthlyReports = Payment::confirmed()
                ->select(
                    DB::raw('DATE_FORMAT(created_at, "%Y-%m") as month'),
                    DB::raw('SUM(amount) as total'),
                    DB::raw('COUNT(*) as count')
                )
                ->groupBy('month')
                ->orderBy('month', 'desc')
                ->take(12)
                ->get();

            return Inertia::render('admin/reports', [
                'currentMonthRevenue' => $currentMonthRevenue,
                'monthlyReports' => $monthlyReports,
            ]);
        }

        abort(404);
    }

    /**
     * Export monthly revenue report as CSV.
     */
    public function create(Request $request)
    {
        if (!auth()->user() || !auth()->user()->isAdmin()) {
            abort(403);
        }

        $month = $request->get('month', now()->format('Y-m'));
        
        $payments = Payment::confirmed()
            ->with(['booking.user', 'booking.room.boardingHouse'])
            ->whereRaw('DATE_FORMAT(created_at, "%Y-%m") = ?', [$month])
            ->orderBy('created_at')
            ->get();

        $filename = "revenue_report_{$month}.csv";
        
        $headers = [
            'Content-Type' => 'text/csv',
            'Content-Disposition' => "attachment; filename=\"{$filename}\"",
        ];

        $callback = function () use ($payments) {
            $file = fopen('php://output', 'w');
            
            // CSV Headers
            fputcsv($file, [
                'Date',
                'Booking ID',
                'User Name',
                'Boarding House',
                'Room Code',
                'Amount',
                'Payment Method',
                'Status'
            ]);

            // CSV Data
            foreach ($payments as $payment) {
                fputcsv($file, [
                    $payment->created_at->format('Y-m-d H:i:s'),
                    $payment->booking->booking_id,
                    $payment->booking->user->name,
                    $payment->booking->room->boardingHouse->name,
                    $payment->booking->room->code,
                    $payment->amount,
                    $payment->method,
                    $payment->status,
                ]);
            }

            fclose($file);
        };

        return response()->stream($callback, 200, $headers);
    }
}