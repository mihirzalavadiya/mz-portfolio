'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SITE_CONFIG } from '@/content/site';

const inputBase =
  'w-full bg-[#0d0d11] border px-4 py-3.5 text-white font-mono text-[13px] outline-none transition-colors placeholder:text-white/40 focus:border-[#c6ff00]';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({
    name: false,
    email: false,
    subject: false,
    message: false,
  });
  const [status, setStatus] = useState<
    'idle' | 'submitting' | 'success' | 'error'
  >('idle');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name as keyof typeof errors]) {
      setErrors({ ...errors, [name]: false });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors = {
      name: !formData.name.trim(),
      email: !formData.email.trim(),
      subject: !formData.subject.trim(),
      message: !formData.message.trim(),
    };
    if (Object.values(newErrors).some(Boolean)) {
      setErrors(newErrors);
      return;
    }

    setStatus('submitting');
    const endpoint = SITE_CONFIG.contactFormEndpoint;

    if (!endpoint) {
      const subjectEncoded = encodeURIComponent(formData.subject);
      const bodyEncoded = encodeURIComponent(
        `Hi Mihir,\n\nMy name is ${formData.name}.\nEmail: ${formData.email}\n\n${formData.message}`
      );
      window.location.href = `mailto:mihirzalavadiya1@gmail.com?subject=${subjectEncoded}&body=${bodyEncoded}`;
      setFormData({ name: '', email: '', subject: '', message: '' });
      setStatus('idle');
      return;
    }

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setFormData({ name: '', email: '', subject: '', message: '' });
        setStatus('success');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const fieldBorder = (hasError: boolean) =>
    hasError ? 'border-red-500' : 'border-white/[0.14]';

  return (
    <section id="contact" className="py-16 md:py-24">
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
        className="font-mono text-[12.5px] font-semibold text-[#c6ff00] tracking-[0.14em] uppercase mb-5"
      >
        04 &mdash; LET&apos;S BUILD
      </motion.p>

      <div className="grid md:grid-cols-[0.95fr_1.05fr] gap-12 md:gap-16 items-start">
        {/* Left: Giant brutalist headline + links */}
        <div>
          <h2 className="font-poster uppercase text-[clamp(48px,7.5vw,92px)] leading-[0.92] tracking-[0.01em] mb-7">
            <span className="block text-white">LET&apos;S WORK</span>
            <span className="block text-[#c6ff00]">TOGETHER</span>
          </h2>

          <div className="space-y-1.5 font-mono text-[13.5px] text-white/75 mb-7">
            <a
              href="mailto:mihirzalavadiya1@gmail.com"
              className="block hover:text-[#c6ff00] transition-colors break-all"
            >
              mihirzalavadiya1@gmail.com
            </a>
            <div>Bangalore, India</div>
          </div>

          <div className="flex flex-wrap gap-6 font-mono text-[13px] font-semibold uppercase tracking-[0.08em]">
            {SITE_CONFIG.socials.linkedin && (
              <a
                href={SITE_CONFIG.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white border-b border-white/30 pb-1 hover:text-[#c6ff00] hover:border-[#c6ff00] transition-colors"
              >
                LinkedIn &#8599;
              </a>
            )}
            {SITE_CONFIG.socials.github && (
              <a
                href={SITE_CONFIG.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white border-b border-white/30 pb-1 hover:text-[#c6ff00] hover:border-[#c6ff00] transition-colors"
              >
                GitHub &#8599;
              </a>
            )}
          </div>
        </div>

        {/* Right: Sharp dark form */}
        <div className="w-full">
          {status === 'success' ? (
            <div className="border border-[#c6ff00]/40 bg-[#0b0b0e] p-10 text-center">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#c6ff00] text-[#070709] grid place-items-center text-2xl font-bold mb-5">
                &#10003;
              </div>
              <h3 className="font-poster uppercase text-3xl text-white mb-2">
                Message Sent
              </h3>
              <p className="text-sm text-white/70 mb-6">
                Thanks for reaching out. I&apos;ll reply soon.
              </p>
              <button
                onClick={() => setStatus('idle')}
                className="font-mono text-xs font-bold uppercase tracking-[0.1em] px-5 py-3 border border-white/25 text-white hover:border-[#c6ff00] hover:text-[#c6ff00] transition-colors"
              >
                Send Another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="NAME"
                  aria-label="Your name"
                  className={`${inputBase} ${fieldBorder(errors.name)}`}
                />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="EMAIL"
                  aria-label="Your email"
                  className={`${inputBase} ${fieldBorder(errors.email)}`}
                />
              </div>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="SUBJECT"
                aria-label="Subject"
                className={`${inputBase} ${fieldBorder(errors.subject)}`}
              />
              <textarea
                rows={4}
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="MESSAGE"
                aria-label="Message"
                className={`${inputBase} resize-y ${fieldBorder(errors.message)}`}
              />

              {status === 'error' && (
                <p className="font-mono text-xs text-red-400">
                  Something went wrong. Please try again or email directly.
                </p>
              )}

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="mt-1 w-full bg-[#c6ff00] text-[#070709] font-mono font-bold text-[13px] tracking-[0.12em] uppercase py-4 hover:bg-white transition-colors disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
              >
                {status === 'submitting' ? 'SENDING...' : 'SEND MESSAGE →'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default Contact;
