<?php

namespace App\Http\Controllers;

use App\Models\BoardingHouse;
use App\Http\Controllers\Controller;
use Inertia\Inertia;

class HomeController extends Controller
{
    /**
     * Display the homepage with boarding houses.
     */
    public function index()
    {
        $boardingHouses = BoardingHouse::with(['rooms' => function ($query) {
            $query->orderBy('code');
        }])->get();

        return Inertia::render('welcome', [
            'boardingHouses' => $boardingHouses,
            'auth' => [
                'user' => auth()->user(),
            ],
        ]);
    }
}