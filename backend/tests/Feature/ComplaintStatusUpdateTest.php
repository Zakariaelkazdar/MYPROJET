<?php

namespace Tests\Feature;

use App\Models\Complaint;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ComplaintStatusUpdateTest extends TestCase
{
    use RefreshDatabase;

    public function test_admin_can_update_a_complaint_status(): void
    {
        $admin = User::factory()->create([
            'is_admin' => true,
        ]);

        $complaint = Complaint::create([
            'tracking_number' => 'RCL-TEST01',
            'user_id' => $admin->id,
            'anonymous_phone' => '0612345678',
            'type' => 'routes',
            'zone' => 'Centre',
            'description' => 'A test complaint description for status updates.',
            'status' => 'pending',
        ]);

        $response = $this
            ->actingAs($admin)
            ->patch(route('admin.reclamations.updateStatus', $complaint), [
                'status' => 'resolved',
            ]);

        $response->assertRedirect();

        $this->assertDatabaseHas('complaints', [
            'id' => $complaint->id,
            'status' => 'resolved',
        ]);
    }
}
