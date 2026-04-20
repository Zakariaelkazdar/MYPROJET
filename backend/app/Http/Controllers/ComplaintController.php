<?php

namespace App\Http\Controllers;

use App\Models\Complaint;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Redirect;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\DB;

class ComplaintController extends Controller
{
    public function create(): Response
    {
        $total = Complaint::count();
        $resolved = Complaint::where('status', 'resolved')->count();
        $processing = Complaint::whereIn('status', ['pending', 'processing'])->count();
        $latestTrackedComplaint = Complaint::latest()->first();

        return Inertia::render('complaints/submit', [
            'types' => [
                'proprete' => 'نظافة',
                'eclairage' => 'إنارة',
                'routes' => 'طرق',
                'eau' => 'ماء',
                'autre' => 'أخرى',
            ],
            'stats' => [
                'total' => $total,
                'resolved' => $resolved,
                'processing' => $processing,
                'satisfaction' => $total > 0 ? (int) round(($resolved / $total) * 100) : 0,
            ],
            'recentComplaints' => Complaint::latest()
                ->take(4)
                ->get(['tracking_number', 'type', 'status', 'created_at'])
                ->map(fn (Complaint $complaint) => [
                    'tracking_number' => $complaint->tracking_number,
                    'type' => $complaint->type,
                    'status' => $complaint->status,
                    'created_at' => $complaint->created_at?->toISOString(),
                ]),
            'featuredComplaint' => $latestTrackedComplaint
                ? [
                    'tracking_number' => $latestTrackedComplaint->tracking_number,
                    'status' => $latestTrackedComplaint->status,
                    'created_at' => $latestTrackedComplaint->created_at?->toISOString(),
                    'description' => $latestTrackedComplaint->description,
                ]
                : null,
            'statusLabels' => $this->statusLabels(),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        Log::info('ComplaintController@store: Starting complaint submission', [
            'request_data' => $request->all(),
            'user_id' => auth()->id(),
            'has_file' => $request->hasFile('photo'),
            'db_connection' => DB::getDefaultConnection(),
            'db_name' => DB::getDatabaseName()
        ]);

        // Convert location coordinates to numbers if they exist
        if ($request->has('location_lat') && is_string($request->location_lat)) {
            $latValue = trim($request->location_lat);
            $request->merge(['location_lat' => $latValue === '' ? null : (float) $latValue]);
        }
        if ($request->has('location_lng') && is_string($request->location_lng)) {
            $lngValue = trim($request->location_lng);
            $request->merge(['location_lng' => $lngValue === '' ? null : (float) $lngValue]);
        }

        Log::info('ComplaintController@store: After coordinate conversion', [
            'location_lat' => $request->location_lat,
            'location_lng' => $request->location_lng,
            'lat_type' => gettype($request->location_lat),
            'lng_type' => gettype($request->location_lng)
        ]);

        $request->validate([
            'name' => 'nullable|string|max:255',
            'email' => 'nullable|string|email|max:255',
            'phone' => 'required|string|max:30',
            'type' => 'required|string|max:100',
            'description' => 'required|string|min:10',
            'zone' => 'nullable|string|max:255',
            'location_text' => 'nullable|string|max:255',
            'location_lat' => 'nullable|numeric',
            'location_lng' => 'nullable|numeric',
            'photo' => 'nullable|image|max:5120',
        ]);

        Log::info('ComplaintController@store: Validation passed');

        $photoPath = null;
        if ($request->hasFile('photo')) {
            $photoPath = $request->file('photo')->store('complaints', 'public');
            Log::info('ComplaintController@store: Photo uploaded', ['photo_path' => $photoPath]);
        }

        $complaintData = [
            'tracking_number' => $this->generateTrackingNumber(),
            'user_id' => auth()->id(),
            'anonymous_phone' => $request->phone,
            'type' => $request->type,
            'zone' => $request->zone,
            'description' => $request->description,
            'photo_path' => $photoPath,
            'location_text' => $request->location_text,
            'location_lat' => $request->location_lat,
            'location_lng' => $request->location_lng,
            'status' => 'pending',
        ];

        Log::info('ComplaintController@store: Attempting to create complaint', $complaintData);

        try {
            $complaint = Complaint::create($complaintData);
        } catch (\Exception $e) {
            Log::error('ComplaintController@store: Failed to create complaint', [
                'error' => $e->getMessage(),
                'data' => $complaintData
            ]);
            return Redirect::back()->withErrors(['error' => 'حدث خطأ أثناء حفظ الشكوى. يرجى المحاولة مرة أخرى.']);
        }

        Log::info('ComplaintController@store: Complaint created', [
            'complaint_id' => $complaint->id,
            'tracking_number' => $complaint->tracking_number,
            'saved' => $complaint->exists
        ]);

        // Verify the complaint was actually saved
        $savedComplaint = Complaint::find($complaint->id);
        Log::info('ComplaintController@store: Verification check', [
            'found_in_db' => $savedComplaint ? true : false,
            'db_count' => Complaint::count()
        ]);

        return Redirect::route('complaints.create')
            ->with('success', 'تم إرسال الشكوى بنجاح.')
            ->with('tracking_number', $complaint->tracking_number);
    }

    public function findByTrackingNumber(Request $request): RedirectResponse
    {
        $request->validate([
            'tracking_number' => 'required|string|max:50',
        ]);

        $trackingNumber = strtoupper(trim((string) $request->tracking_number));

        $complaint = Complaint::where('tracking_number', $trackingNumber)->first();

        if (! $complaint) {
            return Redirect::route('complaints.create')
                ->with('error', 'لم نتمكن من العثور على شكوى بهذا الرقم.')
                ->with('tracking_lookup', $trackingNumber);
        }

        return Redirect::route('complaints.track.show', ['trackingNumber' => $complaint->tracking_number]);
    }

    public function showTracking(string $trackingNumber): Response|RedirectResponse
    {
        $complaint = Complaint::where('tracking_number', strtoupper($trackingNumber))->first();

        if (! $complaint) {
            return Redirect::route('complaints.create')
                ->with('error', 'لم نتمكن من العثور على الشكوى المطلوبة.');
        }

        return Inertia::render('complaints/track', [
            'complaint' => $complaint,
            'statusLabels' => $this->statusLabels(),
        ]);
    }

    public function show(Complaint $complaint): Response
    {
        return Inertia::render('complaints/show', [
            'complaint' => $complaint->load('user'),
            'statusLabels' => $this->statusLabels(),
        ]);
    }

    public function userComplaints(Request $request): Response
    {
        $user = auth()->user();
        
        $query = Complaint::where('user_id', $user->id);

        if ($request->filled('type')) {
            $query->where('type', $request->type);
        }

        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        $complaints = $query->latest()->paginate(12)->withQueryString();

        return Inertia::render('complaints/user-complaints', [
            'complaints' => $complaints,
            'filters' => $request->only(['type', 'status']),
            'types' => [
                'proprete' => 'نظافة',
                'eclairage' => 'إنارة',
                'routes' => 'طرق',
                'eau' => 'ماء',
                'autre' => 'أخرى',
            ],
            'statusLabels' => $this->statusLabels(),
        ]);
    }

    public function index(Request $request): Response
    {
        $query = Complaint::query();

        if ($request->filled('type')) {
            $query->where('type', $request->type);
        }

        if ($request->filled('zone')) {
            $query->where('zone', 'like', '%'.$request->zone.'%');
        }

        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        $complaints = $query->latest()->paginate(12)->withQueryString();

        return Inertia::render('complaints/index', [
            'complaints' => $complaints,
            'filters' => $request->only(['type', 'zone', 'status']),
            'types' => [
                'proprete' => 'نظافة',
                'eclairage' => 'إنارة',
                'routes' => 'طرق',
                'eau' => 'ماء',
                'autre' => 'أخرى',
            ],
            'statusLabels' => $this->statusLabels(),
        ]);
    }

    public function updateStatus(Request $request, Complaint $complaint): RedirectResponse
    {
        $request->validate([
            'status' => 'required|in:pending,processing,resolved,rejected',
        ]);

        $complaint->update(['status' => $request->status]);

        return Redirect::back()->with('success', 'تم تحديث حالة الشكوى بنجاح.');
    }

    public function respond(Request $request, Complaint $complaint): RedirectResponse
    {
        $request->validate([
            'admin_response' => 'required|string|min:5',
        ]);

        $complaint->update(['admin_response' => $request->admin_response]);

        return Redirect::back()->with('success', 'تم إرسال الرد إلى المواطن.');
    }

    public function export()
    {
        $complaints = Complaint::orderBy('created_at', 'desc')->get();
        $csv = "رقم الشكوى,النوع,المنطقة,الحالة,تاريخ الإنشاء,الهاتف,الوصف\n";

        foreach ($complaints as $complaint) {
            $csv .= sprintf(
                '%s,%s,%s,%s,%s,%s,%s\n',
                $complaint->tracking_number,
                $complaint->type,
                $complaint->zone,
                $complaint->status,
                $complaint->created_at->toDateString(),
                $complaint->anonymous_phone,
                str_replace(["\n", "\r"], [' ', ''], $complaint->description)
            );
        }

        return response($csv, 200, [
            'Content-Type' => 'text/csv; charset=UTF-8',
            'Content-Disposition' => 'attachment; filename="reclamations.csv"',
        ]);
    }

    private function generateTrackingNumber(): string
    {
        do {
            $number = 'RCL-'.strtoupper(Str::random(6));
        } while (Complaint::where('tracking_number', $number)->exists());

        return $number;
    }

    private function statusLabels(): array
    {
        return [
            'pending' => '🟡 قيد المعالجة',
            'processing' => '🔵 معالجة',
            'resolved' => '✅ معالجة',
            'rejected' => '🔴 مرفوضة',
        ];
    }
}
