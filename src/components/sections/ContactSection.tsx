import { Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react';
import clsx from 'clsx';
import { useContactForm } from '@/hooks/useContactForm';
import styles from '@/components/sections/ContactSection.module.css';

export default function ContactSection() {
  const { form, status, handleChange, handleSubmit } = useContactForm();

  return (
    <section id="contact" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.sectionTag}>Contact</span>
          <h2 className={styles.title}>Let's <span className={styles.gradient}>Work Together</span></h2>
          <p className={styles.subtitle}>Have a project in mind? I'd love to hear about it.</p>
        </div>

        <div className={styles.content}>
          <div className={styles.info}>
            <h3 className={styles.infoTitle}>Get in Touch</h3>
            <p className={styles.infoText}>
              I'm currently open to new opportunities. Whether you have a project, a question,
              or just want to say hello — my inbox is always open.
            </p>

            <div className={styles.contacts}>
              <div className={styles.contactItem}>
                <div className={styles.contactIcon}><Mail size={18} /></div>
                <div>
                  <div className={styles.contactLabel}>Email</div>
                  <div className={styles.contactValue}>alex@morgan.dev</div>
                </div>
              </div>
              <div className={styles.contactItem}>
                <div className={styles.contactIcon}><MapPin size={18} /></div>
                <div>
                  <div className={styles.contactLabel}>Location</div>
                  <div className={styles.contactValue}>San Francisco, CA</div>
                </div>
              </div>
              <div className={styles.contactItem}>
                <div className={styles.contactIcon}><Clock size={18} /></div>
                <div>
                  <div className={styles.contactLabel}>Availability</div>
                  <div className={styles.contactValue}>Open to opportunities</div>
                </div>
              </div>
            </div>
          </div>

          <form className={styles.form} onSubmit={handleSubmit}>
            {status === 'success' ? (
              <div className={styles.successState}>
                <CheckCircle size={48} className={styles.successIcon} />
                <h3 className={styles.successTitle}>Message Sent!</h3>
                <p className={styles.successText}>
                  Thanks for reaching out. I'll get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <>
                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label className={styles.label} htmlFor="name">Your Name</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      className={styles.input}
                      placeholder="Alex Johnson"
                      value={form.name}
                      onChange={handleChange}
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label className={styles.label} htmlFor="email">Email Address</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      className={styles.input}
                      placeholder="alex@example.com"
                      value={form.email}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label} htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    className={clsx(styles.input, styles.textarea)}
                    placeholder="Tell me about your project..."
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                  />
                </div>

                <button
                  type="submit"
                  className={styles.submitBtn}
                  disabled={status === 'submitting'}
                >
                  {status === 'submitting' ? (
                    <span className={styles.spinner} />
                  ) : (
                    <Send size={16} />
                  )}
                  {status === 'submitting' ? 'Sending...' : 'Send Message'}
                </button>
              </>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
