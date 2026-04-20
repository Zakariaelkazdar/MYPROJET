<?php

namespace App\Http\Controllers;

use App\Models\Complaint;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(Request $request): Response
    {
        $total = Complaint::count();
        $byStatus = Complaint::selectRaw('status, count(*) as count')
            ->groupBy('status')
            ->pluck('count', 'status')
            ->toArray();

        $byType = Complaint::selectRaw('type, count(*) as count')
            ->groupBy('type')
            ->pluck('count', 'type')
            ->toArray();

        $byZone = Complaint::selectRaw('zone, count(*) as count')
            ->groupBy('zone')
            ->orderByDesc('count')
            ->limit(5)
            ->get()
            ->map(fn ($item) => ['zone' => $item->zone ?: 'غير محددة', 'count' => $item->count]);

        $monthly = Complaint::selectRaw('DATE_FORMAT(created_at, "%Y-%m") as month, count(*) as count')
            ->groupBy('month')
            ->orderBy('month')
            ->get()
            ->mapWithKeys(fn ($item) => [$item->month => $item->count]);

        return Inertia::render('dashboard', [
            'total' => $total,
            'statusCounts' => $byStatus,
            'typeCounts' => $byType,
            'zoneStats' => $byZone,
            'monthly' => $monthly,
            'statusLabels' => [
                'pending' => 'قيد المعالجة',
                'processing' => 'معالجة',
                'resolved' => 'تمت المعالجة',
                'rejected' => 'مرفوضة',
            ],
        ]);
    }
}
