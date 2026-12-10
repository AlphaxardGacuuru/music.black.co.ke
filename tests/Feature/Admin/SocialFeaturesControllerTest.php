<?php

namespace Tests\Feature\Admin;

use App\Jobs\PostDailyStoryJob;
use App\Models\Story;
use App\Models\User;
use App\Services\SocialFeatures;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class SocialFeaturesControllerTest extends TestCase
{
    use RefreshDatabase;

    private function admin(): User
    {
        return User::factory()
            ->create(['email' => config('admin.email')]);
    }

    public function test_stories_and_chats_are_on_until_an_admin_turns_them_off(): void
    {
        $this->getJson('/api/social-features')
            ->assertOk()
            ->assertJsonPath('data.stories', true)
            ->assertJsonPath('data.chats', true);
    }

    public function test_an_admin_can_turn_each_feature_off_and_back_on(): void
    {
        $admin = $this->admin();

        $this->actingAs($admin, 'sanctum')
            ->putJson('/api/admin/social-features', ['stories' => false])
            ->assertOk()
            ->assertJsonPath('message', 'Stories turned off')
            ->assertJsonPath('data.stories', false)
            ->assertJsonPath('data.chats', true);

        $this->actingAs($admin, 'sanctum')
            ->putJson('/api/admin/social-features', ['chats' => false])
            ->assertOk()
            ->assertJsonPath('message', 'Chats turned off')
            ->assertJsonPath('data.chats', false);

        $this->getJson('/api/social-features')
            ->assertJsonPath('data.stories', false)
            ->assertJsonPath('data.chats', false);

        $this->actingAs($admin, 'sanctum')
            ->putJson('/api/admin/social-features', ['stories' => true, 'chats' => true])
            ->assertOk()
            ->assertJsonPath('message', 'Stories turned on, Chats turned on')
            ->assertJsonPath('data.stories', true)
            ->assertJsonPath('data.chats', true);
    }

    public function test_the_switch_needs_at_least_one_boolean(): void
    {
        $admin = $this->admin();

        $this->actingAs($admin, 'sanctum')
            ->putJson('/api/admin/social-features', [])
            ->assertUnprocessable()
            ->assertJsonValidationErrors(['stories', 'chats']);

        $this->actingAs($admin, 'sanctum')
            ->putJson('/api/admin/social-features', ['stories' => 'nope'])
            ->assertUnprocessable()
            ->assertJsonValidationErrors('stories');
    }

    public function test_non_admins_cannot_use_the_switch(): void
    {
        $this->actingAs(User::factory()->create(), 'sanctum')
            ->putJson('/api/admin/social-features', ['stories' => false])
            ->assertForbidden();

        $this->assertTrue(app(SocialFeatures::class)->enabled(SocialFeatures::STORIES));
    }

    public function test_story_routes_are_refused_while_stories_are_off(): void
    {
        app(SocialFeatures::class)->setEnabled(SocialFeatures::STORIES, false);
        $user = User::factory()->create();

        $this->getJson('/api/stories')
            ->assertForbidden()
            ->assertJsonPath('message', 'Stories Are Turned Off');

        $this->actingAs($user, 'sanctum')
            ->postJson('/api/stories', [])
            ->assertForbidden();

        $this->actingAs($user, 'sanctum')
            ->postJson('/api/filepond/stories')
            ->assertForbidden();

        // Chats are unaffected.
        $this->getJson('/api/chats')
            ->assertOk();
    }

    public function test_chat_routes_are_refused_while_chats_are_off(): void
    {
        app(SocialFeatures::class)->setEnabled(SocialFeatures::CHATS, false);
        $user = User::factory()->create();

        $this->getJson('/api/chats')
            ->assertForbidden()
            ->assertJsonPath('message', 'Chats Are Turned Off');

        $this->actingAs($user, 'sanctum')
            ->postJson('/api/chats', ['to' => User::factory()->create()->username, 'text' => 'Yo'])
            ->assertForbidden();

        $this->actingAs($user, 'sanctum')
            ->postJson('/api/filepond/chats')
            ->assertForbidden();

        // Stories are unaffected.
        $this->getJson('/api/stories')
            ->assertOk();
    }

    public function test_the_daily_story_is_not_posted_while_stories_are_off(): void
    {
        app(SocialFeatures::class)->setEnabled(SocialFeatures::STORIES, false);

        PostDailyStoryJob::dispatchSync();

        $this->assertSame(0, Story::query()->count());
    }
}
