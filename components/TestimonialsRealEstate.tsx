"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const TestimonialsRealEstate = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById('testimonials-section');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const testimonials = [
    {
      name: "Sarah Mitchell",
      role: "Senior Real Estate Agent",
      company: "Premier Properties",
      location: "Austin, TX",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?q=80&w=150&auto=format&fit=crop",
      quote: "This AI booking system gave me my life back. I was drowning in scheduling chaos, missing family dinners because I was constantly on the phone trying to coordinate showings. Now I have 12+ extra hours each week to actually sell houses and be present for my kids.",
      metrics: {
        timeSaved: "12 hrs/week",
        conflictsReduced: "98%",
        satisfaction: "5/5"
      },
      beforeAfter: {
        before: "Spending 3+ hours daily on scheduling",
        after: "15 minutes of calendar review"
      }
    },
    {
      name: "Marcus Rodriguez",
      role: "Top Producer",
      company: "Citywide Realty",
      location: "Miami, FL",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150&auto=format&fit=crop",
      quote: "The double booking nightmares are over. Last month I closed 40% more deals because I could actually focus on my clients instead of playing phone tag all day. My clients love the professional booking experience - it sets the right tone from day one.",
      metrics: {
        timeSaved: "15 hrs/week",
        conflictsReduced: "100%",
        satisfaction: "5/5"
      },
      beforeAfter: {
        before: "3-4 scheduling conflicts weekly",
        after: "Zero conflicts in 6 months"
      }
    },
    {
      name: "Jennifer Chen",
      role: "Luxury Home Specialist",
      company: "Elite Estates",
      location: "San Francisco, CA",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=150&auto=format&fit=crop",
      quote: "My high-end clients expect perfection, and this system delivers. The instant confirmations and seamless scheduling make me look incredibly professional. I've referred 8 agents to this platform because it's simply the best investment I've made for my business.",
      metrics: {
        timeSaved: "10 hrs/week",
        conflictsReduced: "95%",
        satisfaction: "5/5"
      },
      beforeAfter: {
        before: "Manual calendar juggling",
        after: "Automated perfection"
      }
    },
    {
      name: "David Thompson",
      role: "Team Leader",
      company: "Horizon Real Estate Group",
      location: "Denver, CO",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop",
      quote: "Managing schedules for a 12-person team was impossible until we found this AI system. Now our entire team runs like clockwork. Client satisfaction is up 35% and our agents are actually happy to come to work. It's transformed our entire operation.",
      metrics: {
        timeSaved: "25 hrs/week",
        conflictsReduced: "99%",
        satisfaction: "5/5"
      },
      beforeAfter: {
        before: "Team scheduling chaos",
        after: "Smooth team coordination"
      }
    }
  ];

  const handleTestimonialChange = (index: number) => {
    setCurrentTestimonial(index);
  };

  return (
    <section id="testimonials-section" className="bg-white section-padding">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <div className={`space-y-6 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
            <h2 className="text-h2 font-bold text-warm-charcoal">
              Real Estate Agents Are{" "}
              <span className="text-gradient">Loving Their New Freedom</span>
            </h2>
            <p className="text-body-large text-text-secondary max-w-3xl mx-auto leading-relaxed">
              Join hundreds of successful agents who've transformed their scheduling chaos 
              into a competitive advantage that drives more business and better work-life balance.
            </p>
          </div>
        </div>

        {/* Main Testimonial Display */}
        <div className={`mb-16 ${isVisible ? 'animate-slide-up' : 'opacity-0'}`}>
          <div className="bg-sage-blue/5 rounded-3xl p-12 border border-sage-blue/20 relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-dusty-rose/5 rounded-full -translate-y-32 translate-x-32"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-sage-blue/5 rounded-full translate-y-24 -translate-x-24"></div>
            
            <div className="relative z-10">
              <div className="grid lg:grid-cols-3 gap-12 items-center">
                {/* Left - Agent Photo & Info */}
                <div className="text-center lg:text-left">
                  <div className="relative inline-block mb-6">
                    <Image
                      src={testimonials[currentTestimonial].image}
                      alt={testimonials[currentTestimonial].name}
                      width={120}
                      height={120}
                      className="rounded-full mx-auto lg:mx-0 shadow-lg"
                    />
                    <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-success-forest rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                  
                  <h3 className="text-h3 font-semibold text-warm-charcoal mb-2">
                    {testimonials[currentTestimonial].name}
                  </h3>
                  <p className="text-body text-sage-blue font-medium mb-1">
                    {testimonials[currentTestimonial].role}
                  </p>
                  <p className="text-body-small text-text-secondary mb-1">
                    {testimonials[currentTestimonial].company}
                  </p>
                  <p className="text-body-small text-text-secondary">
                    📍 {testimonials[currentTestimonial].location}
                  </p>
                </div>

                {/* Center - Quote */}
                <div className="lg:col-span-2">
                  <div className="mb-8">
                    <svg className="w-12 h-12 text-sage-blue/30 mb-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z"/>
                    </svg>
                    <blockquote className="text-body-large text-warm-charcoal leading-relaxed italic">
                      "{testimonials[currentTestimonial].quote}"
                    </blockquote>
                  </div>

                  {/* Before/After */}
                  <div className="grid md:grid-cols-2 gap-6 mb-8">
                    <div className="bg-alert-coral/10 rounded-lg p-4 border border-alert-coral/20">
                      <h4 className="text-body font-semibold text-alert-coral mb-2">Before</h4>
                      <p className="text-body-small text-warm-charcoal">
                        {testimonials[currentTestimonial].beforeAfter.before}
                      </p>
                    </div>
                    <div className="bg-success-forest/10 rounded-lg p-4 border border-success-forest/20">
                      <h4 className="text-body font-semibold text-success-forest mb-2">After</h4>
                      <p className="text-body-small text-warm-charcoal">
                        {testimonials[currentTestimonial].beforeAfter.after}
                      </p>
                    </div>
                  </div>

                  {/* Metrics */}
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center bg-white rounded-lg p-4 shadow-sm">
                      <div className="text-h3 font-bold text-sage-blue">
                        {testimonials[currentTestimonial].metrics.timeSaved}
                      </div>
                      <div className="text-body-small text-text-secondary">Time Saved</div>
                    </div>
                    <div className="text-center bg-white rounded-lg p-4 shadow-sm">
                      <div className="text-h3 font-bold text-success-forest">
                        {testimonials[currentTestimonial].metrics.conflictsReduced}
                      </div>
                      <div className="text-body-small text-text-secondary">Fewer Conflicts</div>
                    </div>
                    <div className="text-center bg-white rounded-lg p-4 shadow-sm">
                      <div className="text-h3 font-bold text-dusty-rose">
                        {testimonials[currentTestimonial].metrics.satisfaction}
                      </div>
                      <div className="text-body-small text-text-secondary">Satisfaction</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonial Navigation */}
        <div className={`grid md:grid-cols-4 gap-4 mb-16 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
          {testimonials.map((testimonial, index) => (
            <button
              key={index}
              className={`p-4 rounded-xl text-left transition-all duration-300 ${
                currentTestimonial === index
                  ? 'bg-sage-blue/10 border-2 border-sage-blue/30 shadow-lg'
                  : 'bg-white border border-sage-blue/10 hover:shadow-md hover:bg-sage-blue/5'
              }`}
              onClick={() => handleTestimonialChange(index)}
            >
              <div className="flex items-center space-x-3 mb-3">
                <Image
                  src={testimonial.image}
                  alt={testimonial.name}
                  width={40}
                  height={40}
                  className="rounded-full"
                />
                <div>
                  <div className="text-body-small font-semibold text-warm-charcoal">
                    {testimonial.name}
                  </div>
                  <div className="text-caption text-text-secondary">
                    {testimonial.location}
                  </div>
                </div>
              </div>
              <div className="text-caption text-text-secondary line-clamp-2">
                "{testimonial.quote.substring(0, 80)}..."
              </div>
            </button>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className={`text-center bg-warm-cream rounded-2xl p-12 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
          <h3 className="text-h3 font-semibold text-warm-charcoal mb-4">
            Ready to Join These Successful Agents?
          </h3>
          <p className="text-body-large text-text-secondary mb-8 max-w-2xl mx-auto">
            Start your free trial today and experience the same transformation that's 
            helped hundreds of agents reclaim their time and grow their business.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="btn-primary-custom text-lg px-8 py-4 animate-pulse-gentle">
              Start Your Free Trial
            </button>
            <button className="btn-secondary-custom text-lg px-8 py-4">
              Read More Success Stories
            </button>
          </div>

          <p className="text-body-small text-text-secondary mt-6">
            ✓ No credit card required  ✓ Setup in under 2 minutes  ✓ Cancel anytime
          </p>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsRealEstate;
