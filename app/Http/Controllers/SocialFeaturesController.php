<?php

namespace App\Http\Controllers;

use App\Services\SocialFeatures;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class SocialFeaturesController extends Controller
{
    public function __construct(protected SocialFeatures $features) {}

    /**
     * Which of stories and chats are on, for everyone (guests included) so
     * the app can hide what's switched off.
     */
    public function show(): JsonResponse
    {
        return response()
            ->json(['data' => $this->features->all()]);
    }

    /**
     * The admin's switches. Either or both may be sent.
     */
    public function update(Request $request): JsonResponse
    {
        $validated = $request->validate([
            SocialFeatures::STORIES => ['required_without:'.SocialFeatures::CHATS, 'boolean'],
            SocialFeatures::CHATS => ['required_without:'.SocialFeatures::STORIES, 'boolean'],
        ]);

        collect($validated)
            ->each(fn ($enabled, string $feature) => $this->features->setEnabled($feature, (bool) $enabled));

        return response()
            ->json([
                'message' => collect($validated)
                    ->map(fn ($enabled, string $feature) => Str::ucfirst($feature).($enabled ? ' turned on' : ' turned off'))
                    ->implode(', '),
                'data' => $this->features->all(),
            ]);
    }
}
