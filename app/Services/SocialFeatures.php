<?php

namespace App\Services;

use App\Models\Setting;

/**
 * The admin's on/off switches for stories and chats, kept in the settings
 * table so they can be flipped without a deploy. Each is on until an admin
 * turns it off.
 */
class SocialFeatures
{
    public const STORIES = 'stories';

    public const CHATS = 'chats';

    public const FEATURES = [self::STORIES, self::CHATS];

    public function enabled(string $feature): bool
    {
        // Through the model, so the JSON cast turns the stored value back
        // into a bool (a raw "false" string would read as true).
        return (bool) (Setting::query()
            ->where('key', $this->settingKey($feature))
            ->first()
            ?->value ?? true);
    }

    public function setEnabled(string $feature, bool $enabled): void
    {
        Setting::query()
            ->updateOrCreate(
                ['key' => $this->settingKey($feature)],
                ['value' => $enabled],
            );
    }

    /**
     * @return array{stories: bool, chats: bool}
     */
    public function all(): array
    {
        return collect(self::FEATURES)
            ->mapWithKeys(fn (string $feature) => [$feature => $this->enabled($feature)])
            ->all();
    }

    protected function settingKey(string $feature): string
    {
        return "{$feature}_enabled";
    }
}
