"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const ProductShowcase = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById('product-showcase-section');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const showcaseItems = [
    {
      title: "Smart Calendar Integration",
      description: "Seamlessly connects with Google Calendar, Outlook, and Apple Calendar to prevent double bookings",
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?q=80&w=1000&auto=format&fit=crop",
      features: ["Real-time sync", "Conflict detection", "Multi-calendar support"]
    },
    {
      title: "AI-Powered Scheduling",
      description: "Intelligent algorithms learn your preferences and suggest optimal meeting times for maximum efficiency",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1000&auto=format&fit=crop",
      features: ["Smart suggestions", "Pattern learning", "Time optimization"]
    },
    {
      title: "Client Self-Booking Portal",
      description: "Professional booking page where clients can schedule appointments based on your availability",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1000&auto=format&fit=crop",
      features: ["Custom branding", "Mobile responsive", "Instant confirmations"]
    },
    {
      title: "Automated Reminders",
      description: "Reduce no-shows with smart reminder sequences via email and SMS notifications",
      image: "https://images.unsplash.com/photo-1596526131083-e8c633c948d2?q=80&w=1000&auto=format&fit=crop",
      features: ["Email & SMS", "Custom timing", "Follow-up sequences"]
    }
  ];

  useEffect(() => {
    if (!isPlaying) {
      const interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % showcaseItems.length);
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [isPlaying]);

  const handleSlideChange = (index: number) => {
    setCurrentSlide(index);
    setIsPlaying(true);
    setTimeout(() => setIsPlaying(false), 5000);
  };

  return (
    <section id="product-showcase-section" className="bg-warm-cream section-padding">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <div className={`space-y-6 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
            <h2 className="text-h2 font-bold text-warm-charcoal">
              See the{" "}
              <span className="text-gradient">AI Booking System</span>
              {" "}in Action
            </h2>
            <p className="text-body-large text-text-secondary max-w-3xl mx-auto leading-relaxed">
              Discover how our intelligent platform transforms chaotic scheduling into a smooth, 
              professional experience that impresses clients and saves you hours every week.
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Interactive Showcase */}
          <div className={`relative ${isVisible ? 'animate-slide-up' : 'opacity-0'}`}>
            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
              {/* Video/Demo Area */}
              <div className="relative aspect-video bg-gradient-to-br from-sage-blue/10 to-dusty-rose/10">
                <Image
                  src={showcaseItems[currentSlide].image}
                  alt={showcaseItems[currentSlide].title}
                  fill
                  className="object-cover transition-all duration-500"
                />
                
                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <button 
                    className="w-20 h-20 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300"
                    onClick={() => setIsPlaying(!isPlaying)}
                  >
                    {isPlaying ? (
                      <svg className="w-8 h-8 text-sage-blue" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z"/>
                      </svg>
                    ) : (
                      <svg className="w-8 h-8 text-sage-blue ml-1" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z"/>
                      </svg>
                    )}
                  </button>
                </div>

                {/* Feature Tags */}
                <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                  {showcaseItems[currentSlide].features.map((feature, index) => (
                    <span
                      key={index}
                      className="bg-white/90 backdrop-blur-sm text-warm-charcoal px-3 py-1 rounded-full text-body-small font-medium shadow-sm"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                {/* Progress Bar */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/30">
                  <div 
                    className="h-full bg-sage-blue transition-all duration-300"
                    style={{ width: `${((currentSlide + 1) / showcaseItems.length) * 100}%` }}
                  ></div>
                </div>
              </div>

              {/* Content Area */}
              <div className="p-8">
                <h3 className="text-h3 font-semibold text-warm-charcoal mb-4">
                  {showcaseItems[currentSlide].title}
                </h3>
                <p className="text-body text-text-secondary leading-relaxed mb-6">
                  {showcaseItems[currentSlide].description}
                </p>

                {/* Navigation Dots */}
                <div className="flex items-center justify-center space-x-3">
                  {showcaseItems.map((_, index) => (
                    <button
                      key={index}
                      className={`w-3 h-3 rounded-full transition-all duration-300 ${
                        currentSlide === index
                          ? 'bg-sage-blue scale-125'
                          : 'bg-sage-blue/30 hover:bg-sage-blue/50'
                      }`}
                      onClick={() => handleSlideChange(index)}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Feature List */}
          <div className={`space-y-6 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
            {showcaseItems.map((item, index) => (
              <div
                key={index}
                className={`p-6 rounded-xl cursor-pointer transition-all duration-300 ${
                  currentSlide === index
                    ? 'bg-white shadow-lg border-2 border-sage-blue/30'
                    : 'bg-white/50 hover:bg-white hover:shadow-md border border-sage-blue/10'
                }`}
                onClick={() => handleSlideChange(index)}
              >
                <div className="flex items-start space-x-4">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center text-2xl transition-all duration-300 ${
                    currentSlide === index
                      ? 'bg-sage-blue/20 scale-110'
                      : 'bg-sage-blue/10'
                  }`}>
                    {index === 0 && "🗓️"}
                    {index === 1 && "🤖"}
                    {index === 2 && "💻"}
                    {index === 3 && "📱"}
                  </div>
                  <div className="flex-1">
                    <h4 className={`text-body-large font-semibold mb-2 transition-colors duration-300 ${
                      currentSlide === index ? 'text-sage-blue' : 'text-warm-charcoal'
                    }`}>
                      {item.title}
                    </h4>
                    <p className="text-body text-text-secondary">
                      {item.description}
                    </p>
                  </div>
                  <div className={`transition-all duration-300 ${
                    currentSlide === index ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
                  }`}>
                    <div className="w-2 h-2 bg-sage-blue rounded-full"></div>
                  </div>
                </div>
              </div>
            ))}

            {/* CTA Button */}
            <div className="pt-6">
              <button className="btn-primary-custom w-full text-lg py-4">
                Try Interactive Demo
              </button>
              <p className="text-body-small text-text-secondary text-center mt-3">
                No signup required • 2-minute demo
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Stats */}
        <div className={`mt-16 bg-white rounded-2xl p-8 shadow-lg ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-h3 font-bold text-sage-blue">99.9%</div>
              <div className="text-body text-text-secondary">Uptime Guarantee</div>
            </div>
            <div className="space-y-2">
              <div className="text-h3 font-bold text-success-forest">&lt; 2 min</div>
              <div className="text-body text-text-secondary">Setup Time</div>
            </div>
            <div className="space-y-2">
              <div className="text-h3 font-bold text-dusty-rose">24/7</div>
              <div className="text-body text-text-secondary">Customer Support</div>
            </div>
            <div className="space-y-2">
              <div className="text-h3 font-bold text-warning-amber">SOC 2</div>
              <div className="text-body text-text-secondary">Security Certified</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;
