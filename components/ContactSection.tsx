"use client";

import { useState, useEffect } from "react";

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  teamSize: string;
  currentChallenge: string;
  hearAboutUs: string;
  message: string;
}

interface FormErrors {
  [key: string]: string;
}

const ContactSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    teamSize: "",
    currentChallenge: "",
    hearAboutUs: "",
    message: ""
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById('contact-section');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = "First name is required";
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = "Last name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^[\+]?[1-9][\d]{0,15}$/.test(formData.phone.replace(/[\s\-\(\)]/g, ''))) {
      newErrors.phone = "Please enter a valid phone number";
    }

    if (!formData.currentChallenge) {
      newErrors.currentChallenge = "Please select your biggest challenge";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call - replace with actual submission logic
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      console.log("Form submitted:", formData);
      setIsSubmitted(true);
      
      // Reset form
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        company: "",
        teamSize: "",
        currentChallenge: "",
        hearAboutUs: "",
        message: ""
      });
    } catch (error) {
      console.error("Submission error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <section id="contact-section" className="bg-warm-cream section-padding">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto text-center">
            <div className="bg-white rounded-2xl p-12 shadow-lg animate-fade-in">
              <div className="w-20 h-20 bg-success-forest rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              
              <h2 className="text-h2 font-bold text-warm-charcoal mb-4">
                Thank You for Your Interest!
              </h2>
              
              <p className="text-body-large text-text-secondary mb-8">
                We've received your information and will be in touch within 24 hours to schedule your personalized demo.
              </p>
              
              <div className="space-y-4 text-body text-warm-charcoal">
                <div className="flex items-center justify-center space-x-2">
                  <svg className="w-5 h-5 text-success-forest" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span>Check your email for next steps</span>
                </div>
                <div className="flex items-center justify-center space-x-2">
                  <svg className="w-5 h-5 text-success-forest" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span>We'll prepare a custom demo for your needs</span>
                </div>
              </div>
              
              <button 
                onClick={() => setIsSubmitted(false)}
                className="btn-secondary-custom mt-8"
              >
                Submit Another Request
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="contact-section" className="bg-warm-cream section-padding">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left Column - Information */}
          <div className={`space-y-8 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
            <div>
              <h2 className="text-h2 font-bold text-warm-charcoal mb-6">
                Ready to Transform Your{" "}
                <span className="text-gradient">Real Estate Business?</span>
              </h2>
              <p className="text-body-large text-text-secondary leading-relaxed">
                Get a personalized demo tailored to your specific needs and see exactly 
                how our AI booking system can save you 10+ hours weekly and increase your appointments by 40%.
              </p>
            </div>

            {/* Benefits List */}
            <div className="space-y-4">
              <h3 className="text-h3 font-semibold text-warm-charcoal">
                What You'll Get:
              </h3>
              <div className="space-y-3">
                {[
                  "Personalized 15-minute demo of the platform",
                  "Custom setup recommendations for your business",
                  "Free trial with no credit card required",
                  "Dedicated onboarding support",
                  "30-day money-back guarantee"
                ].map((benefit, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-5 h-5 bg-success-forest rounded-full flex items-center justify-center mt-0.5 flex-shrink-0">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="text-body text-warm-charcoal">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Info */}
            <div className="bg-white rounded-xl p-6 border border-sage-blue/20">
              <h4 className="text-body-large font-semibold text-warm-charcoal mb-4">
                Prefer to Talk Directly?
              </h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-sage-blue/10 rounded-lg flex items-center justify-center">
                    <svg className="w-4 h-4 text-sage-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-body font-medium text-warm-charcoal">Call us directly</div>
                    <div className="text-body-small text-sage-blue">(555) 123-4567</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-sage-blue/10 rounded-lg flex items-center justify-center">
                    <svg className="w-4 h-4 text-sage-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-body font-medium text-warm-charcoal">Email us</div>
                    <div className="text-body-small text-sage-blue">hello@aibookingsystem.com</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Form */}
          <div className={`${isVisible ? 'animate-slide-up' : 'opacity-0'}`}>
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-sage-blue/20">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name Fields */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="firstName" className="block text-body font-medium text-warm-charcoal mb-2">
                      First Name *
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-sage-blue focus:border-sage-blue transition-colors duration-200 ${
                        errors.firstName ? 'border-alert-coral' : 'border-gray-300'
                      }`}
                      placeholder="Sarah"
                    />
                    {errors.firstName && (
                      <p className="text-body-small text-alert-coral mt-1">{errors.firstName}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-body font-medium text-warm-charcoal mb-2">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-sage-blue focus:border-sage-blue transition-colors duration-200 ${
                        errors.lastName ? 'border-alert-coral' : 'border-gray-300'
                      }`}
                      placeholder="Jenkins"
                    />
                    {errors.lastName && (
                      <p className="text-body-small text-alert-coral mt-1">{errors.lastName}</p>
                    )}
                  </div>
                </div>

                {/* Contact Fields */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="email" className="block text-body font-medium text-warm-charcoal mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-sage-blue focus:border-sage-blue transition-colors duration-200 ${
                        errors.email ? 'border-alert-coral' : 'border-gray-300'
                      }`}
                      placeholder="sarah@example.com"
                    />
                    {errors.email && (
                      <p className="text-body-small text-alert-coral mt-1">{errors.email}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-body font-medium text-warm-charcoal mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-sage-blue focus:border-sage-blue transition-colors duration-200 ${
                        errors.phone ? 'border-alert-coral' : 'border-gray-300'
                      }`}
                      placeholder="(555) 123-4567"
                    />
                    {errors.phone && (
                      <p className="text-body-small text-alert-coral mt-1">{errors.phone}</p>
                    )}
                  </div>
                </div>

                {/* Business Fields */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="company" className="block text-body font-medium text-warm-charcoal mb-2">
                      Company/Brokerage
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sage-blue focus:border-sage-blue transition-colors duration-200"
                      placeholder="Premier Properties"
                    />
                  </div>
                  <div>
                    <label htmlFor="teamSize" className="block text-body font-medium text-warm-charcoal mb-2">
                      Team Size
                    </label>
                    <select
                      id="teamSize"
                      name="teamSize"
                      value={formData.teamSize}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sage-blue focus:border-sage-blue transition-colors duration-200"
                    >
                      <option value="">Select team size</option>
                      <option value="solo">Solo Agent</option>
                      <option value="2-5">2-5 Agents</option>
                      <option value="6-15">6-15 Agents</option>
                      <option value="16+">16+ Agents</option>
                    </select>
                  </div>
                </div>

                {/* Challenge Selection */}
                <div>
                  <label htmlFor="currentChallenge" className="block text-body font-medium text-warm-charcoal mb-2">
                    What's Your Biggest Scheduling Challenge? *
                  </label>
                  <select
                    id="currentChallenge"
                    name="currentChallenge"
                    value={formData.currentChallenge}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-sage-blue focus:border-sage-blue transition-colors duration-200 ${
                      errors.currentChallenge ? 'border-alert-coral' : 'border-gray-300'
                    }`}
                  >
                    <option value="">Select your biggest challenge</option>
                    <option value="double-bookings">Double bookings and conflicts</option>
                    <option value="phone-tag">Endless phone tag with clients</option>
                    <option value="manual-tracking">Manual calendar management</option>
                    <option value="no-shows">Client no-shows and cancellations</option>
                    <option value="team-coordination">Team scheduling coordination</option>
                    <option value="other">Other</option>
                  </select>
                  {errors.currentChallenge && (
                    <p className="text-body-small text-alert-coral mt-1">{errors.currentChallenge}</p>
                  )}
                </div>

                {/* How did you hear about us */}
                <div>
                  <label htmlFor="hearAboutUs" className="block text-body font-medium text-warm-charcoal mb-2">
                    How did you hear about us?
                  </label>
                  <select
                    id="hearAboutUs"
                    name="hearAboutUs"
                    value={formData.hearAboutUs}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sage-blue focus:border-sage-blue transition-colors duration-200"
                  >
                    <option value="">Select source</option>
                    <option value="google">Google Search</option>
                    <option value="referral">Referral from colleague</option>
                    <option value="social-media">Social Media</option>
                    <option value="industry-publication">Industry Publication</option>
                    <option value="conference">Conference/Event</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-body font-medium text-warm-charcoal mb-2">
                    Additional Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sage-blue focus:border-sage-blue transition-colors duration-200 resize-vertical"
                    placeholder="Tell us more about your specific needs or questions..."
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full py-4 px-6 rounded-lg font-semibold text-lg transition-all duration-300 ${
                    isSubmitting
                      ? 'bg-sage-blue/50 text-white cursor-not-allowed'
                      : 'bg-sage-blue text-white hover:bg-sage-blue/90 hover:shadow-lg hover:scale-[1.02]'
                  }`}
                >
                  {isSubmitting ? (
                    <div className="flex items-center justify-center space-x-2">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Submitting...</span>
                    </div>
                  ) : (
                    'Get My Personalized Demo'
                  )}
                </button>

                {/* Privacy Notice */}
                <p className="text-body-small text-text-secondary text-center">
                  By submitting this form, you agree to our{" "}
                  <a href="/privacy" className="text-sage-blue hover:underline">Privacy Policy</a>.
                  We'll never share your information with third parties.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
