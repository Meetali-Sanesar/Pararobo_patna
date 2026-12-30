import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Clock,
  Mail,
  Phone,
  Send,
  Sparkles,
} from 'lucide-react';
import ContactCanvas from './contactCanvas';
import MagneticButton from './magneticButton';
import {
  initialContactValues,
  validateContactField,
  validateContactForm,
} from '../utils/formValidation';
import { contactPlaceholders, serviceOptions } from '../utils/siteData';
import '../styles/contact-section.css';

export default function ContactSection() {
  const [values, setValues] = useState(initialContactValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [preparedInquiry, setPreparedInquiry] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));

    if (touched[name]) {
      const fieldError = validateContactField(name, value);
      setErrors((prev) => ({ ...prev, [name]: fieldError }));
    }
  };

  const handleBlur = (event) => {
    const { name, value } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const fieldError = validateContactField(name, value);
    setErrors((prev) => ({ ...prev, [name]: fieldError }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const { isValid, errors: nextErrors } = validateContactForm(values);

    const allTouched = Object.keys(initialContactValues).reduce((acc, key) => {
      acc[key] = true;
      return acc;
    }, {});
    setTouched(allTouched);
    setErrors(nextErrors);

    if (!isValid) return;

    const subject = encodeURIComponent(
      `Project Inquiry: ${values.service} - ${values.company}`
    );
    const summaryText = [
      `Name: ${values.fullName}`,
      `Email: ${values.email}`,
      `Phone: ${values.phone}`,
      `Company: ${values.company}`,
      `Service: ${values.service}`,
      '',
      'Project Details:',
      values.projectDetails,
    ].join('\n');

    const mailtoHref = `mailto:${contactPlaceholders.email}?subject=${subject}&body=${encodeURIComponent(summaryText)}`;
    const whatsappHref = `https://wa.me/919028603666?text=${encodeURIComponent(summaryText)}`;

    setPreparedInquiry({ mailtoHref, whatsappHref });
    window.location.href = mailtoHref;
  };

  return (
    <section
      id="contact"
      className="contact-section-surface contact-grid-overlay section-shell"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Column: Creative 3D & Depth Composition */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-ice/20 bg-ice/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-ice">
              <Sparkles className="h-3.5 w-3.5 text-warmOrange" />
              Start a Conversation
            </span>

            <h2 className="mt-5 font-heading text-3xl font-bold tracking-tight text-ivory sm:text-4xl lg:text-[2.7rem] lg:leading-[1.12]">
              Let&apos;s Build Something Great Together
            </h2>

            <p className="mt-4 text-base leading-relaxed text-ice/80">
              Share your digital, cloud, or automation goals with our team.
              Whether you are launching a new product or modernizing core
              operations, we will help you scope the right architecture.
            </p>

            <div className="contact-visual-card mt-8 p-5 sm:p-6">
              <ContactCanvas />

              <div className="mt-4 grid gap-3 border-t border-ice/15 pt-5 text-sm">
                <a
                  href={`mailto:${contactPlaceholders.email}`}
                  className="flex items-start gap-3 text-ice/90 transition-colors hover:text-warmOrange"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-warmOrange" />
                  <span>{contactPlaceholders.email}</span>
                </a>
                <a
                  href={contactPlaceholders.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-3 text-ice/90 transition-colors hover:text-warmOrange"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-warmOrange" />
                  <span>{contactPlaceholders.phone} (Call / WhatsApp)</span>
                </a>
                <div className="flex items-start gap-3 text-ice/80">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-warmOrange" />
                  <span>{contactPlaceholders.hours}</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Structured Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="contact-form-panel p-6 sm:p-9 lg:p-10">
              {preparedInquiry ? (
                <div className="py-10 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-sage text-charcoal">
                    <CheckCircle2 className="h-7 w-7 text-electric" />
                  </div>
                  <h3 className="mt-5 font-heading text-2xl font-bold text-charcoal">
                    Ready to Send Your Inquiry
                  </h3>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-charcoal/75">
                    Your details have been validated and prepared for your email
                    client. Since this is a static website without a server
                    backend, please send the prepared message via email or
                    WhatsApp below.
                  </p>
                  <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                    <MagneticButton
                      href={preparedInquiry.mailtoHref}
                      variant="primary"
                    >
                      Open Email Client
                      <Mail className="h-4 w-4" />
                    </MagneticButton>
                    <MagneticButton
                      href={preparedInquiry.whatsappHref}
                      variant="accent"
                    >
                      Send via WhatsApp
                      <Phone className="h-4 w-4" />
                    </MagneticButton>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPreparedInquiry(null)}
                    className="mt-5 text-xs font-semibold text-electric underline underline-offset-4 hover:text-charcoal"
                  >
                    Edit or start a new inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="mb-1.5 block text-xs font-bold uppercase tracking-[0.1em] text-charcoal/80"
                      >
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        value={values.fullName}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="e.g. Aarav Kumar"
                        className={`contact-input ${
                          errors.fullName ? 'contact-input-error' : ''
                        }`}
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-xs font-medium text-red-600">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="mb-1.5 block text-xs font-bold uppercase tracking-[0.1em] text-charcoal/80"
                      >
                        Email Address *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={values.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="you@company.com"
                        className={`contact-input ${
                          errors.email ? 'contact-input-error' : ''
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs font-medium text-red-600">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="phone"
                        className="mb-1.5 block text-xs font-bold uppercase tracking-[0.1em] text-charcoal/80"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={values.phone}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="+91 98765 43210"
                        className={`contact-input ${
                          errors.phone ? 'contact-input-error' : ''
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs font-medium text-red-600">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="company"
                        className="mb-1.5 block text-xs font-bold uppercase tracking-[0.1em] text-charcoal/80"
                      >
                        Company Name *
                      </label>
                      <input
                        id="company"
                        name="company"
                        type="text"
                        value={values.company}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="Your organization"
                        className={`contact-input ${
                          errors.company ? 'contact-input-error' : ''
                        }`}
                      />
                      {errors.company && (
                        <p className="mt-1.5 text-xs font-medium text-red-600">
                          {errors.company}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="service"
                      className="mb-1.5 block text-xs font-bold uppercase tracking-[0.1em] text-charcoal/80"
                    >
                      Service Required *
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={values.service}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={`contact-input ${
                        errors.service ? 'contact-input-error' : ''
                      }`}
                    >
                      <option value="">Select a service...</option>
                      {serviceOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <p className="mt-1.5 text-xs font-medium text-red-600">
                        {errors.service}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="projectDetails"
                      className="mb-1.5 block text-xs font-bold uppercase tracking-[0.1em] text-charcoal/80"
                    >
                      Project Details *
                    </label>
                    <textarea
                      id="projectDetails"
                      name="projectDetails"
                      rows={4}
                      value={values.projectDetails}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="Tell us about your timeline, goals, and key requirements..."
                      className={`contact-input resize-y ${
                        errors.projectDetails ? 'contact-input-error' : ''
                      }`}
                    />
                    {errors.projectDetails && (
                      <p className="mt-1.5 text-xs font-medium text-red-600">
                        {errors.projectDetails}
                      </p>
                    )}
                  </div>

                  <div className="pt-2">
                    <MagneticButton
                      type="submit"
                      variant="primary"
                      className="w-full py-4 text-base"
                    >
                      Send Message
                      <Send className="h-4 w-4" />
                    </MagneticButton>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
