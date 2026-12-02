import { useState } from 'react';
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaLinkedin, FaGithub, FaPaperPlane, FaCheckCircle, FaExclamationCircle } from 'react-icons/fa';
import { profile, socialLinks } from '../data/portfolio';
import { submitContactForm, isContactIntegrationEnabled } from '../services/contactService';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import FormField from './FormField';
import { validateContactForm as validate } from '../utils/validation';
import './Contact.css';

const initialValues = { fullName: '', email: '', phone: '', message: '', website: '' };

export default function Contact() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState({ state: 'idle', message: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    const next = { ...values, [name]: value };
    setValues(next);
    if (touched[name]) setErrors(validate(next));
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((t) => ({ ...t, [name]: true }));
    setErrors(validate(values));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    setTouched({ fullName: true, email: true, phone: true, message: true });

    if (Object.keys(validationErrors).length > 0) {
      setStatus({ state: 'error', message: 'Please fix the highlighted fields and try again.' });
      return;
    }

    // Honeypot: bots tend to fill hidden fields.
    if (values.website) {
      setValues(initialValues);
      return;
    }

    setStatus({ state: 'loading', message: '' });
    try {
      const result = await submitContactForm({
        fullName: values.fullName.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        message: values.message.trim(),
      });
      setValues(initialValues);
      setTouched({});
      setErrors({});
      setStatus({
        state: 'success',
        message: result.demo
          ? 'Thank you! Your message has been validated successfully. (Demo mode – form submission will be enabled soon.)'
          : 'Thank you for reaching out! I will get back to you shortly.',
      });
    } catch {
      setStatus({ state: 'error', message: 'Something went wrong. Please try again or email me directly.' });
    }
  };

  const fieldError = (name) => (touched[name] ? errors[name] : undefined);

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's Work Together"
          subtitle="Have an opportunity or a question? Send me a message and I'll get back to you."
        />

        <div className="contact__grid">
          <Reveal className="contact__info">
            <h3>Contact Information</h3>
            <p>
              I&apos;m open to QA Automation, SDET and test engineering opportunities. Feel free to reach out through the form or
              any of the channels below.
            </p>
            <ul className="contact__channels">
              <li>
                <a href={`mailto:${socialLinks.email}`} className="contact__channel">
                  <span className="icon-badge"><FaEnvelope /></span>
                  <span>
                    <small>Email</small>
                    {socialLinks.email}
                  </span>
                </a>
              </li>
              <li>
                <a href={`tel:${socialLinks.phone.replace(/[^+\d]/g, '')}`} className="contact__channel">
                  <span className="icon-badge"><FaPhoneAlt /></span>
                  <span>
                    <small>Phone</small>
                    {socialLinks.phone}
                  </span>
                </a>
              </li>
              <li>
                <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="contact__channel">
                  <span className="icon-badge"><FaLinkedin /></span>
                  <span>
                    <small>LinkedIn</small>
                    Connect with me
                  </span>
                </a>
              </li>
              <li>
                <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" className="contact__channel">
                  <span className="icon-badge"><FaGithub /></span>
                  <span>
                    <small>GitHub</small>
                    View my repositories
                  </span>
                </a>
              </li>
              <li>
                <div className="contact__channel contact__channel--static">
                  <span className="icon-badge"><FaMapMarkerAlt /></span>
                  <span>
                    <small>Location</small>
                    {profile.location}
                  </span>
                </div>
              </li>
            </ul>
          </Reveal>

          <Reveal className="card contact__form-card" delay={120}>
            <form className="contact__form" onSubmit={handleSubmit} noValidate>
              <div className="contact__row">
                <FormField
                  id="fullName"
                  label="Full Name"
                  value={values.fullName}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={fieldError('fullName')}
                  placeholder="John Doe"
                  autoComplete="name"
                />
                <FormField
                  id="email"
                  label="Email Address"
                  type="email"
                  value={values.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={fieldError('email')}
                  placeholder="john@company.com"
                  autoComplete="email"
                />
              </div>
              <FormField
                id="phone"
                label="Phone Number"
                type="tel"
                value={values.phone}
                onChange={handleChange}
                onBlur={handleBlur}
                error={fieldError('phone')}
                placeholder="+91 98765 43210"
                autoComplete="tel"
              />
              <FormField
                id="message"
                label="Message"
                as="textarea"
                rows={5}
                value={values.message}
                onChange={handleChange}
                onBlur={handleBlur}
                error={fieldError('message')}
                placeholder="Tell me about the role or project..."
                maxLength={1000}
              />

              <div className="contact__honeypot" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" value={values.website} onChange={handleChange} />
              </div>

              <button type="submit" className="btn btn--primary contact__submit" disabled={status.state === 'loading'}>
                {status.state === 'loading' ? (
                  <>
                    <span className="spinner" aria-hidden="true" /> Sending...
                  </>
                ) : (
                  <>
                    <FaPaperPlane /> Send Message
                  </>
                )}
              </button>

              {(status.state === 'success' || status.state === 'error') && (
                <p className={`contact__status contact__status--${status.state}`} role={status.state === 'error' ? 'alert' : 'status'}>
                  {status.state === 'success' ? <FaCheckCircle /> : <FaExclamationCircle />}
                  {status.message}
                </p>
              )}

              {!isContactIntegrationEnabled && (
                <p className="contact__note">Your information is only used to respond to your enquiry.</p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
