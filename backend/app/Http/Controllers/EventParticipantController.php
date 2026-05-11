<?php

namespace App\Http\Controllers;

use App\Models\Event;
use App\Models\EventParticipant;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Mail;
use App\Mail\EventNotification;

class EventParticipantController extends Controller
{
    /**
     * Register user for an event
     */
    public function register(Request $request, Event $event)
    {
        $user = Auth::user();
        
        // Check if user is already registered
        $existingParticipant = EventParticipant::where('event_id', $event->id)
                                               ->where('user_id', $user->id)
                                               ->first();

        if ($existingParticipant) {
            return redirect()->back()->with('error', 'You are already registered for this event!');
        }

        // Register user for the event
        EventParticipant::create([
            'event_id' => $event->id,
            'user_id' => $user->id,
            'status' => 'registered'
        ]);

        // Send notification email to event creator
        Mail::to($event->user->email)->send(new EventNotification($event, 'participant_registered', $user));

        return redirect()->back()->with('success', 'Successfully registered for the event!');
    }

    /**
     * Unregister user from an event
     */
    public function unregister(Event $event)
    {
        $user = Auth::user();
        
        $participant = EventParticipant::where('event_id', $event->id)
                                      ->where('user_id', $user->id)
                                      ->first();

        if (!$participant) {
            return redirect()->back()->with('error', 'You are not registered for this event!');
        }

        $participant->delete();

        return redirect()->back()->with('success', 'Successfully unregistered from the event!');
    }

    /**
     * Get participants for an event (for event creator)
     */
    public function participants(Event $event)
    {
        $this->authorize('viewParticipants', $event);
        
        $participants = $event->participants()->with('user')->get();
        
        return view('events.participants', compact('event', 'participants'));
    }

    /**
     * Update participant status
     */
    public function updateStatus(Request $request, Event $event, EventParticipant $participant)
    {
        $this->authorize('updateParticipant', $event);
        
        $request->validate([
            'status' => 'required|in:registered,confirmed,cancelled'
        ]);

        $participant->update(['status' => $request->status]);

        // Send notification email to participant
        Mail::to($participant->user->email)->send(new EventNotification($event, 'status_updated', $participant->user));

        return redirect()->back()->with('success', 'Participant status updated successfully!');
    }
}
