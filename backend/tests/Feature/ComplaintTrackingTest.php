<?php

namespace Tests\Feature;

use App\Models\Complaint;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ComplaintTrackingTest extends TestCase
{
    use RefreshDatabase;

    public function test_store_returns_to_submit_page_with_tracking_number(): void
    {
        $response = $this->post(route('complaints.store'), [
            'phone' => '0612345678',
            'type' => 'routes',
            'description' => 'A valid complaint description with enough detail.',
            'zone' => 'Centre',
        ]);

        $response->assertRedirect(route('complaints.create'));
        $response->assertSessionHas('tracking_number');

        $this->assertDatabaseCount('complaints', 1);
    }

    public function test_tracking_lookup_redirects_to_public_tracking_page(): void
    {
        Complaint::create([
            'tracking_number' => 'RCL-TRACK1',
            'anonymous_phone' => '0612345678',
            'type' => 'routes',
            'zone' => 'Centre',
            'description' => 'A test complaint description for public tracking.',
            'status' => 'pending',
        ]);

        $response = $this->post(route('complaints.track.find'), [
            'tracking_number' => 'rcl-track1',
        ]);

        $response->assertRedirect(route('complaints.track.show', ['trackingNumber' => 'RCL-TRACK1']));
    }
}
