<?php
namespace App\Http;
class Kernel extends HttpKernel
{
    // ... other code ...

    protected $middlewareGroups = [
        'api' => [
            \Laravel\Sanctum\Http\Middleware\EnsureFrontendRequestsAreStateful::class,
            'throttle:api',
            \Illuminate\Routing\Middleware\SubstituteBindings::class,
        ],
        // ... other groups ...
    ];

    

    // ... other code ...
}