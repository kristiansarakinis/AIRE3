'use client';
import { useState } from 'react';

export default function ContactApple() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSuccess(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSuccess(false);
      setFormData({ name: '', email: '', phone: '', company: '', message: '' });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section id="contact" className="bg-white py-20 px-6">
      <div className="max-w-[600px] mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-h1 font-semibold text-aires-black mb-4">
            Get started today.
          </h2>
          <p className="text-body-large text-aires-text-secondary">
            Fill out the form below and we'll get back to you within 24 hours.
          </p>
        </div>

        {/* Form */}
        {isSuccess ? (
          <div className="bg-aires-light-gray rounded-2xl p-12 text-center">
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-h3 font-semibold text-aires-black mb-2">Thank you!</h3>
            <p className="text-body text-aires-text-secondary">
              We've received your message and will be in touch soon.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name */}
            <div>
              <label htmlFor="name" className="block text-body-small font-normal text-aires-text mb-2">
                Full Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-aires-light-gray border border-aires-border rounded-xl text-body text-aires-text focus:outline-none focus:ring-2 focus:ring-aires-blue focus:border-transparent transition-all"
                placeholder="John Smith"
              />
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-body-small font-normal text-aires-text mb-2">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-aires-light-gray border border-aires-border rounded-xl text-body text-aires-text focus:outline-none focus:ring-2 focus:ring-aires-blue focus:border-transparent transition-all"
                placeholder="john@example.com"
              />
            </div>

            {/* Phone */}
            <div>
              <label htmlFor="phone" className="block text-body-small font-normal text-aires-text mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-aires-light-gray border border-aires-border rounded-xl text-body text-aires-text focus:outline-none focus:ring-2 focus:ring-aires-blue focus:border-transparent transition-all"
                placeholder="(555) 123-4567"
              />
            </div>

            {/* Company */}
            <div>
              <label htmlFor="company" className="block text-body-small font-normal text-aires-text mb-2">
                Company / Brokerage
              </label>
              <input
                type="text"
                id="company"
                name="company"
                value={formData.company}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-aires-light-gray border border-aires-border rounded-xl text-body text-aires-text focus:outline-none focus:ring-2 focus:ring-aires-blue focus:border-transparent transition-all"
                placeholder="Your Brokerage"
              />
            </div>

            {/* Message */}
            <div>
              <label htmlFor="message" className="block text-body-small font-normal text-aires-text mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={4}
                className="w-full px-4 py-3 bg-aires-light-gray border border-aires-border rounded-xl text-body text-aires-text focus:outline-none focus:ring-2 focus:ring-aires-blue focus:border-transparent transition-all resize-none"
                placeholder="Tell us about your scheduling needs..."
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full px-8 py-4 text-body-large font-normal bg-aires-blue text-white rounded-full hover:bg-aires-dark-blue transition-all duration-200 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </button>

            {/* Privacy Notice */}
            <p className="text-caption text-aires-text-secondary text-center">
              By submitting this form, you agree to our{' '}
              <a href="#privacy" className="text-aires-blue hover:underline">
                Privacy Policy
              </a>
              .
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
