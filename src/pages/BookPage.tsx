import { useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Calendar,
  MessageCircle,
  Phone,
  Check,
  Download,
  Sparkles,
  Copy,
  Clock,
} from 'lucide-react';
import { SEO } from '@/components/SEO';
import { doctors } from '@/data/doctors';
import { siteConfig } from '@/data/siteConfig';

const WHATSAPP_NUMBER = '971541442899'; // 054 144 2899
const WHATSAPP_DISPLAY = '+971 54 144 2899';

const timeSlots = [
  '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '12:00 PM', '12:30 PM', '04:00 PM', '04:30 PM', '05:00 PM', '05:30 PM',
  '06:00 PM', '06:30 PM', '07:00 PM', '07:30 PM', '08:00 PM', '08:30 PM',
];

const MEDICAL_CATEGORIES = new Set([
  'Internal Medicine',
  'ENT',
  'Cardiology',
  'Pediatrics',
  'General Practice',
  'Homoeopathy',
  'Unani',
]);

function getLocalTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function parseDateAndTime(dateStr: string, timeStr: string): Date {
  const [year, month, day] = dateStr.split('-').map(Number);
  const match = timeStr.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!year || !month || !day || !match) return new Date();

  let hours = Number(match[1]);
  const minutes = Number(match[2]);
  const period = match[3].toUpperCase();

  if (period === 'PM' && hours !== 12) hours += 12;
  if (period === 'AM' && hours === 12) hours = 0;

  return new Date(year, month - 1, day, hours, minutes, 0);
}

function toGoogleCalendarUtc(date: Date): string {
  return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
}

function buildBookingWhatsAppUrl(params: {
  name?: string;
  mobile?: string;
  email?: string;
  department?: string;
  doctorName?: string;
  date?: string;
  time?: string;
}): string {
  const lines = [
    'Hello Al Amanah Medical Center, I would like to book an appointment:',
    params.name ? `• Patient: ${params.name}` : null,
    params.mobile ? `• Mobile: ${params.mobile}` : null,
    params.email ? `• Email: ${params.email}` : null,
    params.department ? `• Department: ${params.department}` : null,
    params.doctorName ? `• Doctor: ${params.doctorName}` : null,
    params.date ? `• Preferred Date: ${params.date}` : null,
    params.time ? `• Preferred Time: ${params.time}` : null,
  ].filter(Boolean);

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function BookPage() {
  const [searchParams] = useSearchParams();
  const [confirmed, setConfirmed] = useState(false);
  const [copied, setCopied] = useState(false);
  const [data, setData] = useState({
    department: 'Dental',
    doctor: searchParams.get('doctor') || 'any',
    date: getLocalTodayIso(),
    time: '',
    name: '',
    mobile: '',
    email: '',
  });

  const departments = [
    { id: 'Dental', label: 'Dental Care', desc: 'Dentistry, orthodontics, cosmetic dentistry' },
    { id: 'Medical', label: 'Medical Care', desc: 'Cardiology, internal medicine, Unani, homeopathy, pediatrics' },
  ];

  const filteredDoctors = useMemo(
    () =>
      data.department
        ? doctors.filter(
            (d) =>
              d.category === data.department ||
              (data.department === 'Medical' && MEDICAL_CATEGORIES.has(d.category))
          )
        : doctors,
    [data.department]
  );

  const selectedDoctor = doctors.find((d) => d.slug === data.doctor);
  const doctorLabel =
    data.doctor === 'any'
      ? 'First available specialist'
      : selectedDoctor?.name || 'Any available specialist';

  const whatsappBookingUrl = buildBookingWhatsAppUrl({
    name: data.name.trim() || undefined,
    mobile: data.mobile.trim() || undefined,
    email: data.email.trim() || undefined,
    department: data.department || undefined,
    doctorName: doctorLabel,
    date: data.date || undefined,
    time: data.time || undefined,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!data.name.trim() || !data.mobile.trim() || !data.date) return;
    setConfirmed(true);
  };

  const handleCopySummary = async () => {
    const summary = [
      'Al Amanah Medical Center — Appointment Request',
      `Patient: ${data.name || '-'}`,
      `Mobile: ${data.mobile || '-'}`,
      `Department: ${data.department || '-'}`,
      `Doctor: ${doctorLabel}`,
      `Date: ${data.date || '-'}`,
      `Time: ${data.time || 'Any available time'}`,
      `WhatsApp: ${WHATSAPP_DISPLAY}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const generateCalendarLink = () => {
    const start = parseDateAndTime(data.date, data.time || '10:00 AM');
    const end = new Date(start.getTime() + 30 * 60000);
    const text = 'Appointment at Al Amanah Medical Center';
    const details = `Patient: ${data.name}\nDoctor: ${doctorLabel}\nWhatsApp: ${WHATSAPP_DISPLAY}`;
    const dates = `${toGoogleCalendarUtc(start)}/${toGoogleCalendarUtc(end)}`;
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(text)}&dates=${dates}&details=${encodeURIComponent(details)}&location=${encodeURIComponent(siteConfig.address.full)}`;
  };

  return (
    <>
      <SEO
        title="Book an Appointment — Al Amanah Medical Center Sharjah"
        description="Book an appointment online or via WhatsApp at Al Amanah Medical Center in Sharjah."
        canonical="/book"
      />

      {/* Header */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-blueLight/75 via-white to-white py-12 md:py-16 border-b border-slate-100">
        <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-brand-green/15 blur-3xl animate-pulse-soft" />
        <div className="container-app relative text-center max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="clinic-badge mb-4 shadow-soft">
              <Sparkles className="w-3.5 h-3.5 text-brand-greenDark" /> Fast WhatsApp Booking
            </span>
            <h1 className="text-3xl md:text-5xl font-semibold text-brand-blue mb-3 tracking-tight">
              Book an Appointment
            </h1>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed mb-6">
              Pick a department, date, and your details below—then confirm in one tap on WhatsApp.
            </p>

            <div className="inline-flex flex-wrap items-center justify-center gap-3 rounded-2xl bg-white border border-emerald-200/80 px-4 py-3 shadow-soft">
              <div className="text-left">
                <div className="text-xs font-bold text-brand-blue">Instant WhatsApp Desk</div>
                <div className="text-[11px] text-slate-500 flex items-center gap-1">
                  <Clock className="w-3 h-3 text-emerald-600" /> {WHATSAPP_DISPLAY} · Quick reply
                </div>
              </div>
              <a
                href={whatsappBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp px-4 py-2.5 text-xs sm:text-sm"
              >
                <MessageCircle className="w-4 h-4" /> Book on WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-slate-50/60">
        <div className="container-app max-w-2xl">
          <div className="clinic-card p-6 md:p-9 bg-white rounded-3xl border border-slate-100 shadow-soft">
            {!confirmed ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Department */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-brand-blue mb-2.5">
                    Department
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {departments.map((dept) => {
                      const active = data.department === dept.id;
                      return (
                        <button
                          type="button"
                          key={dept.id}
                          onClick={() => setData({ ...data, department: dept.id, doctor: 'any' })}
                          className={`p-4 rounded-2xl border-2 text-left transition-all ${
                            active
                              ? 'border-brand-green bg-brand-greenLight/45 shadow-soft'
                              : 'border-slate-200/80 hover:border-brand-blue/40 bg-white'
                          }`}
                        >
                          <div className="text-base font-semibold text-brand-blue">{dept.label}</div>
                          <div className="text-xs text-slate-600 mt-0.5">{dept.desc}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Doctor */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-brand-blue mb-2">
                    Doctor (Optional)
                  </label>
                  <select
                    value={data.doctor}
                    onChange={(e) => setData({ ...data, doctor: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-brand-blue text-sm focus:border-brand-green focus:ring-4 focus:ring-brand-green/15 outline-none transition-all"
                  >
                    <option value="any">No preference — first available specialist</option>
                    {filteredDoctors.map((doc) => (
                      <option key={doc.slug} value={doc.slug}>
                        {doc.name} — {doc.title}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Date & Time */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-brand-blue mb-2">
                      Preferred Date *
                    </label>
                    <input
                      type="date"
                      required
                      value={data.date}
                      min={getLocalTodayIso()}
                      onChange={(e) => setData({ ...data, date: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-brand-blue text-sm focus:border-brand-green focus:ring-4 focus:ring-brand-green/15 outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-brand-blue mb-2">
                      Preferred Time (Optional)
                    </label>
                    <select
                      value={data.time}
                      onChange={(e) => setData({ ...data, time: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-brand-blue text-sm focus:border-brand-green focus:ring-4 focus:ring-brand-green/15 outline-none transition-all"
                    >
                      <option value="">Any available time</option>
                      {timeSlots.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Contact */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-brand-blue mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={data.name}
                      onChange={(e) => setData({ ...data, name: e.target.value })}
                      placeholder="e.g. Ahmed Al Mansoori"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-brand-blue text-sm focus:border-brand-green focus:ring-4 focus:ring-brand-green/15 outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-brand-blue mb-2">
                      Mobile Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={data.mobile}
                      onChange={(e) => setData({ ...data, mobile: e.target.value })}
                      placeholder="e.g. 050 123 4567"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-brand-blue text-sm focus:border-brand-green focus:ring-4 focus:ring-brand-green/15 outline-none transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-brand-blue mb-2">
                    Email Address (Optional)
                  </label>
                  <input
                    type="email"
                    value={data.email}
                    onChange={(e) => setData({ ...data, email: e.target.value })}
                    placeholder="your.email@example.com"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-brand-blue text-sm focus:border-brand-green focus:ring-4 focus:ring-brand-green/15 outline-none transition-all"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <a
                    href={whatsappBookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-whatsapp py-3.5 justify-center"
                  >
                    <MessageCircle className="w-4 h-4" /> Send on WhatsApp
                  </a>
                  <button type="submit" className="btn btn-accent btn-sheen py-3.5 justify-center">
                    <Calendar className="w-4 h-4" /> Review &amp; Confirm
                  </button>
                </div>
              </form>
            ) : (
              <div className="text-center py-4">
                <div className="flex items-center justify-center w-16 h-16 rounded-full bg-brand-greenLight border border-brand-green/40 mx-auto mb-5 shadow-soft">
                  <Check className="w-8 h-8 text-brand-greenDark stroke-[2.5]" />
                </div>
                <h2 className="text-2xl md:text-3xl font-semibold text-brand-blue mb-2">
                  Request Ready to Confirm!
                </h2>
                <p className="text-sm text-slate-600 mb-6 max-w-md mx-auto">
                  Tap below to send your details to our WhatsApp desk ({WHATSAPP_DISPLAY}).
                </p>

                <div className="p-5 text-left max-w-md mx-auto mb-6 bg-brand-blueLight/50 border border-slate-200/80 rounded-2xl space-y-2.5 text-sm">
                  <div className="flex justify-between border-b border-slate-200/60 pb-2">
                    <span className="text-slate-500">Patient</span>
                    <span className="font-semibold text-brand-blue">{data.name}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-200/60 pb-2">
                    <span className="text-slate-500">Department</span>
                    <span className="font-semibold text-brand-blue">{data.department}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-200/60 pb-2">
                    <span className="text-slate-500">Doctor</span>
                    <span className="font-semibold text-brand-blue">{doctorLabel}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-200/60 pb-2">
                    <span className="text-slate-500">Date &amp; Time</span>
                    <span className="font-semibold text-brand-blue">
                      {data.date} {data.time ? `· ${data.time}` : ''}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Mobile</span>
                    <span className="font-semibold text-brand-blue">{data.mobile}</span>
                  </div>
                </div>

                <div className="flex flex-wrap justify-center gap-3 mb-5">
                  <a
                    href={whatsappBookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-whatsapp px-6 py-3 text-sm"
                  >
                    <MessageCircle className="w-4 h-4" /> Confirm on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="btn btn-outline px-5 py-3 text-sm"
                  >
                    <Copy className="w-4 h-4" /> {copied ? 'Copied!' : 'Copy Summary'}
                  </button>
                  <a href={`tel:${siteConfig.phoneRaw}`} className="btn btn-primary px-5 py-3 text-sm">
                    <Phone className="w-4 h-4 text-brand-green" /> Call Clinic
                  </a>
                  <a
                    href={generateCalendarLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline px-5 py-3 text-sm"
                  >
                    <Download className="w-4 h-4" /> Add to Calendar
                  </a>
                </div>

                <div className="flex items-center justify-center gap-4 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setConfirmed(false)}
                    className="text-brand-blue hover:underline"
                  >
                    Edit Details
                  </button>
                  <span className="text-slate-300">|</span>
                  <Link to="/" className="text-slate-500 hover:text-brand-blue">
                    Return to Homepage
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
