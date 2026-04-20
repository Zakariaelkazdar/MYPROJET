import InputError from '@/components/input-error';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { FormEventHandler, ReactNode, useMemo } from 'react';
import { SharedData } from '@/types';

interface ComplaintForm {
    name: string;
    email: string;
    phone: string;
    type: string;
    zone: string;
    description: string;
    location_text: string;
    location_lat: string;
    location_lng: string;
    photo: File | null;
}

interface Stats {
    total: number;
    resolved: number;
    processing: number;
    satisfaction: number;
}

interface RecentComplaint {
    tracking_number: string;
    type: string;
    status: string;
    created_at: string;
}

interface FeaturedComplaint {
    tracking_number: string;
    status: string;
    created_at: string;
    description: string;
}

interface SubmitProps {
    types: Record<string, string>;
    stats: Stats;
    recentComplaints: RecentComplaint[];
    featuredComplaint: FeaturedComplaint | null;
    statusLabels: Record<string, string>;
}

interface AuthUser {
    id: number;
    name: string;
    email: string;
    phone: string;
}

type PageProps = SharedData & {
    auth?: { user?: AuthUser };
};

export default function Submit({ types, stats, recentComplaints, featuredComplaint, statusLabels }: SubmitProps) {
    const { auth, flash } = usePage<PageProps>().props;
    const user = auth?.user;
    const typeEntries = Object.entries(types);

    const { data, setData, post, processing, errors, reset } = useForm<ComplaintForm>({
        name: user?.name || '',
        email: user?.email || '',
        phone: user?.phone || '',
        type: typeEntries[0]?.[0] || 'proprete',
        zone: '',
        description: '',
        location_text: '',
        location_lat: '',
        location_lng: '',
        photo: null,
    });

    const {
        data: trackingData,
        setData: setTrackingData,
        post: postTracking,
        processing: trackingProcessing,
        errors: trackingErrors,
    } = useForm({
        tracking_number: flash?.tracking_lookup || flash?.tracking_number || '',
    });

    const progressConfig = useMemo(
        () => [
            { key: 'name', value: data.name, weight: 20 },
            { key: 'phone', value: data.phone, weight: 15 },
            { key: 'email', value: data.email, weight: 10 },
            { key: 'zone', value: data.zone, weight: 15 },
            { key: 'type', value: data.type, weight: 10 },
            { key: 'description', value: data.description, weight: 20 },
            { key: 'location_text', value: data.location_text, weight: 10 },
        ],
        [data],
    );

    const completion = useMemo(() => {
        const total = progressConfig.reduce((sum, item) => sum + item.weight, 0);
        const done = progressConfig.reduce((sum, item) => {
            const filled = typeof item.value === 'string' ? item.value.trim() !== '' : Boolean(item.value);
            return sum + (filled ? item.weight : 0);
        }, 0);

        return Math.round((done / total) * 100);
    }, [progressConfig]);

    const cardTone =
        completion === 100
            ? 'border-emerald-400/60 bg-emerald-500/15 shadow-[0_0_56px_rgba(34,197,94,0.22)]'
            : completion >= 65
              ? 'border-emerald-400/40 bg-emerald-500/10 shadow-[0_0_44px_rgba(34,197,94,0.16)]'
              : completion >= 35
                ? 'border-emerald-400/25 bg-emerald-500/8 shadow-[0_0_32px_rgba(34,197,94,0.1)]'
                : 'border-white/10 bg-white/5 shadow-[0_24px_90px_rgba(2,8,23,0.36)]';

    const statusTone: Record<string, string> = {
        pending: 'border-amber-400/20 bg-amber-500/10 text-amber-200',
        processing: 'border-sky-400/20 bg-sky-500/10 text-sky-200',
        resolved: 'border-emerald-400/20 bg-emerald-500/10 text-emerald-200',
        rejected: 'border-rose-400/20 bg-rose-500/10 text-rose-200',
    };

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('complaints.store'), {
            forceFormData: true,
            onSuccess: () => {
                reset('description', 'zone', 'location_text', 'location_lat', 'location_lng', 'photo');
                setData('type', typeEntries[0]?.[0] || 'proprete');
            },
        });
    };

    const findComplaint: FormEventHandler = (e) => {
        e.preventDefault();
        postTracking(route('complaints.track.find'));
    };

    return (
        <>
            <Head title="منصة الشكاوى الرقمية" />
            <div className="relative min-h-screen overflow-hidden bg-[linear-gradient(180deg,_#071428,_#091a32)] text-slate-100">
                <div
                    className="pointer-events-none absolute inset-0 opacity-60"
                    style={{
                        backgroundImage:
                            'linear-gradient(rgba(56,189,248,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.05) 1px, transparent 1px)',
                        backgroundSize: '44px 44px',
                    }}
                />
                <div className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,_rgba(30,58,138,0.32),_transparent_70%)] blur-3xl" />
                <div className="pointer-events-none absolute -bottom-20 -left-16 h-[280px] w-[280px] rounded-full bg-[radial-gradient(circle,_rgba(6,182,212,0.28),_transparent_70%)] blur-3xl" />

                <header className="sticky top-0 z-20 border-b border-white/10 bg-[#071428]/80 backdrop-blur-xl">
                    <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
                        <Link href={route('home')} className="flex items-center gap-3">
                            <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-bl from-sky-500 to-blue-800 text-lg font-bold text-white">
                                ب
                            </div>
                            <div>
                                <p className="text-sm font-bold text-slate-100">بلدية نموذجية</p>
                                <p className="text-xs text-slate-400">منصة الشكاوى الرقمية</p>
                            </div>
                        </Link>
                        <div className="flex items-center gap-2">
                            {user ? (
                                <Link
                                    href={route('complaints.user')}
                                    className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200 transition hover:bg-white/10"
                                >
                                    شكاواي
                                </Link>
                            ) : (
                                <Link
                                    href={route('login')}
                                    className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200 transition hover:bg-white/10"
                                >
                                    تسجيل الدخول
                                </Link>
                            )}
                            <a
                                href="#complaint-form"
                                className="rounded-xl bg-gradient-to-l from-sky-500 to-blue-700 px-4 py-2 text-sm font-semibold text-white shadow-[0_14px_40px_rgba(14,165,233,0.28)] transition hover:brightness-110"
                            >
                                شكوى جديدة
                            </a>
                        </div>
                    </div>
                </header>

                <main className="relative z-10">
                    <section className="px-4 pb-8 pt-16 sm:px-6">
                        <div className="mx-auto max-w-7xl text-center">
                            <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-4 py-2 text-xs text-sky-200">
                                <span className="h-2 w-2 rounded-full bg-sky-400" />
                                المنصة الرسمية لتقديم وتتبع الشكاوى
                            </div>
                            <h1 className="mt-6 text-4xl font-black tracking-tight text-white sm:text-5xl">منصة الشكاوى الرقمية</h1>
                            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
                                أرسل شكواك بسهولة، احتفظ برقم التتبع، وارجع لاحقًا لمتابعة حالتها من أي جهاز وفي أي وقت.
                            </p>

                            <div className="mt-10 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                                <StatCard value={stats.total} label="إجمالي الشكاوى" tone="text-sky-300" />
                                <StatCard value={stats.resolved} label="تم الحل" tone="text-emerald-300" />
                                <StatCard value={stats.processing} label="قيد المعالجة" tone="text-amber-300" />
                                <StatCard value={`${stats.satisfaction}%`} label="معدل الرضا" tone="text-violet-300" />
                            </div>
                        </div>
                    </section>

                    <section className="px-4 pb-16 sm:px-6">
                        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[0.95fr,1.05fr]">
                            <div className="space-y-6">
                                {flash?.tracking_number ? (
                                    <div className="rounded-[24px] border border-emerald-400/25 bg-emerald-500/12 p-6 shadow-[0_24px_70px_rgba(34,197,94,0.16)] backdrop-blur">
                                        <p className="text-sm font-semibold text-emerald-200">{flash.success || 'تم إرسال الشكوى بنجاح.'}</p>
                                        <div className="mt-4 rounded-2xl border border-emerald-300/20 bg-slate-950/30 px-4 py-4 text-center">
                                            <p className="text-xs text-emerald-100/80">رقم تتبع الشكوى</p>
                                            <p className="mt-2 text-2xl font-black tracking-[0.22em] text-white">{flash.tracking_number}</p>
                                        </div>
                                        <p className="mt-4 text-sm leading-7 text-emerald-50/90">
                                            احتفظ بهذا الرقم، وستتمكن من استخدامه لاحقًا للبحث عن الشكوى ومتابعة حالتها.
                                        </p>
                                        <div className="mt-4 flex flex-wrap gap-3">
                                            <Link
                                                href={route('complaints.track.show', flash.tracking_number)}
                                                className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
                                            >
                                                عرض حالة الشكوى
                                            </Link>
                                            <button
                                                type="button"
                                                onClick={() => setTrackingData('tracking_number', flash.tracking_number || '')}
                                                className="rounded-xl border border-white/20 px-4 py-2 text-sm text-white transition hover:bg-white/10"
                                            >
                                                استخدام الرقم في البحث
                                            </button>
                                        </div>
                                    </div>
                                ) : null}

                                {flash?.error ? (
                                    <div className="rounded-[22px] border border-rose-400/20 bg-rose-500/10 px-5 py-4 text-sm text-rose-100 backdrop-blur">
                                        {flash.error}
                                    </div>
                                ) : null}

                                <div className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-[0_24px_90px_rgba(2,8,23,0.36)] backdrop-blur">
                                    <div className="flex items-center gap-3">
                                        <div className="h-2.5 w-2.5 rounded-full bg-violet-400" />
                                        <h2 className="text-lg font-bold text-white">تتبع الشكوى</h2>
                                    </div>
                                    <p className="mt-3 text-sm leading-7 text-slate-300">
                                        أدخل رقم التتبع الذي حصلت عليه بعد الإرسال لفتح صفحة الشكوى مباشرة.
                                    </p>
                                    <form className="mt-5 space-y-3" onSubmit={findComplaint}>
                                        <input
                                            type="text"
                                            value={trackingData.tracking_number}
                                            onChange={(e) => setTrackingData('tracking_number', e.target.value.toUpperCase())}
                                            placeholder="مثال: RCL-7TKYPU"
                                            className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-sky-400/40 focus:bg-white/8"
                                            disabled={trackingProcessing}
                                        />
                                        <InputError message={trackingErrors.tracking_number} />
                                        <button
                                            type="submit"
                                            disabled={trackingProcessing}
                                            className="w-full rounded-2xl bg-gradient-to-l from-sky-500 to-blue-700 px-5 py-3 text-sm font-semibold text-white shadow-[0_14px_40px_rgba(14,165,233,0.28)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
                                        >
                                            {trackingProcessing ? 'جارٍ البحث...' : 'ابحث عن الشكوى'}
                                        </button>
                                    </form>
                                </div>

                                <div className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-[0_24px_90px_rgba(2,8,23,0.36)] backdrop-blur">
                                    <div className="flex items-center justify-between gap-3">
                                        <div className="flex items-center gap-3">
                                            <div className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                                            <h2 className="text-lg font-bold text-white">آخر التحديثات</h2>
                                        </div>
                                        <span className="rounded-full border border-sky-400/20 bg-sky-500/10 px-3 py-1 text-xs text-sky-200">
                                            {recentComplaints.length} جديد
                                        </span>
                                    </div>
                                    <div className="mt-5 space-y-3">
                                        {recentComplaints.map((complaint) => (
                                            <Link
                                                key={complaint.tracking_number}
                                                href={route('complaints.track.show', complaint.tracking_number)}
                                                className="flex items-center gap-3 rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3 transition hover:bg-white/[0.06]"
                                            >
                                                <div className={`grid h-10 w-10 place-items-center rounded-xl border text-sm ${statusTone[complaint.status] ?? 'border-white/10 bg-white/10 text-white'}`}>
                                                    {complaint.status === 'resolved' ? '✓' : complaint.status === 'processing' ? '◔' : complaint.status === 'pending' ? '•' : '!'}
                                                </div>
                                                <div className="min-w-0 flex-1">
                                                    <p className="truncate text-sm font-semibold text-slate-100">{complaint.tracking_number}</p>
                                                    <p className="truncate text-xs text-slate-400">
                                                        {complaint.type} · {new Date(complaint.created_at).toLocaleDateString('ar-MA')}
                                                    </p>
                                                </div>
                                                <span className={`rounded-full border px-3 py-1 text-[11px] ${statusTone[complaint.status] ?? 'border-white/10 bg-white/10 text-white'}`}>
                                                    {statusLabels[complaint.status] ?? complaint.status}
                                                </span>
                                            </Link>
                                        ))}
                                        {recentComplaints.length === 0 ? (
                                            <p className="rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-6 text-sm text-slate-400">
                                                لا توجد شكاوى حديثة بعد.
                                            </p>
                                        ) : null}
                                    </div>
                                </div>

                                <div className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-[0_24px_90px_rgba(2,8,23,0.36)] backdrop-blur">
                                    <div className="flex items-center gap-3">
                                        <div className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                                        <h2 className="text-lg font-bold text-white">مثال لحالة تتبع</h2>
                                    </div>
                                    {featuredComplaint ? (
                                        <div className="mt-5 space-y-4">
                                            <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-slate-950/20 px-4 py-4">
                                                <div>
                                                    <p className="text-xs text-slate-400">رقم التتبع</p>
                                                    <p className="mt-1 text-lg font-black tracking-[0.18em] text-white">{featuredComplaint.tracking_number}</p>
                                                </div>
                                                <span className={`rounded-full border px-3 py-1 text-xs ${statusTone[featuredComplaint.status] ?? 'border-white/10 bg-white/10 text-white'}`}>
                                                    {statusLabels[featuredComplaint.status] ?? featuredComplaint.status}
                                                </span>
                                            </div>
                                            <div className="space-y-3">
                                                <TrackerStep title="تم استلام الشكوى" subtitle={new Date(featuredComplaint.created_at).toLocaleDateString('ar-MA')} active={false} done />
                                                <TrackerStep title="قيد الدراسة" subtitle="يتم التحقق من البيانات المرسلة" active={featuredComplaint.status === 'pending'} done={featuredComplaint.status !== 'pending'} />
                                                <TrackerStep title="قيد المعالجة" subtitle="إرسال الملف إلى الجهة المختصة" active={featuredComplaint.status === 'processing'} done={featuredComplaint.status === 'resolved'} />
                                                <TrackerStep title="إغلاق الشكوى" subtitle="يظهر الرد النهائي هنا بعد إنهاء المعالجة" active={featuredComplaint.status === 'resolved'} done={featuredComplaint.status === 'resolved'} />
                                            </div>
                                            <p className="rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-4 text-sm leading-7 text-slate-300">
                                                {featuredComplaint.description}
                                            </p>
                                        </div>
                                    ) : (
                                        <p className="mt-5 rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-6 text-sm text-slate-400">
                                            عند تسجيل أول شكوى، ستظهر هنا بطاقة متابعة توضيحية.
                                        </p>
                                    )}
                                </div>
                            </div>

                            <div
                                id="complaint-form"
                                className={`rounded-[30px] border p-6 backdrop-blur xl:p-7 ${cardTone}`}
                            >
                                <div className="flex items-center gap-3">
                                    <div className="h-2.5 w-2.5 rounded-full bg-cyan-400" />
                                    <h2 className="text-lg font-bold text-white">تقديم شكوى جديدة</h2>
                                </div>
                                <p className="mt-3 text-sm leading-7 text-slate-300">
                                    املأ البيانات الأساسية، وسنُرجع لك رقم تتبع خاص بالشكوى لتستخدمه لاحقًا.
                                </p>

                                <div className="mt-6">
                                    <div className="mb-2 flex items-center justify-between text-xs text-slate-300">
                                        <span>اكتمال النموذج</span>
                                        <span className={completion === 100 ? 'font-bold text-emerald-300' : 'font-bold text-sky-300'}>
                                            {completion}%
                                        </span>
                                    </div>
                                    <div className="h-2 overflow-hidden rounded-full bg-white/10">
                                        <div
                                            className={`h-full rounded-full transition-all ${completion === 100 ? 'bg-gradient-to-l from-emerald-500 to-green-400' : 'bg-gradient-to-l from-sky-400 to-blue-700'}`}
                                            style={{ width: `${completion}%` }}
                                        />
                                    </div>
                                </div>

                                <form className="mt-6 space-y-4" onSubmit={submit}>
                                    <Field label="الاسم الكامل" required error={errors.name}>
                                        <StyledInput
                                            value={data.name}
                                            onChange={(value) => setData('name', value)}
                                            placeholder="أدخل اسمك الكامل"
                                            disabled={processing}
                                        />
                                    </Field>

                                    <div className="grid gap-4 sm:grid-cols-2">
                                        <Field label="رقم الهاتف" required error={errors.phone}>
                                            <StyledInput
                                                value={data.phone}
                                                onChange={(value) => setData('phone', value)}
                                                placeholder="05xxxxxxxx"
                                                disabled={processing}
                                            />
                                        </Field>
                                        <Field label="البريد الإلكتروني" error={errors.email}>
                                            <StyledInput
                                                type="email"
                                                value={data.email}
                                                onChange={(value) => setData('email', value)}
                                                placeholder="name@domain.com"
                                                disabled={processing}
                                            />
                                        </Field>
                                    </div>

                                    <Field label="الحي / المنطقة" error={errors.zone}>
                                        <StyledInput
                                            value={data.zone}
                                            onChange={(value) => setData('zone', value)}
                                            placeholder="مثال: حي النخيل"
                                            disabled={processing}
                                        />
                                    </Field>

                                    <Field label="نوع الشكوى" required error={errors.type}>
                                        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                                            {typeEntries.map(([value, label]) => (
                                                <button
                                                    key={value}
                                                    type="button"
                                                    onClick={() => setData('type', value)}
                                                    className={`rounded-2xl border px-3 py-3 text-sm transition ${
                                                        data.type === value
                                                            ? 'border-sky-400/40 bg-sky-500/15 text-sky-200'
                                                            : 'border-white/10 bg-white/5 text-slate-300 hover:bg-white/10'
                                                    }`}
                                                >
                                                    {label}
                                                </button>
                                            ))}
                                        </div>
                                    </Field>

                                    <Field label="وصف المشكلة" required error={errors.description}>
                                        <textarea
                                            value={data.description}
                                            onChange={(e) => setData('description', e.target.value)}
                                            placeholder="صف المشكلة بالتفصيل لنتمكن من معالجتها بسرعة..."
                                            disabled={processing}
                                            className="min-h-[140px] w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-sky-400/40 focus:bg-white/8"
                                        />
                                    </Field>

                                    <div className="grid gap-4 sm:grid-cols-2">
                                        <Field label="الموقع" error={errors.location_text}>
                                            <StyledInput
                                                value={data.location_text}
                                                onChange={(value) => setData('location_text', value)}
                                                placeholder="مثال: شارع محمد الخامس"
                                                disabled={processing}
                                            />
                                        </Field>
                                        <Field label="إرفاق صورة" error={errors.photo}>
                                            <label className="flex h-[46px] cursor-pointer items-center justify-between rounded-2xl border border-dashed border-white/15 bg-white/5 px-4 text-sm text-slate-300 transition hover:border-sky-400/35 hover:bg-white/8">
                                                <span className="truncate">{data.photo?.name || 'اختر صورة للمشكلة'}</span>
                                                <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-sky-200">رفع</span>
                                                <input
                                                    type="file"
                                                    accept="image/*"
                                                    className="hidden"
                                                    onChange={(e) => setData('photo', e.target.files?.[0] ?? null)}
                                                    disabled={processing}
                                                />
                                            </label>
                                        </Field>
                                    </div>

                                    <div className="grid gap-4 sm:grid-cols-2">
                                        <Field label="خط العرض">
                                            <StyledInput
                                                value={data.location_lat}
                                                onChange={(value) => setData('location_lat', value)}
                                                placeholder="33.589886"
                                                disabled={processing}
                                            />
                                        </Field>
                                        <Field label="خط الطول">
                                            <StyledInput
                                                value={data.location_lng}
                                                onChange={(value) => setData('location_lng', value)}
                                                placeholder="-7.603869"
                                                disabled={processing}
                                            />
                                        </Field>
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="w-full rounded-2xl bg-gradient-to-l from-sky-500 to-blue-700 px-5 py-3 text-sm font-semibold text-white shadow-[0_18px_46px_rgba(14,165,233,0.28)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
                                    >
                                        {processing ? 'جارٍ إرسال الشكوى...' : 'إرسال الشكوى'}
                                    </button>
                                </form>
                            </div>
                        </div>
                    </section>
                </main>
            </div>
        </>
    );
}

function StatCard({ value, label, tone }: { value: number | string; label: string; tone: string }) {
    return (
        <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-6 text-center shadow-[0_14px_50px_rgba(2,8,23,0.22)] backdrop-blur">
            <p className={`text-3xl font-black ${tone}`}>{value}</p>
            <p className="mt-2 text-xs text-slate-400">{label}</p>
        </div>
    );
}

function TrackerStep({
    title,
    subtitle,
    active = false,
    done = false,
}: {
    title: string;
    subtitle: string;
    active?: boolean;
    done?: boolean;
}) {
    const tone = done
        ? 'border-emerald-400/30 bg-emerald-500/15 text-emerald-300'
        : active
          ? 'border-sky-400/30 bg-sky-500/15 text-sky-300'
          : 'border-white/10 bg-white/5 text-slate-400';

    return (
        <div className="flex items-start gap-3">
            <div className={`grid h-9 w-9 place-items-center rounded-full border text-sm ${tone}`}>
                {done ? '✓' : active ? '◔' : '○'}
            </div>
            <div>
                <p className={`text-sm font-semibold ${active ? 'text-sky-200' : 'text-slate-100'}`}>{title}</p>
                <p className="mt-1 text-xs text-slate-400">{subtitle}</p>
            </div>
        </div>
    );
}

function Field({
    label,
    children,
    error,
    required = false,
}: {
    label: string;
    children: ReactNode;
    error?: string;
    required?: boolean;
}) {
    return (
        <div className="space-y-2">
            <label className="block text-sm text-slate-300">
                {label}
                {required ? <span className="mr-1 text-rose-300">*</span> : null}
            </label>
            {children}
            <InputError message={error} />
        </div>
    );
}

function StyledInput({
    value,
    onChange,
    placeholder,
    disabled,
    type = 'text',
}: {
    value: string;
    onChange: (value: string) => void;
    placeholder: string;
    disabled?: boolean;
    type?: string;
}) {
    return (
        <input
            type={type}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            disabled={disabled}
            className="h-[46px] w-full rounded-2xl border border-white/10 bg-white/5 px-4 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-sky-400/40 focus:bg-white/8"
        />
    );
}
