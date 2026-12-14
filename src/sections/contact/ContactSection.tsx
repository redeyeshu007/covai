import React, { useState, useEffect } from 'react';
import { useSearchParams, useLocation } from 'react-router-dom';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
} from 'lucide-react';
import { siteConfig } from '@/constants/siteConfig';

interface FormState {
  fullName: string;
  phoneNumber: string;
  emailAddress: string;
  serviceRequired: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  phoneNumber?: string;
  emailAddress?: string;
  serviceRequired?: string;
  message?: string;
}

const SERVICE_OPTIONS = [
  'Residential Air Conditioning',
  'Commercial Air Conditioning',
  'AC Installation',
  'AC Repair & Service',
  'AC Maintenance',
  'General Enquiry',
];

export const ContactSection: React.FC = () => {
  const [searchParams] = useSearchParams();
  const location = useLocation();

  const [formData, setFormData] = useState<FormState>(() => {
    let initialService = '';
    try {
      const urlParams = new URLSearchParams(window.location.search);
      const paramService = urlParams.get('service');
      if (paramService && SERVICE_OPTIONS.includes(paramService)) {
        initialService = paramService;
      }
    } catch {
      // ignore
    }
    return {
      fullName: '',
      phoneNumber: '',
      emailAddress: '',
      serviceRequired: initialService,
      message: '',
    };
  });

  useEffect(() => {
    const serviceParam =
      searchParams.get('service') ||
      (location.state as { service?: string } | null)?.service;

    if (serviceParam && SERVICE_OPTIONS.includes(serviceParam)) {
      setFormData(prev => ({
        ...prev,
        serviceRequired: serviceParam,
      }));
    }
  }, [searchParams, location.state]);

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<FormState | null>(null);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full Name is required.';
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = 'Please enter at least 2 characters.';
    }

    const phoneDigits = formData.phoneNumber.replace(/\D/g, '');
    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = 'Phone Number is required.';
    } else if (phoneDigits.length < 10) {
      newErrors.phoneNumber = 'Please enter a valid phone number (at least 10 digits).';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.emailAddress.trim()) {
      newErrors.emailAddress = 'Email Address is required.';
    } else if (!emailRegex.test(formData.emailAddress.trim())) {
      newErrors.emailAddress = 'Please enter a valid email address.';
    }

    if (!formData.serviceRequired) {
      newErrors.serviceRequired = 'Please select a service required.';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required.';
    } else if (formData.message.trim().length < 5) {
      newErrors.message = 'Please provide at least 5 characters for your message.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate reliable form processing and validation
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedData({ ...formData });
      setFormData({
        fullName: '',
        phoneNumber: '',
        emailAddress: '',
        serviceRequired: '',
        message: '',
      });
      setErrors({});
    }, 600);
  };

  const handleReset = () => {
    setSubmittedData(null);
  };

  const cleanPhone = siteConfig.contact.phone.replace(/\s+/g, '');
  const cleanEmergencyPhone = siteConfig.contact.emergencyPhone.replace(/\s+/g, '');

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="w-full bg-[#FFFFFF] py-14 sm:py-18 md:py-24 select-none"
    >
      <div className="w-full max-w-[1240px] mx-auto px-4 sm:px-6 md:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12 md:mb-16">
          <h1
            id="contact-heading"
            className="text-3xl sm:text-4xl md:text-[42px] lg:text-[46px] font-extrabold text-[#111827] tracking-tight leading-[1.14] font-sans"
          >
            Let's Talk Cooling Solutions.
          </h1>
          <div className="w-12 h-1 bg-[#D71920] rounded-xs mx-auto mt-3.5 mb-4 sm:mb-5" aria-hidden="true" />
          <p className="text-[#667085] text-base sm:text-lg leading-relaxed font-sans">
            Have questions about our air conditioning solutions? Get in touch with our team for
            product enquiries, installation and service support.
          </p>
        </div>

        {/* Two-Column Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* LEFT SIDE: Contact Enquiry Form */}
          <div className="lg:col-span-7 bg-[#FFFFFF] rounded-2xl p-6 sm:p-8 md:p-10 border border-gray-200 shadow-sm flex flex-col justify-between">
            {submittedData ? (
              <div className="py-8 sm:py-12 flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mb-5 border border-emerald-200">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#111827] mb-2.5 font-sans">
                  Enquiry Prepared Successfully
                </h3>
                <p className="text-[#667085] text-base max-w-md mb-6 leading-relaxed">
                  Thank you, <strong className="text-[#111827]">{submittedData.fullName}</strong>.
                  Your request for{' '}
                  <span className="text-[#D71920] font-semibold">
                    {submittedData.serviceRequired}
                  </span>{' '}
                  has been validated.
                </p>

                {/* Honest Submission Integration Notice */}
                <div className="w-full max-w-lg p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-left text-xs sm:text-sm mb-6 leading-relaxed flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block font-semibold mb-0.5">
                      Submission Integration Notice:
                    </strong>
                    Live server email transmission is pending backend configuration. For immediate
                    response or urgent support, please reach our dispatch directly via telephone or
                    email below.
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3 w-full max-w-md">
                  <a
                    href={`tel:${cleanPhone}`}
                    className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-[#D71920] hover:bg-[#B8141A] text-white font-bold text-sm transition-colors shadow-xs"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Call {siteConfig.contact.phone}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="flex-1 inline-flex items-center justify-center py-3 px-5 rounded-xl border border-gray-300 text-gray-700 hover:bg-gray-50 text-sm font-semibold transition-colors cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5 text-left">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#111827] tracking-tight mb-1 font-sans">
                    Send an Enquiry
                  </h3>
                  <p className="text-sm text-[#667085] mb-5">
                    Fill out the form below and an HVAC specialist will get back to you promptly.
                  </p>
                </div>

                {/* Full Name */}
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-sm font-semibold text-[#111827] mb-1.5 font-sans"
                  >
                    Full Name <span className="text-[#D71920]">*</span>
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className={`w-full px-4 py-3 rounded-xl border bg-white text-[#111827] text-sm focus:outline-none focus:ring-2 transition-all font-sans ${
                      errors.fullName
                        ? 'border-red-400 focus:ring-red-200'
                        : 'border-gray-300 focus:border-[#D71920] focus:ring-[#D71920]/20'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="text-xs text-red-600 mt-1 font-medium">{errors.fullName}</p>
                  )}
                </div>

                {/* Grid: Phone & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  {/* Phone Number */}
                  <div>
                    <label
                      htmlFor="phoneNumber"
                      className="block text-sm font-semibold text-[#111827] mb-1.5 font-sans"
                    >
                      Phone Number <span className="text-[#D71920]">*</span>
                    </label>
                    <input
                      type="tel"
                      id="phoneNumber"
                      name="phoneNumber"
                      value={formData.phoneNumber}
                      onChange={handleChange}
                      placeholder="099421 83556"
                      className={`w-full px-4 py-3 rounded-xl border bg-white text-[#111827] text-sm focus:outline-none focus:ring-2 transition-all font-sans ${
                        errors.phoneNumber
                          ? 'border-red-400 focus:ring-red-200'
                          : 'border-gray-300 focus:border-[#D71920] focus:ring-[#D71920]/20'
                      }`}
                    />
                    {errors.phoneNumber && (
                      <p className="text-xs text-red-600 mt-1 font-medium">{errors.phoneNumber}</p>
                    )}
                  </div>

                  {/* Email Address */}
                  <div>
                    <label
                      htmlFor="emailAddress"
                      className="block text-sm font-semibold text-[#111827] mb-1.5 font-sans"
                    >
                      Email Address <span className="text-[#D71920]">*</span>
                    </label>
                    <input
                      type="email"
                      id="emailAddress"
                      name="emailAddress"
                      value={formData.emailAddress}
                      onChange={handleChange}
                      placeholder="name@company.com"
                      className={`w-full px-4 py-3 rounded-xl border bg-white text-[#111827] text-sm focus:outline-none focus:ring-2 transition-all font-sans ${
                        errors.emailAddress
                          ? 'border-red-400 focus:ring-red-200'
                          : 'border-gray-300 focus:border-[#D71920] focus:ring-[#D71920]/20'
                      }`}
                    />
                    {errors.emailAddress && (
                      <p className="text-xs text-red-600 mt-1 font-medium">{errors.emailAddress}</p>
                    )}
                  </div>
                </div>

                {/* Service Required Dropdown */}
                <div>
                  <label
                    htmlFor="serviceRequired"
                    className="block text-sm font-semibold text-[#111827] mb-1.5 font-sans"
                  >
                    Service Required <span className="text-[#D71920]">*</span>
                  </label>
                  <select
                    id="serviceRequired"
                    name="serviceRequired"
                    value={formData.serviceRequired}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border bg-white text-[#111827] text-sm focus:outline-none focus:ring-2 transition-all font-sans ${
                      errors.serviceRequired
                        ? 'border-red-400 focus:ring-red-200'
                        : 'border-gray-300 focus:border-[#D71920] focus:ring-[#D71920]/20'
                    }`}
                  >
                    <option value="">Select a service category</option>
                    {SERVICE_OPTIONS.map((opt, idx) => (
                      <option key={idx} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  {errors.serviceRequired && (
                    <p className="text-xs text-red-600 mt-1 font-medium">{errors.serviceRequired}</p>
                  )}
                </div>

                {/* Message Textarea */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-semibold text-[#111827] mb-1.5 font-sans"
                  >
                    Message <span className="text-[#D71920]">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Describe your cooling requirements, property type, or specific equipment service needed..."
                    className={`w-full px-4 py-3 rounded-xl border bg-white text-[#111827] text-sm focus:outline-none focus:ring-2 transition-all font-sans resize-y ${
                      errors.message
                        ? 'border-red-400 focus:ring-red-200'
                        : 'border-gray-300 focus:border-[#D71920] focus:ring-[#D71920]/20'
                    }`}
                  />
                  {errors.message && (
                    <p className="text-xs text-red-600 mt-1 font-medium">{errors.message}</p>
                  )}
                </div>

                {/* Prominent Red Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#D71920] hover:bg-[#B8141A] active:scale-[0.99] text-white font-bold text-base tracking-wide transition-all duration-200 shadow-md hover:shadow-lg disabled:opacity-70 disabled:pointer-events-none cursor-pointer"
                >
                  {isSubmitting ? (
                    <span>Processing Enquiry...</span>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* RIGHT SIDE: Contact Information Panel */}
          <div className="lg:col-span-5 bg-[#111827] text-white rounded-2xl p-6 sm:p-8 md:p-10 flex flex-col justify-between text-left shadow-xl border border-gray-800">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#D71920] mb-2 block font-sans">
                DIRECT CHANNELS
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-sans">
                Get in Touch
              </h2>
              <p className="text-gray-300 text-sm sm:text-base mt-2 mb-8 leading-relaxed font-sans">
                We're here to help with your air conditioning requirements.
              </p>

              {/* Four Information Blocks */}
              <div className="space-y-6">
                {/* 1. Phone */}
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[#D71920]/15 border border-[#D71920]/30 text-[#D71920] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 stroke-[2.2]" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-0.5">
                      Phone Number
                    </h3>
                    <a
                      href={`tel:${cleanPhone}`}
                      className="text-base sm:text-lg font-bold text-white hover:text-[#D71920] transition-colors block font-sans"
                    >
                      {siteConfig.contact.phone}
                    </a>
                    {cleanEmergencyPhone !== cleanPhone && (
                      <a
                        href={`tel:${cleanEmergencyPhone}`}
                        className="text-xs text-gray-400 hover:text-white transition-colors block mt-0.5"
                      >
                        Emergency 24/7: {siteConfig.contact.emergencyPhone}
                      </a>
                    )}
                  </div>
                </div>

                {/* 2. Email */}
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[#D71920]/15 border border-[#D71920]/30 text-[#D71920] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 stroke-[2.2]" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-0.5">
                      Email Address
                    </h3>
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="text-base sm:text-lg font-bold text-white hover:text-[#D71920] transition-colors block font-sans break-all"
                    >
                      {siteConfig.contact.email}
                    </a>
                    <a
                      href={`mailto:${siteConfig.contact.supportEmail}`}
                      className="text-xs text-gray-400 hover:text-white transition-colors block mt-0.5 break-all"
                    >
                      Support: {siteConfig.contact.supportEmail}
                    </a>
                  </div>
                </div>

                {/* 3. Location */}
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[#D71920]/15 border border-[#D71920]/30 text-[#D71920] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 stroke-[2.2]" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-0.5">
                      Office & Workshop
                    </h3>
                    <p className="text-sm sm:text-[15px] font-medium text-gray-200 leading-relaxed font-sans">
                      {siteConfig.contact.address}
                    </p>
                  </div>
                </div>

                {/* 4. Business Hours */}
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[#D71920]/15 border border-[#D71920]/30 text-[#D71920] flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 stroke-[2.2]" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-0.5">
                      Business Hours
                    </h3>
                    <p className="text-sm sm:text-[15px] font-medium text-gray-200 font-sans">
                      {siteConfig.contact.workingHours}
                    </p>
                    <span className="text-xs text-emerald-400 block mt-0.5 font-medium">
                      Emergency Support: 24/7 Dispatch
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Dealership Assurance Badge */}
            <div className="mt-8 pt-6 border-t border-gray-800 flex items-center gap-3">
              <ShieldCheck className="w-6 h-6 text-[#D71920] shrink-0" />
              <p className="text-xs text-gray-400 leading-tight">
                Authorized Mitsubishi Electric Sales & Service Specialist in Coimbatore.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
