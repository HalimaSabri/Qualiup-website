<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::create('appointments', function (Blueprint $table) {
            $table->id();
            $table->string('name')->nullable();
            $table->string('email')->nullable();
            $table->dateTime('appointment_date')->nullable();
            $table->timestamps(); // important !
        });
    }

    public function down()
    {
        Schema::dropIfExists('appointments');
    }
};
