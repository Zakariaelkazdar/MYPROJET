import { Head, Link, usePage } from '@inertiajs/react';
import { useMemo, useState } from 'react';
import { Button } from '@/components/ui/button';

interface Complaint {
    id: number;
    tracking_number: string;
    type: string;
    status: string;
    zone: string;
    description: string;
    created_at: string;
    admin_response: string | null;
}

interface PaginatedData {
    data: Complaint[];
    current_page: number;
    last_page: number;
    total: number;
    per_page: number;
    from: number;
    to: number;
}

interface UserComplaintsProps {
    complaints: PaginatedData;
    filters: Record<string, string>;
    types: Record<string, string>;
    statusLabels: Record<string, string>;
}

export default function UserComplaints({ complaints, filters, types, statusLabels }: UserComplaintsProps) {
    const [selectedStatus, setSelectedStatus] = useState<string>(filters.status || '');
    const [selectedType, setSelectedType] = useState<string>(filters.type || '');

    const statusColors: Record<string, string> = {
        pending: 'bg-yellow-100 text-yellow-800',
        processing: 'bg-blue-100 text-blue-800',
        resolved: 'bg-green-100 text-green-800',
        rejected: 'bg-red-100 text-red-800',
    };

    const getStatusColor = (status: string): string => {
        return statusColors[status] || 'bg-gray-100 text-gray-800';
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
            <Head title="شكاويي" />

            {/* Header */}
            <div className="bg-white shadow-sm dark:bg-slate-900 dark:shadow-lg">
                <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">شكاويي</h1>
                            <p className="mt-2 text-slate-600 dark:text-slate-300">تابع حالة شكاويك المرسلة</p>
                        </div>
                        <Link href={route('complaints.create')}>
                            <Button className="bg-blue-600 hover:bg-blue-700">
                                إرسال شكوى جديدة
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>

            {/* Filters */}
            <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
                <div className="rounded-lg bg-white p-4 shadow-sm dark:bg-slate-800">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                                نوع الشكوى
                            </label>
                            <select
                                value={selectedType}
                                onChange={(e) => {
                                    const params = new URLSearchParams();
                                    if (e.target.value) params.set('type', e.target.value);
                                    if (selectedStatus) params.set('status', selectedStatus);
                                    window.location.href = `${route('complaints.user')}?${params.toString()}`;
                                }}
                                className="mt-2 block w-full rounded-md border border-slate-300 bg-white px-3 py-2 dark:border-slate-600 dark:bg-slate-700 dark:text-white"
                            >
                                <option value="">الكل</option>
                                {Object.entries(types).map(([value, label]) => (
                                    <option key={value} value={value}>{label}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                                الحالة
                            </label>
                            <select
                                value={selectedStatus}
                                onChange={(e) => {
                                    const params = new URLSearchParams();
                                    if (selectedType) params.set('type', selectedType);
                                    if (e.target.value) params.set('status', e.target.value);
                                    window.location.href = `${route('complaints.user')}?${params.toString()}`;
                                }}
                                className="mt-2 block w-full rounded-md border border-slate-300 bg-white px-3 py-2 dark:border-slate-600 dark:bg-slate-700 dark:text-white"
                            >
                                <option value="">الكل</option>
                                {Object.entries(statusLabels).map(([value, label]) => (
                                    <option key={value} value={value}>{label}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>
            </div>

            {/* Complaints List */}
            <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
                {complaints.data.length === 0 ? (
                    <div className="rounded-lg bg-white p-8 text-center shadow-sm dark:bg-slate-800">
                        <p className="text-slate-600 dark:text-slate-300">لم تقدم أي شكاوى حتى الآن.</p>
                        <Link href={route('complaints.create')}>
                            <Button className="mt-4 bg-blue-600 hover:bg-blue-700">
                                إرسال شكوى الآن
                            </Button>
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {complaints.data.map((complaint) => (
                            <Link
                                key={complaint.id}
                                href={route('complaints.show', complaint.id)}
                                className="block"
                            >
                                <div className="rounded-lg bg-white p-6 shadow-sm hover:shadow-md transition-shadow dark:bg-slate-800">
                                    <div className="flex items-start justify-between">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-3 mb-2">
                                                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                                                    رقم الشكوى: {complaint.tracking_number}
                                                </h3>
                                                <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(complaint.status)}`}>
                                                    {statusLabels[complaint.status] || complaint.status}
                                                </span>
                                            </div>
                                            <p className="text-slate-600 dark:text-slate-400 mb-2">
                                                <strong>النوع:</strong> {types[complaint.type] || complaint.type}
                                            </p>
                                            {complaint.zone && (
                                                <p className="text-slate-600 dark:text-slate-400 mb-2">
                                                    <strong>المنطقة:</strong> {complaint.zone}
                                                </p>
                                            )}
                                            <p className="text-slate-600 dark:text-slate-400 mb-2">
                                                <strong>الوصف:</strong> {complaint.description.substring(0, 100)}...
                                            </p>
                                            <p className="text-sm text-slate-500 dark:text-slate-400">
                                                تاريخ الإرسال: {new Date(complaint.created_at).toLocaleDateString('ar-MA')}
                                            </p>
                                            {complaint.admin_response && (
                                                <div className="mt-3 p-3 bg-blue-50 dark:bg-blue-900 rounded border border-blue-200 dark:border-blue-700">
                                                    <p className="text-sm font-medium text-blue-900 dark:text-blue-100">
                                                        رد الإدارة:
                                                    </p>
                                                    <p className="text-sm text-blue-800 dark:text-blue-200 mt-1">
                                                        {complaint.admin_response}
                                                    </p>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}

                {/* Pagination */}
                {complaints.last_page > 1 && (
                    <div className="mt-8 flex items-center justify-center gap-2">
                        {complaints.current_page > 1 && (
                            <Link
                                href={`${route('complaints.user')}?page=${complaints.current_page - 1}`}
                                className="px-4 py-2 rounded-md bg-white hover:bg-slate-50 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-900 dark:text-white"
                            >
                                السابق
                            </Link>
                        )}

                        <div className="flex gap-1">
                            {Array.from({ length: complaints.last_page }, (_, i) => i + 1).map((page) => (
                                <Link
                                    key={page}
                                    href={`${route('complaints.user')}?page=${page}`}
                                    className={`px-3 py-2 rounded-md ${
                                        page === complaints.current_page
                                            ? 'bg-blue-600 text-white'
                                            : 'bg-white hover:bg-slate-50 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-900 dark:text-white'
                                    }`}
                                >
                                    {page}
                                </Link>
                            ))}
                        </div>

                        {complaints.current_page < complaints.last_page && (
                            <Link
                                href={`${route('complaints.user')}?page=${complaints.current_page + 1}`}
                                className="px-4 py-2 rounded-md bg-white hover:bg-slate-50 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-900 dark:text-white"
                            >
                                التالي
                            </Link>
                        )}
                    </div>
                )}

                {/* Stats */}
                <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-4">
                    <div className="rounded-lg bg-white p-4 text-center shadow-sm dark:bg-slate-800">
                        <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{complaints.total}</p>
                        <p className="text-sm text-slate-600 dark:text-slate-400">إجمالي الشكاوى</p>
                    </div>
                    <div className="rounded-lg bg-white p-4 text-center shadow-sm dark:bg-slate-800">
                        <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">
                            {complaints.data.filter(c => c.status === 'pending').length}
                        </p>
                        <p className="text-sm text-slate-600 dark:text-slate-400">قيد الانتظار</p>
                    </div>
                    <div className="rounded-lg bg-white p-4 text-center shadow-sm dark:bg-slate-800">
                        <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                            {complaints.data.filter(c => c.status === 'resolved').length}
                        </p>
                        <p className="text-sm text-slate-600 dark:text-slate-400">مغلقة</p>
                    </div>
                    <div className="rounded-lg bg-white p-4 text-center shadow-sm dark:bg-slate-800">
                        <p className="text-2xl font-bold text-red-600 dark:text-red-400">
                            {complaints.data.filter(c => c.status === 'rejected').length}
                        </p>
                        <p className="text-sm text-slate-600 dark:text-slate-400">مرفوضة</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
