<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Event;
use App\Models\EventParticipant;
use Illuminate\Support\Facades\Hash;

class EventSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Create sample users
        $user1 = User::create([
            'name' => 'John Doe',
            'email' => 'john@example.com',
            'password' => Hash::make('password'),
        ]);

        $user2 = User::create([
            'name' => 'Jane Smith',
            'email' => 'jane@example.com',
            'password' => Hash::make('password'),
        ]);

        $user3 = User::create([
            'name' => 'Mike Johnson',
            'email' => 'mike@example.com',
            'password' => Hash::make('password'),
        ]);

        // Create sample events
        $event1 = Event::create([
            'name' => 'Tech Conference 2024',
            'description' => 'Join us for an exciting tech conference featuring the latest innovations in software development, AI, and cloud computing.',
            'event_date' => now()->addDays(30),
            'location' => 'Convention Center, Downtown',
            'user_id' => $user1->id,
        ]);

        $event2 = Event::create([
            'name' => 'Networking Meetup',
            'description' => 'A casual networking event for professionals to connect and share ideas.',
            'event_date' => now()->addDays(15),
            'location' => 'Coffee Shop, Main Street',
            'user_id' => $user2->id,
        ]);

        $event3 = Event::create([
            'name' => 'Workshop: Web Development',
            'description' => 'Learn modern web development techniques including React, Node.js, and database design.',
            'event_date' => now()->addDays(45),
            'location' => 'Tech Hub, Innovation District',
            'user_id' => $user3->id,
        ]);

        // Create sample participants
        EventParticipant::create([
            'event_id' => $event1->id,
            'user_id' => $user2->id,
            'status' => 'registered',
        ]);

        EventParticipant::create([
            'event_id' => $event1->id,
            'user_id' => $user3->id,
            'status' => 'confirmed',
        ]);

        EventParticipant::create([
            'event_id' => $event2->id,
            'user_id' => $user1->id,
            'status' => 'registered',
        ]);

        EventParticipant::create([
            'event_id' => $event3->id,
            'user_id' => $user1->id,
            'status' => 'registered',
        ]);

        EventParticipant::create([
            'event_id' => $event3->id,
            'user_id' => $user2->id,
            'status' => 'confirmed',
        ]);
    }
}
