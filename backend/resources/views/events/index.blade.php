@extends('layouts.app')

@section('title', 'Events - Event Management System')

@section('content')
<!-- Hero Section -->
<div class="hero-section">
    <div class="container">
        <div class="row align-items-center">
            <div class="col-lg-6">
                <h1 class="display-4 fw-bold mb-4">Discover Amazing Events</h1>
                <p class="lead mb-4">Join exciting events, meet new people, and create unforgettable memories.</p>
                @auth
                    <a href="{{ route('events.create') }}" class="btn btn-light btn-lg">
                        <i class="fas fa-plus me-2"></i>Create Event
                    </a>
                @else
                    <a href="{{ route('register') }}" class="btn btn-light btn-lg">
                        <i class="fas fa-user-plus me-2"></i>Get Started
                    </a>
                @endauth
            </div>
            <div class="col-lg-6">
                <div class="text-center">
                    <i class="fas fa-calendar-check fa-10x opacity-75"></i>
                </div>
            </div>
        </div>
    </div>
</div>

<!-- Events Section -->
<div class="container my-5">
    <div class="row">
        <div class="col-12">
            <h2 class="text-center mb-5">Upcoming Events</h2>
        </div>
    </div>

    @if($events->count() > 0)
        <div class="row">
            @foreach($events as $event)
                <div class="col-lg-4 col-md-6 mb-4">
                    <div class="card event-card h-100">
                        @if($event->image)
                            <img src="{{ asset('storage/' . $event->image) }}" class="card-img-top event-image" alt="{{ $event->name }}">
                        @else
                            <div class="card-img-top event-image bg-light d-flex align-items-center justify-content-center">
                                <i class="fas fa-calendar-alt fa-3x text-muted"></i>
                            </div>
                        @endif
                        
                        <div class="card-body d-flex flex-column">
                            <h5 class="card-title">{{ $event->name }}</h5>
                            <p class="card-text text-muted">{{ Str::limit($event->description, 100) }}</p>
                            
                            <div class="mt-auto">
                                <div class="row mb-3">
                                    <div class="col-6">
                                        <small class="text-muted">
                                            <i class="fas fa-calendar me-1"></i>
                                            {{ $event->event_date->format('M d, Y') }}
                                        </small>
                                    </div>
                                    <div class="col-6">
                                        <small class="text-muted">
                                            <i class="fas fa-clock me-1"></i>
                                            {{ $event->event_date->format('H:i') }}
                                        </small>
                                    </div>
                                </div>
                                
                                <div class="mb-3">
                                    <small class="text-muted">
                                        <i class="fas fa-map-marker-alt me-1"></i>
                                        {{ $event->location }}
                                    </small>
                                </div>
                                
                                <div class="mb-3">
                                    <small class="text-muted">
                                        <i class="fas fa-users me-1"></i>
                                        {{ $event->participants->count() }} participants
                                    </small>
                                </div>
                                
                                <div class="d-flex justify-content-between align-items-center">
                                    <a href="{{ route('events.show', $event) }}" class="btn btn-primary btn-sm">
                                        View Details
                                    </a>
                                    <small class="text-muted">
                                        by {{ $event->user->name }}
                                    </small>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            @endforeach
        </div>
        
        <!-- Pagination -->
        <div class="d-flex justify-content-center mt-5">
            {{ $events->links() }}
        </div>
    @else
        <div class="text-center py-5">
            <i class="fas fa-calendar-times fa-5x text-muted mb-4"></i>
            <h3>No Events Yet</h3>
            <p class="text-muted">Be the first to create an amazing event!</p>
            @auth
                <a href="{{ route('events.create') }}" class="btn btn-primary">
                    <i class="fas fa-plus me-2"></i>Create First Event
                </a>
            @else
                <a href="{{ route('register') }}" class="btn btn-primary">
                    <i class="fas fa-user-plus me-2"></i>Register to Create Events
                </a>
            @endauth
        </div>
    @endif
</div>
@endsection

