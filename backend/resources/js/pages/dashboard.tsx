import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { FileText, Users, BarChart3, AlertCircle } from 'lucide-react';

interface DashboardProps {
    total: number;
    statusCounts: Record<string, number>;
    typeCounts: Record<string, number>;
    zoneStats: { zone: string; count: number }[];
    monthly: Record<string, number>;
    statusLabels: Record<string, string>;
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'لوحة التحكم',
        href: '/dashboard',
    },
];

export default function Dashboard({ total, statusCounts, typeCounts, zoneStats, monthly, statusLabels }: DashboardProps) {
    const pendingCount = statusCounts.pending || 0;
    const processingCount = statusCounts.processing || 0;

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="لوحة تحكم الإدارة" />

            {/* Header */}
            <div className="mb-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">لوحة تحكم الإدارة</h1>
                        <p className="mt-2 text-slate-600 dark:text-slate-300">مراقبة وإدارة شكاوى المواطنين</p>
                    </div>
                    <div className="flex gap-3">
                        <Link href={route('admin.reclamations.index')}>
                            <Button className="bg-blue-600 hover:bg-blue-700">
                                <FileText className="mr-2 h-4 w-4" />
                                إدارة الشكاوى
                            </Button>
                        </Link>
                        <Link href={route('admin.reclamations.export')}>
                            <Button variant="outline">
                                <BarChart3 className="mr-2 h-4 w-4" />
                                تصدير البيانات
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>

            {/* Quick Actions */}
            <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <Link href={route('admin.reclamations.index')} className="block">
                    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow dark:border-slate-700 dark:bg-slate-900">
                        <div className="flex items-center gap-3">
                            <div className="rounded-full bg-blue-100 p-3 dark:bg-blue-900">
                                <FileText className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                            </div>
                            <div>
                                <p className="font-medium text-slate-900 dark:text-white">جميع الشكاوى</p>
                                <p className="text-sm text-slate-500 dark:text-slate-400">عرض وإدارة</p>
                            </div>
                        </div>
                    </div>
                </Link>

                <Link href={`${route('admin.reclamations.index')}?status=pending`} className="block">
                    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow dark:border-slate-700 dark:bg-slate-900">
                        <div className="flex items-center gap-3">
                            <div className="rounded-full bg-yellow-100 p-3 dark:bg-yellow-900">
                                <AlertCircle className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
                            </div>
                            <div>
                                <p className="font-medium text-slate-900 dark:text-white">قيد المعالجة</p>
                                <p className="text-sm text-slate-500 dark:text-slate-400">{pendingCount} شكوى</p>
                            </div>
                        </div>
                    </div>
                </Link>

                <Link href={`${route('admin.reclamations.index')}?status=processing`} className="block">
                    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow dark:border-slate-700 dark:bg-slate-900">
                        <div className="flex items-center gap-3">
                            <div className="rounded-full bg-orange-100 p-3 dark:bg-orange-900">
                                <Users className="h-6 w-6 text-orange-600 dark:text-orange-400" />
                            </div>
                            <div>
                                <p className="font-medium text-slate-900 dark:text-white">قيد المعالجة</p>
                                <p className="text-sm text-slate-500 dark:text-slate-400">{processingCount} شكوى</p>
                            </div>
                        </div>
                    </div>
                </Link>

                <Link href={route('admin.reclamations.export')} className="block">
                    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow dark:border-slate-700 dark:bg-slate-900">
                        <div className="flex items-center gap-3">
                            <div className="rounded-full bg-green-100 p-3 dark:bg-green-900">
                                <BarChart3 className="h-6 w-6 text-green-600 dark:text-green-400" />
                            </div>
                            <div>
                                <p className="font-medium text-slate-900 dark:text-white">التقارير</p>
                                <p className="text-sm text-slate-500 dark:text-slate-400">تصدير البيانات</p>
                            </div>
                        </div>
                    </div>
                </Link>
            </div>

            {/* Statistics Cards */}
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4 mb-6">
                <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400">مجموع الشكاوى</p>
                    <p className="mt-3 text-3xl font-semibold text-slate-900 dark:text-white">{total}</p>
                </div>
                {Object.entries(statusCounts).map(([status, count]) => (
                    <div key={status} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
                        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{statusLabels[status] || status}</p>
                        <p className="mt-3 text-3xl font-semibold text-slate-900 dark:text-white">{count}</p>
                    </div>
                ))}
            </div>

            <div className="grid gap-6 xl:grid-cols-2">
                <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
                    <h2 className="text-lg font-semibold text-slate-900 dark:text-white">أكثر أنواع الشكاوى</h2>
                    <div className="mt-4 space-y-3">
                        {Object.entries(typeCounts).slice(0, 5).map(([type, count]) => (
                            <div key={type} className="flex items-center justify-between rounded-2xl bg-slate-50 p-4 dark:bg-slate-950">
                                <span className="text-slate-900 dark:text-white">{type}</span>
                                <span className="font-semibold text-slate-700 dark:text-slate-300">{count}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
                    <h2 className="text-lg font-semibold text-slate-900 dark:text-white">أكثر الأحياء تضرراً</h2>
                    <div className="mt-4 space-y-3">
                        {zoneStats.slice(0, 5).map((zone) => (
                            <div key={zone.zone} className="flex items-center justify-between rounded-2xl bg-slate-50 p-4 dark:bg-slate-950">
                                <span className="text-slate-900 dark:text-white">{zone.zone}</span>
                                <span className="font-semibold text-slate-700 dark:text-slate-300">{zone.count}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
                <h2 className="text-lg font-semibold text-slate-900 dark:text-white">الشكاوى شهرياً</h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
                    {Object.entries(monthly).slice(-6).map(([month, count]) => (
                        <div key={month} className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-950">
                            <p className="text-sm text-slate-500 dark:text-slate-400">{month}</p>
                            <p className="mt-2 text-xl font-semibold text-slate-900 dark:text-white">{count}</p>
                        </div>
                    ))}
                </div>
            </div>
        </AppLayout>
    );
}
