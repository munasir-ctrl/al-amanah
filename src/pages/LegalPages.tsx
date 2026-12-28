import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldCheck, FileText, AlertTriangle, ArrowLeft, Home, Sparkles } from 'lucide-react';
import { SEO } from '@/components/SEO';
import { siteConfig } from '@/data/siteConfig';

function LegalLayout({
  badge,
  title,
  icon: Icon,
  children,
}: {
  badge: string;
  title: string;
  icon: typeof ShieldCheck;
  children: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-brand-blueLight/60 via-white to-slate-50/70 py-14 md:py-20">
      <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-brand-green/12 blur-3xl" />

      <div className="container-app max-w-3xl relative">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-brand-blue hover:text-brand-greenDark transition-colors mb-8 group"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          Back to Home
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="clinic-card p-7 sm:p-10 md:p-12 relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-brand-blue via-primary-500 to-brand-green" />

          <div className="mb-8 pb-6 border-b border-slate-100">
            <span className="clinic-badge mb-4">
              <Icon className="w-3.5 h-3.5 text-brand-greenDark" />
              {badge}
            </span>
            <h1 className="text-3xl sm:text-4xl font-semibold text-brand-blue tracking-tight">
              {title}
            </h1>
          </div>

          <div className="space-y-5 text-sm sm:text-base text-slate-600 leading-relaxed">
            {children}
            <p className="text-xs font-medium text-slate-400 pt-6 border-t border-slate-100">
              Last updated: {new Date().getFullYear()}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function PrivacyPolicyPage() {
  return (
    <>
      <SEO
        title="Privacy Policy"
        description="Privacy Policy for Al Amanah Medical Center."
        canonical="/privacy-policy"
      />
      <LegalLayout badge="Legal & Privacy" title="Privacy Policy" icon={ShieldCheck}>
        <p>
          At <strong className="text-brand-blue">{siteConfig.legalName}</strong>, we are committed
          to protecting your privacy and ensuring the confidentiality of your personal and health
          information.
        </p>

        <h2 className="text-xl font-semibold text-brand-blue pt-2">Information We Collect</h2>
        <p>
          We collect only the minimum information necessary to provide our services: your name,
          contact number, email (if provided), appointment preferences, and insurance details (if
          applicable). We do not collect medical information through our website forms.
        </p>

        <h2 className="text-xl font-semibold text-brand-blue pt-2">How We Use Your Information</h2>
        <p>
          Your information is used solely for the purpose of scheduling appointments, verifying
          insurance coverage, and providing healthcare services. We do not share your information
          with third parties without your consent, except as required by law.
        </p>

        <h2 className="text-xl font-semibold text-brand-blue pt-2">Data Security</h2>
        <p>
          We implement appropriate technical and organizational measures to protect your personal
          information against unauthorized access, alteration, or disclosure.
        </p>

        <h2 className="text-xl font-semibold text-brand-blue pt-2">Your Rights</h2>
        <p>
          You have the right to access, correct, or request deletion of your personal information.
          To exercise these rights, please contact us.
        </p>

        <h2 className="text-xl font-semibold text-brand-blue pt-2">Contact</h2>
        <p>
          For any privacy-related questions, please contact us at{' '}
          <a href={`mailto:${siteConfig.email}`} className="font-semibold text-brand-blue hover:text-brand-greenDark">
            {siteConfig.email}
          </a>{' '}
          or{' '}
          <a href={`tel:${siteConfig.phoneRaw}`} className="font-semibold text-brand-blue hover:text-brand-greenDark">
            {siteConfig.phone}
          </a>
          .
        </p>
      </LegalLayout>
    </>
  );
}

export function TermsPage() {
  return (
    <>
      <SEO
        title="Terms & Conditions"
        description="Terms and Conditions for Al Amanah Medical Center."
        canonical="/terms"
      />
      <LegalLayout badge="Terms of Service" title="Terms & Conditions" icon={FileText}>
        <p>
          By using the website and services of{' '}
          <strong className="text-brand-blue">{siteConfig.legalName}</strong>, you agree to the
          following terms and conditions.
        </p>

        <h2 className="text-xl font-semibold text-brand-blue pt-2">Appointment Requests</h2>
        <p>
          Appointments booked through our website are requests, not confirmed bookings. Our team
          will contact you to confirm availability. We reserve the right to reschedule or decline
          appointment requests.
        </p>

        <h2 className="text-xl font-semibold text-brand-blue pt-2">Pricing</h2>
        <p>
          Prices displayed on this website are indicative and may vary depending on clinical
          assessment. Please confirm the final price with our team before or during your visit.
        </p>

        <h2 className="text-xl font-semibold text-brand-blue pt-2">Insurance</h2>
        <p>
          Insurance coverage is subject to plan eligibility, authorization, and the terms of your
          insurance provider. We do not guarantee coverage for any specific treatment.
        </p>

        <h2 className="text-xl font-semibold text-brand-blue pt-2">Medical Disclaimer</h2>
        <p>
          The information provided on this website is for general guidance only and does not replace
          professional medical assessment, diagnosis, or treatment.
        </p>
      </LegalLayout>
    </>
  );
}

export function MedicalDisclaimerPage() {
  return (
    <>
      <SEO
        title="Medical Disclaimer"
        description="Medical Disclaimer for Al Amanah Medical Center."
        canonical="/medical-disclaimer"
      />
      <LegalLayout badge="Clinical Notice" title="Medical Disclaimer" icon={AlertTriangle}>
        <p>
          The information provided on the{' '}
          <strong className="text-brand-blue">{siteConfig.legalName}</strong> website is for general
          informational purposes only and is not a substitute for professional medical advice,
          diagnosis, or treatment.
        </p>

        <h2 className="text-xl font-semibold text-brand-blue pt-2">
          Always Seek Professional Advice
        </h2>
        <p>
          Always seek the advice of a qualified healthcare provider with any questions you may have
          regarding a medical condition. Never disregard professional medical advice or delay
          seeking it because of something you have read on this website.
        </p>

        <h2 className="text-xl font-semibold text-brand-blue pt-2">
          No Medical Diagnosis Through This Website
        </h2>
        <p>
          The symptom search and navigation tools on this website are designed to help you find the
          right service. They do not provide medical diagnosis. Only a qualified healthcare
          professional can diagnose and treat medical conditions.
        </p>

        <h2 className="text-xl font-semibold text-brand-blue pt-2">Emergency Situations</h2>
        <p>
          If you think you may have a medical emergency, contact your nearest emergency department
          or call <strong className="text-brand-blue">998 (UAE emergency number)</strong>{' '}
          immediately. Do not rely on this website for emergency medical advice.
        </p>
      </LegalLayout>
    </>
  );
}

export function NotFoundPage() {
  return (
    <>
      <SEO title="Page Not Found" description="The page you are looking for could not be found." />
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-blueLight/70 via-white to-white py-24 md:py-32">
        <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-brand-green/15 blur-3xl animate-pulse-soft" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-brand-blue/10 blur-3xl animate-float-slow" />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="container-app relative text-center max-w-lg mx-auto"
        >
          <span className="clinic-badge mb-5 shadow-soft">
            <Sparkles className="w-3.5 h-3.5 text-brand-greenDark" /> Error 404
          </span>
          <p className="text-7xl sm:text-8xl font-serif font-semibold bg-gradient-to-r from-brand-blue to-brand-green bg-clip-text text-transparent mb-4">
            404
          </p>
          <h1 className="text-3xl sm:text-4xl font-semibold text-brand-blue mb-3 tracking-tight">
            Page Not Found
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mb-8 leading-relaxed">
            The page you are looking for might have been moved or no longer exists.
          </p>
          <Link to="/" className="btn btn-primary btn-sheen px-7 py-3.5">
            <Home className="w-4 h-4 text-brand-green" /> Back to Home
          </Link>
        </motion.div>
      </section>
    </>
  );
}