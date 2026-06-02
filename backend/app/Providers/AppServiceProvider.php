<?php

namespace App\Providers;

use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    public function register(): void {}

    public function boot(): void
    {
        $this->configureRateLimiting();
    }

    protected function configureRateLimiting(): void
    {
        // Formulaire contact : 5 soumissions / 10 minutes par IP
        RateLimiter::for('contact', function (Request $request) {
            return Limit::perMinutes(10, 5)
                ->by($request->ip())
                ->response(function () {
                    return response()->json([
                        'message' => 'Trop de tentatives. Veuillez patienter quelques minutes avant de réessayer.',
                    ], 429);
                });
        });

        // Formulaire devis : 3 soumissions / 10 minutes par IP
        RateLimiter::for('devis', function (Request $request) {
            return Limit::perMinutes(10, 3)
                ->by($request->ip())
                ->response(function () {
                    return response()->json([
                        'message' => 'Trop de tentatives. Veuillez patienter quelques minutes avant de réessayer.',
                    ], 429);
                });
        });
    }
}
