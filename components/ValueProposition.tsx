"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const ValueProposition = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredBenefit, setHoveredBenefit] = useState<number | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById('value-proposition-section');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const benefits = [
    {
      icon: "⏰",
      title: "Reclaim Your Time",
      description: "Get back 10+ hours per week by eliminating scheduling back-and-forth",
      metric: "10+ hrs/week",
      color: "sage-blue",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1000&auto=format&fit=crop"
    },
    {
      icon: "💼",
      title: "Close More Deals",
      description: "Never miss opportunities due to scheduling conflicts or delayed responses",
      metric: "40% more meetings",
      color: "success-forest",
      image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?q=80&w=1000&auto=format&fit=crop"
    },
    {
      icon: "😌",
      title: "Reduce Stress",
      description: "Sleep better knowing your calendar is organized and conflict-free",
      metric: "95% fewer conflicts",
      color: "dusty-rose",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1000&auto=format&fit=crop"
    },
    {
      icon: "🎯",
      title: "Professional Image",
      description: "Impress clients with instant responses and seamless booking experiences",
      metric: "98% client satisfaction",
      color: "warning-amber",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop"
    }
  ];

  return (
    <section id="value-proposition-section" className="bg-white section-padding">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <div className={`space-y-6 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
            <h2 className="text-h2 font-bold text-warm-charcoal">
              Why Real Estate Agents Choose Our{" "}
              <span className="text-gradient">AI Booking System</span>
            </h2>
            <p className="text-body-large text-text-secondary max-w-3xl mx-auto leading-relaxed">
              Join hundreds of successful agents who've transformed their scheduling chaos 
              into a competitive advantage that drives more business and better work-life balance.
            </p>
          </div>
        </div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br from-white to-${benefit.color}/5 border border-${benefit.color}/20 shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer ${
                isVisible ? 'animate-slide-up' : 'opacity-0'
              }`}
              style={{ animationDelay: `${index * 150}ms` }}
              onMouseEnter={() => setHoveredBenefit(index)}
              onMouseLeave={() => setHoveredBenefit(null)}
            >
              {/* Background Image */}
              <div className="absolute inset-0 opacity-5 group-hover:opacity-10 transition-opacity duration-500">
                <Image
                  src={benefit.image}
                  alt={benefit.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Content */}
              <div className="relative p-8 h-full flex flex-col">
                {/* Icon and Metric */}
                <div className="flex items-start justify-between mb-6">
                  <div className={`text-4xl p-4 rounded-xl bg-${benefit.color}/10 group-hover:scale-110 transition-transform duration-300`}>
                    {benefit.icon}
                  </div>
                  <div className={`text-right bg-${benefit.color}/10 px-4 py-2 rounded-lg`}>
                    <div className={`text-body-large font-bold text-${benefit.color}`}>
                      {benefit.metric}
                    </div>
                    <div className="text-body-small text-text-secondary">
                      Average result
                    </div>
                  </div>
                </div>

                {/* Title and Description */}
                <div className="flex-1">
                  <h3 className="text-h3 font-semibold text-warm-charcoal mb-4 group-hover:text-sage-blue transition-colors duration-300">
                    {benefit.title}
                  </h3>
                  <p className="text-body text-text-secondary leading-relaxed">
                    {benefit.description}
                  </p>
                </div>

                {/* Hover Effect Arrow */}
                <div className={`mt-6 flex items-center text-${benefit.color} font-medium transition-all duration-300 ${
                  hoveredBenefit === index ? 'translate-x-2 opacity-100' : 'opacity-0'
                }`}>
                  <span className="text-body">Learn more</span>
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>

              {/* Decorative Elements */}
              <div className={`absolute top-4 right-4 w-20 h-20 bg-${benefit.color}/5 rounded-full -z-10 group-hover:scale-150 transition-transform duration-500`}></div>
              <div className={`absolute bottom-4 left-4 w-12 h-12 bg-${benefit.color}/10 rounded-full -z-10 group-hover:scale-125 transition-transform duration-500`}></div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Section */}
        <div className={`text-center bg-sage-blue/5 rounded-2xl p-12 border border-sage-blue/20 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
          <div className="max-w-2xl mx-auto space-y-6">
            <h3 className="text-h3 font-semibold text-warm-charcoal">
              Ready to Transform Your Real Estate Business?
            </h3>
            <p className="text-body-large text-text-secondary">
              Join the growing community of successful agents who've made the switch to intelligent scheduling.
            </p>
            
            {/* Dual CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button className="btn-primary-custom text-lg px-8 py-4 animate-pulse-gentle">
                Start Free Trial
              </button>
              <button className="btn-secondary-custom text-lg px-8 py-4">
                Watch Demo Video
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center justify-center space-x-8 pt-8 text-body-small text-text-secondary">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-success-forest rounded-full"></div>
                <span>No setup fees</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-success-forest rounded-full"></div>
                <span>Cancel anytime</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-success-forest rounded-full"></div>
                <span>24/7 support</span>
              </div>
            </div>
          </div>
        </div>

        {/* Social Proof Numbers */}
        <div className={`mt-16 grid md:grid-cols-4 gap-8 text-center ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
          <div className="space-y-2">
            <div className="text-h2 font-bold text-sage-blue">500+</div>
            <div className="text-body text-text-secondary">Active Agents</div>
          </div>
          <div className="space-y-2">
            <div className="text-h2 font-bold text-success-forest">50K+</div>
            <div className="text-body text-text-secondary">Appointments Scheduled</div>
          </div>
          <div className="space-y-2">
            <div className="text-h2 font-bold text-dusty-rose">98%</div>
            <div className="text-body text-text-secondary">Client Satisfaction</div>
          </div>
          <div className="space-y-2">
            <div className="text-h2 font-bold text-warning-amber">4.9/5</div>
            <div className="text-body text-text-secondary">Average Rating</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ValueProposition;
