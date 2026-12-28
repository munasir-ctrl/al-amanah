import { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar,
  MessageCircle,
  Phone,
  Check,
  ChevronLeft,
  ChevronRight,
  Plus,
  Download,
  Sparkles,
} from 'lucide-react';
import { SEO } from '@/components/SEO';
import { services } from '@/data/services';
import { doctors } from '@/data/doctors';
import { siteConfig } from '@/data/siteConfig';
import { buildWhatsAppUrl, whatsappMessages } from '@/lib/whatsapp';

const steps = ['Department', 'Doctor', 'Service', 'Date', 'Time', 'Details', 'Confirmation'];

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

export function BookPage() {
  const [searchParams] = useSearchParams();
  const [step, setStep] = useState(0);
  const [data, setData] = useState({
    department: '',
    doctor: searchParams.get('doctor') || '',
    service: searchParams.get('service') || '',
    date: '',
    time: '',
    name: '',
    mobile: '',
    email: '',
  });

  const departments = [
    { id: 'Dental', label: 'Dental Care', desc: 'Dentistry, orthodontics, cosmetic dentistry' },
    { id: 'Medical', label: 'Medical Care', desc: 'Cardiology, internal medicine, Unani, homeopathy, pediatrics' },
  ];

  const filteredDoctors = data.department
    ? doctors.filter(
        (d) =>
          d.category === data.department ||
          (data.department === 'Medical' && MEDICAL_CATEGORIES.has(d.category))
      )
    : doctors;

  const filteredServices = data.department
    ? services.filter((s) => s.category === data.department)
    : services;

  const canProceed = () => {
    if (step === 0) return !!data.department;
    if (step === 1) return !!data.doctor;
    if (step === 2) return !!data.service;
    if (step === 3) return !!data.date;
    if (step === 4) return !!data.time;
    if (step === 5) return !!data.name.trim() && !!data.mobile.trim();
    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canProceed()) return;
    setStep(6);
  };

  const selectedDoctor = doctors.find((d) => d.slug === data.doctor);
  const selectedService = services.find((s) => s.slug === data.service);

  const generateCalendarLink = () => {
    const start = parseDateAndTime(data.date, data.time);
    const end = new Date(start.getTime() + 30 * 60000);
    const text = 'Appointment at Al Amanah Medical Center';
    const details = `Patient: ${data.name}\nDoctor: ${selectedDoctor?.name || 'Any available specialist'}\nService: ${selectedService?.title || 'Consultation'}`;
    const dates = `${toGoogleCalendarUtc(start)}/${toGoogleCalendarUtc(end)}`;
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(text)}&dates=${dates}&details=${encodeURIComponent(details)}&location=${encodeURIComponent(siteConfig.address.full)}`;
  };

  return (
    <>
      <SEO
        title="Book an Appointment — Al Amanah Medical Center Sharjah"
        description="Book an appointment online at Al Amanah Medical Center in Sharjah. Choose your department, doctor, service, date, and time."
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
              <Sparkles className="w-3.5 h-3.5 text-brand-greenDark" /> Online Booking
            </span>
            <h1 className="text-3xl md:text-5xl font-semibold text-brand-blue mb-3 tracking-tight">
              Book an Appointment
            </h1>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed">
              Submit your appointment request below. Our team will contact you shortly via phone or
              WhatsApp to confirm your slot.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-slate-50/60">
        <div className="container-app max-w-3xl">
          {/* Progress Bar */}
          {step < 6 && (
            <div className="flex items-center justify-center gap-1 mb-9 overflow-x-auto pb-2">
              {steps.slice(0, 6).map((s, i) => (
                <div key={s} className="flex items-center shrink-0">
                  <div
                    className={`flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-semibold transition-all ${
                      i === step
                        ? 'bg-brand-blue text-white shadow-glowBlue'
                        : i < step
                          ? 'bg-brand-greenLight border border-brand-green/35 text-accent-700'
                          : 'bg-white border border-slate-200 text-slate-400'
                    }`}
                  >
                    <span
                      className={`flex items-center justify-center w-5 h-5 rounded-full text-[10px] font-bold ${
                        i === step
                          ? 'bg-white/20 text-white'
                          : i < step
                            ? 'bg-brand-green text-white'
                            : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {i < step ? <Check className="w-3 h-3 stroke-[3]" /> : i + 1}
                    </span>
                    <span className="hidden sm:inline">{s}</span>
                  </div>
                  {i < 5 && <ChevronRight className="w-4 h-4 text-slate-300 mx-1 shrink-0" />}
                </div>
              ))}
            </div>
          )}

          <div className="clinic-card p-6 md:p-10 relative overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -14 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* Step 0: Department */}
                {step === 0 && (
                  <div>
                    <h2 className="text-2xl font-semibold text-brand-blue mb-2">Choose Department</h2>
                    <p className="text-sm text-slate-600 mb-6">
                      Select the medical department or specialty you need.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {departments.map((dept) => (
                        <motion.button
                          type="button"
                          key={dept.id}
                          whileHover={{ y: -2 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => setData({ ...data, department: dept.id, doctor: '', service: '' })}
                          className={`p-6 rounded-2xl border-2 text-left transition-all ${
                            data.department === dept.id
                              ? 'border-brand-green bg-brand-greenLight/45 shadow-soft'
                              : 'border-slate-200/80 hover:border-brand-blue/40 bg-white'
                          }`}
                        >
                          <h3 className="text-xl font-semibold text-brand-blue mb-1">{dept.label}</h3>
                          <p className="text-xs text-slate-600 leading-relaxed">{dept.desc}</p>
                        </motion.button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Step 1: Doctor */}
                {step === 1 && (
                  <div>
                    <h2 className="text-2xl font-semibold text-brand-blue mb-2">Choose Doctor</h2>
                    <p className="text-sm text-slate-600 mb-6">
                      Select your preferred practitioner or choose no preference.
                    </p>
                    <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
                      {filteredDoctors.map((doc) => (
                        <motion.button
                          type="button"
                          key={doc.slug}
                          whileHover={{ scale: 1.01 }}
                          whileTap={{ scale: 0.99 }}
                          onClick={() => setData({ ...data, doctor: doc.slug })}
                          className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 text-left transition-all ${
                            data.doctor === doc.slug
                              ? 'border-brand-green bg-brand-greenLight/45 shadow-soft'
                              : 'border-slate-200/80 hover:border-brand-blue/40 bg-white'
                          }`}
                        >
                          <img
                            src={doc.image}
                            alt={doc.name}
                            className="w-12 h-12 rounded-xl object-cover object-top shrink-0 border border-slate-200"
                          />
                          <div>
                            <h3 className="text-base font-semibold text-brand-blue">{doc.name}</h3>
                            <p className="text-xs text-slate-500">{doc.title}</p>
                          </div>
                        </motion.button>
                      ))}
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.99 }}
                        onClick={() => setData({ ...data, doctor: 'any' })}
                        className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 text-left transition-all ${
                          data.doctor === 'any'
                            ? 'border-brand-green bg-brand-greenLight/45 shadow-soft'
                            : 'border-slate-200/80 hover:border-brand-blue/40 bg-white'
                        }`}
                      >
                        <div className="w-12 h-12 rounded-xl bg-brand-blueLight flex items-center justify-center shrink-0">
                          <Plus className="w-5 h-5 text-brand-blue" />
                        </div>
                        <div>
                          <h3 className="text-base font-semibold text-brand-blue">No Preference</h3>
                          <p className="text-xs text-slate-500">
                            First available doctor in this department
                          </p>
                        </div>
                      </motion.button>
                    </div>
                  </div>
                )}

                {/* Step 2: Service */}
                {step === 2 && (
                  <div>
                    <h2 className="text-2xl font-semibold text-brand-blue mb-2">Choose Service</h2>
                    <p className="text-sm text-slate-600 mb-6">
                      Select the specific treatment or consultation required.
                    </p>
                    <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
                      {filteredServices.map((srv) => (
                        <motion.button
                          type="button"
                          key={srv.slug}
                          whileHover={{ scale: 1.01 }}
                          whileTap={{ scale: 0.99 }}
                          onClick={() => setData({ ...data, service: srv.slug })}
                          className={`w-full flex items-center justify-between p-4 rounded-2xl border-2 text-left transition-all ${
                            data.service === srv.slug
                              ? 'border-brand-green bg-brand-greenLight/45 shadow-soft'
                              : 'border-slate-200/80 hover:border-brand-blue/40 bg-white'
                          }`}
                        >
                          <div className="pr-4">
                            <h3 className="text-base font-semibold text-brand-blue mb-0.5">
                              {srv.title}
                            </h3>
                            <p className="text-xs text-slate-500 line-clamp-1">
                              {srv.shortDescription}
                            </p>
                          </div>
                          {srv.price && (
                            <span className="text-xs font-bold text-brand-blue shrink-0 bg-brand-blueLight px-3 py-1.5 rounded-xl">
                              {srv.price}
                            </span>
                          )}
                        </motion.button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Step 3: Date */}
                {step === 3 && (
                  <div>
                    <h2 className="text-2xl font-semibold text-brand-blue mb-2">Choose Date</h2>
                    <p className="text-sm text-slate-600 mb-6">
                      Select your preferred date for the appointment.
                    </p>
                    <div className="max-w-md mx-auto">
                      <input
                        type="date"
                        value={data.date}
                        min={new Date().toISOString().split('T')[0]}
                        onChange={(e) => setData({ ...data, date: e.target.value })}
                        className="w-full px-4 py-3.5 rounded-2xl border border-slate-200 bg-white text-brand-blue font-medium focus:border-brand-green focus:ring-4 focus:ring-brand-green/15 outline-none transition-all shadow-soft"
                      />
                    </div>
                  </div>
                )}

                {/* Step 4: Time */}
                {step === 4 && (
                  <div>
                    <h2 className="text-2xl font-semibold text-brand-blue mb-2">Choose Time Slot</h2>
                    <p className="text-sm text-slate-600 mb-6">
                      Select your preferred consultation time.
                    </p>
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
                      {timeSlots.map((slot) => (
                        <motion.button
                          type="button"
                          key={slot}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => setData({ ...data, time: slot })}
                          className={`py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                            data.time === slot
                              ? 'bg-brand-blue text-white shadow-glowBlue'
                              : 'bg-slate-50 text-brand-blue hover:bg-brand-greenLight border border-slate-200/70'
                          }`}
                        >
                          {slot}
                        </motion.button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Step 5: Details */}
                {step === 5 && (
                  <form id="booking-details-form" onSubmit={handleSubmit}>
                    <h2 className="text-2xl font-semibold text-brand-blue mb-2">Your Contact Details</h2>
                    <p className="text-sm text-slate-600 mb-6">
                      Provide your contact info so we can verify and confirm your booking.
                    </p>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-brand-blue mb-1.5">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={data.name}
                          onChange={(e) => setData({ ...data, name: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-brand-blue focus:border-brand-green focus:ring-4 focus:ring-brand-green/15 outline-none transition-all text-sm"
                          placeholder="e.g. Ahmed Al Mansoori"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-brand-blue mb-1.5">
                          Mobile Number *
                        </label>
                        <input
                          type="tel"
                          required
                          value={data.mobile}
                          onChange={(e) => setData({ ...data, mobile: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-brand-blue focus:border-brand-green focus:ring-4 focus:ring-brand-green/15 outline-none transition-all text-sm"
                          placeholder="e.g. 050 123 4567"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-brand-blue mb-1.5">
                          Email Address (Optional)
                        </label>
                        <input
                          type="email"
                          value={data.email}
                          onChange={(e) => setData({ ...data, email: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-brand-blue focus:border-brand-green focus:ring-4 focus:ring-brand-green/15 outline-none transition-all text-sm"
                          placeholder="your.email@example.com"
                        />
                      </div>
                    </div>
                    <button type="submit" className="btn btn-accent btn-sheen w-full mt-6 py-3.5">
                      <Calendar className="w-4 h-4" /> Submit Appointment Request
                    </button>
                  </form>
                )}

                {/* Step 6: Confirmation */}
                {step === 6 && (
                  <div className="text-center py-4">
                    <div className="flex items-center justify-center w-20 h-20 rounded-full bg-brand-greenLight border border-brand-green/40 mx-auto mb-6 shadow-soft">
                      <Check className="w-10 h-10 text-brand-greenDark stroke-[2.5]" />
                    </div>
                    <h2 className="text-3xl font-semibold text-brand-blue mb-2">
                      Request Received Successfully!
                    </h2>
                    <p className="text-sm text-slate-600 mb-8 max-w-md mx-auto">
                      Our reception team will review your appointment request and reach out shortly to
                      confirm.
                    </p>

                    <div className="p-6 text-left max-w-md mx-auto mb-8 bg-brand-blueLight/50 border border-slate-200/80 rounded-2xl">
                      <div className="space-y-3 text-sm">
                        <div className="flex justify-between border-b border-slate-200/60 pb-2">
                          <span className="text-slate-500 font-medium">Doctor</span>
                          <span className="font-semibold text-brand-blue">
                            {selectedDoctor?.name || 'Any available specialist'}
                          </span>
                        </div>
                        <div className="flex justify-between border-b border-slate-200/60 pb-2">
                          <span className="text-slate-500 font-medium">Department</span>
                          <span className="font-semibold text-brand-blue">{data.department}</span>
                        </div>
                        <div className="flex justify-between border-b border-slate-200/60 pb-2">
                          <span className="text-slate-500 font-medium">Service</span>
                          <span className="font-semibold text-brand-blue">
                            {selectedService?.title || 'General Consultation'}
                          </span>
                        </div>
                        <div className="flex justify-between border-b border-slate-200/60 pb-2">
                          <span className="text-slate-500 font-medium">Date</span>
                          <span className="font-semibold text-brand-blue">{data.date}</span>
                        </div>
                        <div className="flex justify-between border-b border-slate-200/60 pb-2">
                          <span className="text-slate-500 font-medium">Time</span>
                          <span className="font-semibold text-brand-blue">{data.time}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500 font-medium">Contact</span>
                          <span className="font-semibold text-brand-blue">{data.mobile}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap justify-center gap-3 mb-6">
                      <a
                        href={buildWhatsAppUrl(whatsappMessages.general)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-whatsapp px-6 py-3"
                      >
                        <MessageCircle className="w-4 h-4" /> Chat on WhatsApp
                      </a>
                      <a
                        href={`tel:${siteConfig.phoneRaw}`}
                        className="btn btn-primary px-6 py-3"
                      >
                        <Phone className="w-4 h-4 text-brand-green" /> Call Clinic
                      </a>
                      <a
                        href={generateCalendarLink()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline px-6 py-3"
                      >
                        <Download className="w-4 h-4" /> Add to Calendar
                      </a>
                    </div>
                    <Link
                      to="/"
                      className="inline-block text-xs font-semibold text-slate-500 hover:text-brand-blue transition-colors"
                    >
                      Return to Homepage
                    </Link>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Navigation Buttons */}
            {step < 5 && (
              <div className="flex justify-between mt-10 pt-6 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setStep(Math.max(0, step - 1))}
                  disabled={step === 0}
                  className="btn btn-outline"
                >
                  <ChevronLeft className="w-4 h-4" /> Back
                </button>
                <button
                  type="button"
                  onClick={() => canProceed() && setStep(step + 1)}
                  disabled={!canProceed()}
                  className="btn btn-primary"
                >
                  Next <ChevronRight className="w-4 h-4 text-brand-green" />
                </button>
              </div>
            )}
            {step === 5 && (
              <div className="flex justify-between mt-10 pt-6 border-t border-slate-100">
                <button type="button" onClick={() => setStep(4)} className="btn btn-outline">
                  <ChevronLeft className="w-4 h-4" /> Back
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}