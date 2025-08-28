<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('bookings', function (Blueprint $table) {
            $table->id();
            $table->string('booking_id')->unique()->comment('Unique booking ID in format BK-YYYYMMDD-NNN');
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->foreignId('room_id')->constrained()->onDelete('cascade');
            $table->enum('status', ['pending', 'active', 'cancelled'])->default('pending');
            $table->date('check_in_date')->nullable()->comment('Date when user checked in');
            $table->decimal('amount', 10, 2)->comment('Total booking amount');
            $table->timestamps();
            
            // Indexes
            $table->index('user_id');
            $table->index('room_id');
            $table->index('status');
            $table->index('booking_id');
            $table->index('created_at');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('bookings');
    }
};