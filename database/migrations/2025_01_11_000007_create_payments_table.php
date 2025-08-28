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
        Schema::create('payments', function (Blueprint $table) {
            $table->id();
            $table->foreignId('booking_id')->constrained()->onDelete('cascade');
            $table->decimal('amount', 10, 2)->comment('Payment amount');
            $table->string('method')->default('transfer')->comment('Payment method');
            $table->enum('status', ['pending', 'confirmed', 'failed'])->default('pending');
            $table->string('receipt_path')->nullable()->comment('Path to transfer receipt image');
            $table->text('notes')->nullable()->comment('Additional payment notes');
            $table->timestamps();
            
            // Indexes
            $table->index('booking_id');
            $table->index('status');
            $table->index('created_at');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('payments');
    }
};