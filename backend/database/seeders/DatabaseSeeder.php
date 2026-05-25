Complaint::create([
    'tracking_number' => 'TRK-0001',
    'user_id' => $user->id,
    'type' => 'Internet issue',
    'zone' => 'Rabat',
    'description' => 'No internet connection',
    'status' => 'pending',
]);

Complaint::create([
    'tracking_number' => 'TRK-0002',
    'user_id' => $user->id,
    'type' => 'Water issue',
    'zone' => 'Casablanca',
    'description' => 'Water leakage in bathroom',
    'status' => 'processing',
]);

Complaint::create([
    'tracking_number' => 'TRK-0003',
    'user_id' => $user->id,
    'type' => 'Electricity issue',
    'zone' => 'Marrakech',
    'description' => 'Power cuts daily',
    'status' => 'resolved',
]);