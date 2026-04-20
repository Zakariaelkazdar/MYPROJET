import { Head } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { type BreadcrumbItem } from '@/types';
import { useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';

interface Complaint {
    id: number;
    tracking_number: string;
    type: string;
    zone: string | null;
    status: string;
    description: string;
    location_text: string | null;
    location_lat: number | null;
    location_lng: number | null;
    photo_path: string | null;
    anonymous_phone: string | null;
    admin_response: string | null;
    created_at: string;
    user?: { name: string };
}

interface ShowProps {
    complaint: Complaint;
    statusLabels: Record<string, string>;
}

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'لوحة التحكم', href: '/dashboard' },
    { title: 'الشكاوى', href: '/admin/reclamations' },
    { title: 'تفاصيل الشكوى', href: '' },
];

export default function Show({ complaint, statusLabels }: ShowProps) {
    const { data, setData, post, processing } = useForm({ admin_response: complaint.admin_response || '' });
    const { patch, processing: statusProcessing, transform } = useForm({ status: complaint.status });

    const submitResponse: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('admin.reclamations.respond', complaint.id));
    };

    const updateStatus = (newStatus: string) => {
        transform(() => ({ status: newStatus }));
        patch(route('admin.reclamations.updateStatus', complaint.id), {
            onSuccess: () => {
                window.location.reload();
            },
        });
    };

    const getStatusColor = (status: string): string => {
        const colors: Record<string, string> = {
            pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
            processing: 'bg-blue-100 text-blue-800 border-blue-200',
            resolved: 'bg-green-100 text-green-800 border-green-200',
            rejected: 'bg-red-100 text-red-800 border-red-200',
        };
        return colors[status] || 'bg-gray-100 text-gray-800 border-gray-200';
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="تفاصيل الشكوى" />
            <div className="space-y-6">
                <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">تفاصيل الشكوى {complaint.tracking_number}</h1>
                            <p className="mt-2 text-slate-500 dark:text-slate-400">تاريخ الإرسال: {new Date(complaint.created_at).toLocaleDateString('ar-MA')}</p>
                        </div>
                        <div className={`inline-flex items-center rounded-full border px-3 py-1 text-sm font-medium ${getStatusColor(complaint.status)}`}>
                            {statusLabels[complaint.status]}
                        </div>
                    </div>
                </div>

                {/* Status Update Section */}
                <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
                    <h2 className="text-lg font-medium text-slate-900 dark:text-white mb-4">تحديث حالة الشكوى</h2>
                    <div className="flex flex-wrap gap-3">
                        <Button
                            variant={complaint.status === 'pending' ? 'default' : 'outline'}
                            onClick={() => updateStatus('pending')}
                            disabled={statusProcessing || complaint.status === 'pending'}
                            className="bg-yellow-600 hover:bg-yellow-700 text-white"
                        >
                            🟡 قيد المعالجة
                        </Button>
                        <Button
                            variant={complaint.status === 'processing' ? 'default' : 'outline'}
                            onClick={() => updateStatus('processing')}
                            disabled={statusProcessing || complaint.status === 'processing'}
                            className="bg-blue-600 hover:bg-blue-700 text-white"
                        >
                            🔵 معالجة
                        </Button>
                        <Button
                            variant={complaint.status === 'resolved' ? 'default' : 'outline'}
                            onClick={() => updateStatus('resolved')}
                            disabled={statusProcessing || complaint.status === 'resolved'}
                            className="bg-green-600 hover:bg-green-700 text-white"
                        >
                            ✅ معالجة
                        </Button>
                        <Button
                            variant={complaint.status === 'rejected' ? 'default' : 'outline'}
                            onClick={() => updateStatus('rejected')}
                            disabled={statusProcessing || complaint.status === 'rejected'}
                            className="bg-red-600 hover:bg-red-700 text-white"
                        >
                            🔴 مرفوضة
                        </Button>
                    </div>
                </div>

                <div className="grid gap-6 lg:grid-cols-2">
                    <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
                        <div>
                            <h2 className="text-lg font-medium text-slate-900 dark:text-white">معلومات المواطن</h2>
                            <p className="mt-2 text-slate-600 dark:text-slate-300">{complaint.user?.name ?? 'مستخدم مجهول'}</p>
                            <p className="text-sm text-slate-500 dark:text-slate-400">{complaint.anonymous_phone}</p>
                        </div>
                        <div>
                            <h3 className="font-medium text-slate-900 dark:text-white">النوع</h3>
                            <p className="mt-1 text-slate-600 dark:text-slate-300">{complaint.type}</p>
                        </div>
                        <div>
                            <h3 className="font-medium text-slate-900 dark:text-white">المنطقة</h3>
                            <p className="mt-1 text-slate-600 dark:text-slate-300">{complaint.zone || 'غير محددة'}</p>
                        </div>
                        <div>
                            <h3 className="font-medium text-slate-900 dark:text-white">الموقع</h3>
                            <p className="mt-1 text-slate-600 dark:text-slate-300">{complaint.location_text || 'لم يتم تحديده'}</p>
                            {complaint.location_lat && complaint.location_lng ? (
                                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">خط العرض {complaint.location_lat}, خط الطول {complaint.location_lng}</p>
                            ) : null}
                        </div>
                        {complaint.photo_path ? (
                            <div>
                                <h3 className="font-medium text-slate-900 dark:text-white">الصورة</h3>
                                <img src={route('home') + '/storage/' + complaint.photo_path} alt="Complaint photo" className="mt-3 rounded-2xl border border-slate-200 max-w-full h-auto" />
                            </div>
                        ) : null}
                    </div>

                    <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
                        <div>
                            <h3 className="font-medium text-slate-900 dark:text-white">الوصف</h3>
                            <p className="mt-2 text-slate-600 dark:text-slate-300 whitespace-pre-line">{complaint.description}</p>
                        </div>
                        <div>
                            <h3 className="font-medium text-slate-900 dark:text-white">رد الإدارة</h3>
                            <p className="mt-2 text-slate-600 dark:text-slate-300">{complaint.admin_response || 'لم يتم إضافة رد بعد'}</p>
                        </div>
                        <form onSubmit={submitResponse} className="grid gap-4">
                            <div className="grid gap-2">
                                <Label htmlFor="admin_response">أضف ردًا للمواطن</Label>
                                <textarea id="admin_response" value={data.admin_response} onChange={(e) => setData('admin_response', e.target.value)} className="min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-base focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring" disabled={processing} placeholder="اكتب ردك للمواطن هنا..." />
                            </div>
                            <Button type="submit" disabled={processing}>
                                {processing ? 'جاري الحفظ...' : 'حفظ الرد'}
                            </Button>
                        </form>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
