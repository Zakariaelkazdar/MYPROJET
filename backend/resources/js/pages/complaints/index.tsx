import { Head, Link, usePage } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { type BreadcrumbItem } from '@/types';
import { useState } from 'react';

interface Complaint {
    id: number;
    tracking_number: string;
    type: string;
    zone: string | null;
    status: string;
    created_at: string;
    anonymous_phone: string | null;
}

interface IndexProps {
    complaints: {
        data: Complaint[];
        links: { label: string; url: string | null; active: boolean }[];
        current_page: number;
        last_page: number;
        total: number;
    };
    filters: { type?: string; zone?: string; status?: string };
    types: Record<string, string>;
    statusLabels: Record<string, string>;
}

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'لوحة التحكم', href: '/dashboard' },
    { title: 'الشكاوى', href: '/admin/reclamations' },
];

export default function ComplaintIndex({ complaints, filters, types, statusLabels }: IndexProps) {
    const [selectedType, setSelectedType] = useState<string>(filters.type || '');
    const [selectedZone, setSelectedZone] = useState<string>(filters.zone || '');
    const [selectedStatus, setSelectedStatus] = useState<string>(filters.status || '');

    const applyFilters = () => {
        const params = new URLSearchParams();
        if (selectedType) params.set('type', selectedType);
        if (selectedZone) params.set('zone', selectedZone);
        if (selectedStatus) params.set('status', selectedStatus);
        window.location.href = `${route('admin.reclamations.index')}?${params.toString()}`;
    };

    const clearFilters = () => {
        window.location.href = route('admin.reclamations.index');
    };

    const getStatusColor = (status: string): string => {
        const colors: Record<string, string> = {
            pending: 'bg-yellow-100 text-yellow-800',
            processing: 'bg-blue-100 text-blue-800',
            resolved: 'bg-green-100 text-green-800',
            rejected: 'bg-red-100 text-red-800',
        };
        return colors[status] || 'bg-gray-100 text-gray-800';
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="إدارة الشكاوى" />
            <div className="space-y-6">
                {/* Header */}
                <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">إدارة الشكاوى</h1>
                            <p className="mt-2 text-slate-600 dark:text-slate-300">مراجعة ومعالجة شكاوى المواطنين</p>
                        </div>
                        <Link href={route('admin.reclamations.export')} className="inline-flex items-center rounded-md bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700">
                            📊 تصدير CSV
                        </Link>
                    </div>
                </div>

                {/* Filters */}
                <div className="grid gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
                    <h2 className="text-lg font-medium text-slate-900 dark:text-white">تصفية الشكاوى</h2>
                    <div className="grid gap-4 md:grid-cols-3">
                        <div className="grid gap-2">
                            <Label htmlFor="type">نوع الشكوى</Label>
                            <select
                                id="type"
                                value={selectedType}
                                onChange={(e) => setSelectedType(e.target.value)}
                                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring dark:border-slate-600 dark:bg-slate-700 dark:text-white"
                            >
                                <option value="">الكل</option>
                                {Object.entries(types).map(([value, label]) => (
                                    <option key={value} value={value}>{label}</option>
                                ))}
                            </select>
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="zone">المنطقة</Label>
                            <Input
                                id="zone"
                                value={selectedZone}
                                onChange={(e) => setSelectedZone(e.target.value)}
                                placeholder="بحث بالمنطقة"
                                className="dark:border-slate-600 dark:bg-slate-700 dark:text-white"
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="status">الحالة</Label>
                            <select
                                id="status"
                                value={selectedStatus}
                                onChange={(e) => setSelectedStatus(e.target.value)}
                                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring dark:border-slate-600 dark:bg-slate-700 dark:text-white"
                            >
                                <option value="">الكل</option>
                                {Object.entries(statusLabels).map(([value, label]) => (
                                    <option key={value} value={value}>{label}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div className="text-sm text-slate-500 dark:text-slate-400">
                            إجمالي الشكاوى: {complaints.total} | الصفحة {complaints.current_page} من {complaints.last_page}
                        </div>
                        <div className="flex flex-wrap gap-3">
                            <Button variant="outline" onClick={clearFilters}>مسح الفلاتر</Button>
                            <Button onClick={applyFilters}>تطبيق الفلاتر</Button>
                        </div>
                    </div>
                </div>

                {/* Statistics */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
                    <div className="rounded-lg bg-white p-4 text-center shadow-sm dark:bg-slate-800">
                        <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{complaints.total}</p>
                        <p className="text-sm text-slate-600 dark:text-slate-400">إجمالي الشكاوى</p>
                    </div>
                    <div className="rounded-lg bg-white p-4 text-center shadow-sm dark:bg-slate-800">
                        <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">
                            {complaints.data.filter(c => c.status === 'pending').length}
                        </p>
                        <p className="text-sm text-slate-600 dark:text-slate-400">قيد المعالجة</p>
                    </div>
                    <div className="rounded-lg bg-white p-4 text-center shadow-sm dark:bg-slate-800">
                        <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                            {complaints.data.filter(c => c.status === 'resolved').length}
                        </p>
                        <p className="text-sm text-slate-600 dark:text-slate-400">مُعالجة</p>
                    </div>
                    <div className="rounded-lg bg-white p-4 text-center shadow-sm dark:bg-slate-800">
                        <p className="text-2xl font-bold text-red-600 dark:text-red-400">
                            {complaints.data.filter(c => c.status === 'rejected').length}
                        </p>
                        <p className="text-sm text-slate-600 dark:text-slate-400">مرفوضة</p>
                    </div>
                </div>

                {/* Complaints Table */}
                <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900">
                    <table className="min-w-full border-collapse text-sm text-slate-700 dark:text-slate-200">
                        <thead className="bg-slate-50 text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                            <tr>
                                <th className="px-4 py-3 text-start">رقم الشكوى</th>
                                <th className="px-4 py-3 text-start">النوع</th>
                                <th className="px-4 py-3 text-start">المنطقة</th>
                                <th className="px-4 py-3 text-start">الحالة</th>
                                <th className="px-4 py-3 text-start">الهاتف</th>
                                <th className="px-4 py-3 text-start">التاريخ</th>
                                <th className="px-4 py-3 text-start">إجراءات</th>
                            </tr>
                        </thead>
                        <tbody>
                            {complaints.data.length === 0 ? (
                                <tr>
                                    <td colSpan={7} className="px-4 py-8 text-center text-slate-500 dark:text-slate-400">
                                        لا توجد شكاوى تطابق معايير البحث
                                    </td>
                                </tr>
                            ) : (
                                complaints.data.map((complaint) => (
                                    <tr key={complaint.id} className="border-t border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800">
                                        <td className="px-4 py-4 font-medium">{complaint.tracking_number}</td>
                                        <td className="px-4 py-4">{types[complaint.type] ?? complaint.type}</td>
                                        <td className="px-4 py-4">{complaint.zone || 'غير محددة'}</td>
                                        <td className="px-4 py-4">
                                            <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(complaint.status)}`}>
                                                {statusLabels[complaint.status]}
                                            </span>
                                        </td>
                                        <td className="px-4 py-4">{complaint.anonymous_phone || '---'}</td>
                                        <td className="px-4 py-4">{new Date(complaint.created_at).toLocaleDateString('ar-EG')}</td>
                                        <td className="px-4 py-4">
                                            <Link
                                                href={route('admin.reclamations.show', complaint.id)}
                                                className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 underline"
                                            >
                                                عرض ومعالجة
                                            </Link>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                {complaints.last_page > 1 && (
                    <div className="flex flex-wrap items-center justify-center gap-3 py-4">
                        {complaints.links.map((link) => (
                            <Link
                                key={link.label}
                                href={link.url || '#'}
                                className={`rounded-md border px-3 py-2 text-sm transition-colors ${
                                    link.active
                                        ? 'bg-blue-600 text-white border-blue-600'
                                        : 'bg-white text-slate-700 hover:bg-slate-50 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 dark:border-slate-600'
                                }`}
                                dangerouslySetInnerHTML={{ __html: link.label }}
                            />
                        ))}
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
