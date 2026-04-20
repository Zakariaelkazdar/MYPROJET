import { Head, Link } from '@inertiajs/react';

interface Complaint {
    tracking_number: string;
    type: string;
    zone: string | null;
    status: string;
    description: string;
    location_text: string | null;
    anonymous_phone: string | null;
    admin_response: string | null;
    created_at: string;
}

interface TrackProps {
    complaint: Complaint;
    statusLabels: Record<string, string>;
}

export default function Track({ complaint, statusLabels }: TrackProps) {
    const statusTone: Record<string, string> = {
        pending: 'border-amber-400/30 bg-amber-500/10 text-amber-200',
        processing: 'border-sky-400/30 bg-sky-500/10 text-sky-200',
        resolved: 'border-emerald-400/30 bg-emerald-500/10 text-emerald-200',
        rejected: 'border-rose-400/30 bg-rose-500/10 text-rose-200',
    };

    return (
        <>
            <Head title={`تتبع الشكوى ${complaint.tracking_number}`} />
            <div className="min-h-screen bg-[radial-gradient(circle_at_top_right,_rgba(14,165,233,0.22),_transparent_32%),radial-gradient(circle_at_bottom_left,_rgba(30,64,175,0.28),_transparent_28%),linear-gradient(180deg,_#071428,_#0a1830)] px-4 py-10 text-slate-100 sm:px-6">
                <div className="mx-auto max-w-4xl space-y-6">
                    <div className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-[0_24px_90px_rgba(2,8,23,0.42)] backdrop-blur">
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                            <div>
                                <p className="text-sm text-sky-200">منصة الشكاوى الرقمية</p>
                                <h1 className="mt-2 text-3xl font-extrabold text-white">تتبع الشكوى {complaint.tracking_number}</h1>
                                <p className="mt-2 text-sm text-slate-300">
                                    تاريخ الإرسال: {new Date(complaint.created_at).toLocaleDateString('ar-MA')}
                                </p>
                            </div>
                            <div className={`inline-flex items-center rounded-full border px-4 py-2 text-sm font-semibold ${statusTone[complaint.status] ?? 'border-white/15 bg-white/10 text-white'}`}>
                                {statusLabels[complaint.status] ?? complaint.status}
                            </div>
                        </div>
                    </div>

                    <div className="grid gap-6 lg:grid-cols-[1.3fr,0.7fr]">
                        <div className="rounded-[28px] border border-white/10 bg-white/5 p-6 backdrop-blur">
                            <h2 className="text-lg font-bold text-white">تفاصيل الشكوى</h2>
                            <div className="mt-6 grid gap-5 sm:grid-cols-2">
                                <div>
                                    <p className="text-xs text-slate-400">نوع الشكوى</p>
                                    <p className="mt-2 font-semibold text-slate-100">{complaint.type}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-slate-400">المنطقة</p>
                                    <p className="mt-2 font-semibold text-slate-100">{complaint.zone || 'غير محددة'}</p>
                                </div>
                                <div className="sm:col-span-2">
                                    <p className="text-xs text-slate-400">الوصف</p>
                                    <p className="mt-2 whitespace-pre-line leading-7 text-slate-200">{complaint.description}</p>
                                </div>
                                <div className="sm:col-span-2">
                                    <p className="text-xs text-slate-400">الموقع</p>
                                    <p className="mt-2 text-slate-200">{complaint.location_text || 'لم يتم تحديد الموقع'}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-slate-400">الهاتف</p>
                                    <p className="mt-2 text-slate-200">{complaint.anonymous_phone || 'غير متوفر'}</p>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div className="rounded-[28px] border border-emerald-400/20 bg-emerald-500/10 p-6 backdrop-blur">
                                <p className="text-sm font-semibold text-emerald-200">احتفظ بهذا الرقم</p>
                                <p className="mt-3 rounded-2xl border border-emerald-300/20 bg-slate-950/30 px-4 py-3 text-center text-xl font-black tracking-[0.2em] text-white">
                                    {complaint.tracking_number}
                                </p>
                                <p className="mt-3 text-xs leading-6 text-emerald-100/85">
                                    استخدم هذا الرقم لاحقًا للبحث عن الشكوى ومتابعة حالتها من جديد.
                                </p>
                            </div>

                            <div className="rounded-[28px] border border-white/10 bg-white/5 p-6 backdrop-blur">
                                <h3 className="text-base font-bold text-white">رد الإدارة</h3>
                                <p className="mt-3 text-sm leading-7 text-slate-300">
                                    {complaint.admin_response || 'لم تتم إضافة أي ملاحظة من الإدارة بعد. سيتم تحديث هذه الصفحة عند معالجة الشكوى.'}
                                </p>
                            </div>

                            <Link
                                href={route('complaints.create')}
                                className="inline-flex w-full items-center justify-center rounded-2xl bg-gradient-to-l from-sky-500 to-blue-700 px-5 py-3 text-sm font-semibold text-white shadow-[0_14px_40px_rgba(14,165,233,0.28)] transition hover:brightness-110"
                            >
                                العودة إلى صفحة الشكاوى
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
