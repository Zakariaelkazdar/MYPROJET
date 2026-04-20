import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';

const services = [
    {
        title: 'تقديم شكوى',
        description: 'سجل شكوى على الفور مع جميع التفاصيل اللازمة.',
        href: route('complaints.create'),
        color: 'bg-sky-50 text-sky-700',
    },
    {
        title: 'متابعة الشكوى',
        description: 'تابع حالة تقريرك في الوقت الفعلي بكل شفافية.',
        href: route('complaints.user'),
        color: 'bg-emerald-50 text-emerald-700',
    },
    {
        title: 'خريطة الشكاوى',
        description: 'اكتشف توزيع الشكاوى عبر مناطق البلدية.',
        href: route('complaints.create'),
        color: 'bg-violet-50 text-violet-700',
    },
    {
        title: 'الإحصائيات',
        description: 'احصل على نظرة سريعة على أداء المعالجة.',
        href: route('dashboard'),
        color: 'bg-amber-50 text-amber-700',
    },
];

const reasons = [
    {
        title: 'واجهة سلسة',
        description: 'واجهة واضحة وسهلة الاستخدام لجميع المواطنين.',
    },
    {
        title: 'استجابة أسرع',
        description: 'نظام متكامل لتتبع الردود وتحديث الحالة مباشرة.',
    },
    {
        title: 'شفافية كاملة',
        description: 'عرض كامل لحالة الشكوى وخطوات المعالجة.',
    },
];

export default function Welcome() {
    const { auth } = usePage<SharedData>().props;

    return (
        <>
            <Head title="الصفحة الرئيسية" />
            <div className="min-h-screen bg-[#eef6ff] text-slate-900">
                <header className="mx-auto flex max-w-[1200px] items-center justify-between px-6 py-6 lg:px-10">
                    <div className="flex items-center gap-3 text-sm font-semibold text-slate-900">
                        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-900 text-white shadow-lg shadow-slate-900/10">بلدية</span>
                        <div>
                            <p className="text-base">بلدية نموذجية</p>
                            <p className="text-xs text-slate-500">منصة الشكاوى الرقمية</p>
                        </div>
                    </div>
                    <nav className="hidden items-center gap-6 text-sm text-slate-700 md:flex">
                        <a href="#services" className="transition hover:text-slate-900">خدماتنا</a>
                        <a href="#why" className="transition hover:text-slate-900">لماذا منصتنا؟</a>
                        <a href="#contact" className="transition hover:text-slate-900">تواصل معنا</a>
                    </nav>
                    <div className="flex items-center gap-3">
                        {auth.user ? (
                            <>
                                {auth.user.is_admin ? (
                                    <>
                                        <Link
                                            href={route('dashboard')}
                                            className="rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-slate-900/10 transition hover:bg-slate-800"
                                        >
                                            لوحة تحكم الإدارة
                                        </Link>
                                        <Link
                                            href={route('complaints.user')}
                                            className="rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 transition hover:border-slate-400"
                                        >
                                            شكاويي
                                        </Link>
                                    </>
                                ) : (
                                    <>
                                        <Link
                                            href={route('complaints.user')}
                                            className="rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-slate-900/10 transition hover:bg-slate-800"
                                        >
                                            شكاويي
                                        </Link>
                                        <Link
                                            href={route('complaints.create')}
                                            className="rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 transition hover:border-slate-400"
                                        >
                                            إرسال شكوى
                                        </Link>
                                    </>
                                )}
                            </>
                        ) : (
                            <>
                                <Link
                                    href={route('login')}
                                    className="rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 transition hover:border-slate-400"
                                >
                                    تسجيل الدخول
                                </Link>
                                <Link
                                    href={route('register')}
                                    className="rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-slate-900/10 transition hover:bg-slate-800"
                                >
                                    إنشاء حساب
                                </Link>
                            </>
                        )}
                    </div>
                </header>

                <main className="mx-auto max-w-[1200px] px-6 pb-16 lg:px-10">
                    <section className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
                        <div className="space-y-8">
                            <div className="max-w-xl rounded-3xl bg-white/80 p-4 shadow-xl shadow-slate-900/5 ring-1 ring-slate-200">
                                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sky-700">المنصة الرسمية للشكاوى</p>
                            </div>
                            <div className="space-y-6">
                                <h1 className="max-w-3xl text-4xl font-semibold leading-tight text-slate-950 sm:text-5xl">
                                    منصة الشكاوى الرقمية <span className="text-sky-700">لبلدية نموذجية</span>
                                </h1>
                                <p className="max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                                    نجح بين أيدينا في إنشاء منصة رقمية لتقديم بلاغاتكم ومتابعتها بكل شفافية وسهولة حتى يأتي شهر أفضل.
                                </p>
                                <div className="flex flex-col gap-4 sm:flex-row">
                                    <Link
                                        href={route('complaints.create')}
                                        className="inline-flex items-center justify-center rounded-full bg-sky-700 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-sky-700/20 transition hover:bg-sky-800"
                                    >
                                        تقديم شكوى جديدة
                                    </Link>
                                    <Link
                                        href={route('home')}
                                        className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-7 py-3.5 text-sm font-semibold text-slate-900 transition hover:border-slate-400"
                                    >
                                        عرض الشكاوى
                                    </Link>
                                </div>
                            </div>
                        </div>
                        <div className="relative overflow-hidden rounded-[2rem] bg-white px-8 py-10 shadow-[0_30px_80px_-40px_rgba(15,23,42,0.2)]">
                            <div className="absolute inset-x-0 top-0 h-[280px] bg-gradient-to-b from-sky-600 via-sky-500 to-slate-200 opacity-90" />
                            <div className="relative space-y-6">
                                <div className="rounded-[1.75rem] bg-white/90 p-8 shadow-lg shadow-slate-900/5 ring-1 ring-slate-200">
                                    <p className="text-sm font-semibold text-slate-500">لوحة بيانات المبادرة</p>
                                    <p className="mt-4 text-xl font-semibold text-slate-950">إدارة بلاغات البلدية بسهولة</p>
                                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                                        <div className="rounded-3xl bg-slate-50 p-5">
                                            <p className="text-sm font-semibold text-slate-900">حالة البلاغ</p>
                                            <p className="mt-2 text-sm text-slate-600">تابع معالجة الشكاوى في لحظة.</p>
                                        </div>
                                        <div className="rounded-3xl bg-slate-50 p-5">
                                            <p className="text-sm font-semibold text-slate-900">الرد السريع</p>
                                            <p className="mt-2 text-sm text-slate-600">احصل على ردود وتحديثات فورية.</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="grid gap-4 sm:grid-cols-2">
                                    {services.slice(0, 2).map((item) => (
                                        <Link
                                            key={item.title}
                                            href={item.href}
                                            className="rounded-[1.5rem] border border-slate-200 bg-white p-6 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                                        >
                                            <p className={`inline-flex rounded-full px-3 py-1 text-sm font-semibold ${item.color}`}>{item.title}</p>
                                            <p className="mt-3 text-sm leading-6 text-slate-600">{item.description}</p>
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>

                    <section id="services" className="mt-16 grid gap-6 lg:grid-cols-2">
                        {services.map((service) => (
                            <Link
                                key={service.title}
                                href={service.href}
                                className="group rounded-[1.75rem] border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                            >
                                <div className="flex items-center justify-between gap-4">
                                    <h2 className="text-xl font-semibold text-slate-950">{service.title}</h2>
                                    <div className={`inline-flex rounded-full px-3 py-1 text-sm font-semibold ${service.color}`}>{service.title}</div>
                                </div>
                                <p className="mt-4 text-sm leading-7 text-slate-600">{service.description}</p>
                            </Link>
                        ))}
                    </section>

                    <section id="why" className="mt-16 rounded-[2rem] bg-white p-10 shadow-sm ring-1 ring-slate-200">
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                            <div>
                                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sky-700">لماذا منصتنا؟</p>
                                <h2 className="mt-4 text-3xl font-semibold text-slate-950">خدمة أفضل لكل مواطن</h2>
                                <p className="mt-3 max-w-xl text-sm leading-7 text-slate-600">
                                    نقدم تجربة سهلة للاستعلام، التتبع، والتعامل السريع مع بلاغاتكم في البلدية.
                                </p>
                            </div>
                        </div>
                        <div className="mt-10 grid gap-4 md:grid-cols-3">
                            {reasons.map((reason) => (
                                <div key={reason.title} className="rounded-3xl border border-slate-200 bg-slate-50 p-7">
                                    <p className="text-lg font-semibold text-slate-950">{reason.title}</p>
                                    <p className="mt-3 text-sm leading-7 text-slate-600">{reason.description}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section id="contact" className="mt-16 overflow-hidden rounded-[2rem] bg-slate-900 px-8 py-12 text-white shadow-xl shadow-slate-900/20">
                        <div className="grid gap-6 lg:grid-cols-[1.4fr_0.6fr] lg:items-center">
                            <div>
                                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sky-300">هل لديك مشكلة تريد الإبلاغ عنها؟</p>
                                <h3 className="mt-4 text-3xl font-semibold leading-tight">ابدأ الآن واخبرنا بمشكلتك في أسرع وقت.</h3>
                                <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300">
                                    نحن هنا لنرتقي بخدمة المواطنين ونضمن معالجة أسرع لشكاواكم في البلدية.
                                </p>
                            </div>
                            <div className="flex items-center justify-start lg:justify-end">
                                <Link
                                    href={route('complaints.create')}
                                    className="inline-flex rounded-full bg-sky-500 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-sky-400"
                                >
                                    ابدأ الإبلاغ
                                </Link>
                            </div>
                        </div>
                    </section>
                </main>

                <footer className="border-t border-slate-200 bg-white py-8">
                    <div className="mx-auto flex max-w-[1200px] flex-col gap-8 px-6 text-slate-600 lg:flex-row lg:items-center lg:justify-between lg:px-10">
                        <div>
                            <p className="text-base font-semibold text-slate-950">بلدية نموذجية</p>
                            <p className="mt-2 text-sm">منصة رقمية لتقديم بلاغات المواطنين ومتابعتها.</p>
                        </div>
                        <div className="flex flex-wrap items-center gap-4 text-sm">
                            <a href="#services" className="transition hover:text-slate-900">خدماتنا</a>
                            <a href="#why" className="transition hover:text-slate-900">لماذا منصتنا؟</a>
                            <a href="#contact" className="transition hover:text-slate-900">تواصل معنا</a>
                        </div>
                    </div>
                </footer>
            </div>
        </>
    );
}
