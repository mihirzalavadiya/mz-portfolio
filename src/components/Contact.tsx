'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SITE_CONFIG } from '@/content/site';

const inputBase =
  'bg-white/[0.03] border rounded-[11px] px-3.5 py-3 text-white text-[14.5px] outline-none transition-colors placeholder:text-white/30 focus:border-primary';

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
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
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
    hasError ? 'border-red-500' : 'border-white/[0.12]';

  return (
    <section id="contact" className="py-24 pb-15">
      <motion.p
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, ease: [0.2, 0.7, 0.2, 1] }}
        className="font-mono text-[13px] font-medium text-[#b4afff] tracking-[0.12em] mb-4"
      >
        04 &mdash; GET IN TOUCH
      </motion.p>

      <div className="grid md:grid-cols-[0.9fr_1.1fr] gap-14 items-start">
        {/* Left */}
        <div>
          <h2 className="font-display font-bold text-[clamp(32px,3.6vw,48px)] leading-[1.08] tracking-[-0.02em] mb-5.5">
            Let&apos;s build something together.
          </h2>
          <p className="text-[16.5px] leading-[1.65] text-white/75 mb-9 max-w-[400px]">
            Have a project in mind or want to talk modern web tech? Drop a
            message and I&apos;ll get back to you.
          </p>
          <div className="flex flex-col gap-4.5">
            <a
              href="mailto:mihirzalavadiya1@gmail.com"
              className="flex items-center gap-3.5 group"
            >
              <span className="w-11 h-11 rounded-xl border border-white/[0.15] grid place-items-center text-lg group-hover:border-[#9b95ff]/60 transition-colors">
                &#9993;
              </span>
              <span>
                <span className="block text-[12.5px] text-white/65">
                  Email me
                </span>
                <span className="text-[15.5px] font-semibold text-white break-all">
                  mihirzalavadiya1@gmail.com
                </span>
              </span>
            </a>
            <div className="flex items-center gap-3.5">
              <span className="w-11 h-11 rounded-xl border border-white/[0.15] grid place-items-center text-lg">
                &#9906;
              </span>
              <span>
                <span className="block text-[12.5px] text-white/65">
                  Location
                </span>
                <span className="text-[15.5px] font-semibold text-white">
                  Bangalore, India
                </span>
              </span>
            </div>
          </div>
        </div>

        {/* Right — form */}
        <div className="border border-white/[0.09] rounded-[20px] p-7 md:p-[30px] bg-white/[0.02]">
          {status === 'success' ? (
            <div className="flex flex-col items-center justify-center text-center py-14 min-h-[380px]">
              <div className="w-16 h-16 rounded-full bg-[#7cf5b0]/10 grid place-items-center mb-6 text-3xl text-[#7cf5b0]">
                &#10003;
              </div>
              <h3 className="font-display text-2xl font-bold text-white mb-2">
                Message Sent!
              </h3>
              <p className="text-white/60 max-w-sm">
                Thanks for reaching out. I&apos;ll get back to you as soon as
                possible.
              </p>
              <button
                onClick={() => setStatus('idle')}
                className="mt-8 px-6 py-3 rounded-xl border border-white/[0.15] font-semibold text-white hover:border-primary transition-colors"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <label className="text-[13px] text-white/75">Your Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Jane Doe"
                    className={`${inputBase} ${fieldBorder(errors.name)}`}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[13px] text-white/75">Your Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="jane@mail.com"
                    className={`${inputBase} ${fieldBorder(errors.email)}`}
                  />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[13px] text-white/75">Subject</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Let's collaborate"
                  className={`${inputBase} ${fieldBorder(errors.subject)}`}
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[13px] text-white/75">Message</label>
                <textarea
                  rows={4}
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project..."
                  className={`${inputBase} resize-y ${fieldBorder(
                    errors.message
                  )}`}
                />
              </div>

              {status === 'error' && (
                <p className="text-sm text-red-400 text-center">
                  Kuch gadbad ho gayi. Please try again, ya seedhe email karein.
                </p>
              )}

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="mt-1 bg-white text-[#0a0a0f] font-bold text-[15px] py-3.5 rounded-xl hover:bg-[#ded9ff] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === 'submitting' ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default Contact;
