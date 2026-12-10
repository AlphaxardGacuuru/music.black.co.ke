<?php

namespace App\Http\Middleware;

use App\Services\SocialFeatures;
use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Symfony\Component\HttpFoundation\Response;

class EnsureSocialFeatureEnabled
{
    public function __construct(protected SocialFeatures $features) {}

    /**
     * Refuse a stories or chats request while an admin has that feature off.
     */
    public function handle(Request $request, Closure $next, string $feature): Response
    {
        if (! $this->features->enabled($feature)) {
            abort(403, Str::of($feature)->ucfirst()->append(' Are Turned Off')->toString());
        }

        return $next($request);
    }
}
