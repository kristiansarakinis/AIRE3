"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import config from "@/config";

const HeroRealEstate = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="bg-warm-cream min-h-screen flex items-center section-padding">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Column - Content */}
          <div className={`space-y-8 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
            <h1 className="text-h1 lg:text-6xl font-bold text-warm-charcoal leading-tight">
              Reclaim Your Day from the{" "}
              <span className="text-gradient">Scheduling Nightmare</span>
            </h1>
            
            <p className="text-body-large text-warm-charcoal/80 leading-relaxed max-w-xl">
              Stop the endless back-and-forth. Our AI-powered booking system for real estate agents 
              automates your calendar, frees up your time, and lets you focus on what truly matters: 
              your clients and your life.
            </p>
            
            <div className="space-y-4">
              <button className="btn-primary-custom text-lg px-8 py-4 animate-pulse-gentle">
                Start Your Free Trial Now
              </button>
              <p className="text-body-small text-text-secondary">
                No credit card required. Get set up in minutes.
              </p>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center space-x-6 pt-8">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full bg-sage-blue/20 border-2 border-white flex items-center justify-center text-sage-blue font-semibold"
                  >
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
              </div>
              <div className="text-body-small text-warm-charcoal">
                <div className="font-semibold">500+ Real Estate Agents</div>
                <div className="text-text-secondary">Already saving 10+ hours/week</div>
              </div>
            </div>
          </div>

          {/* Right Column - Hero Image */}
          <div className={`relative ${isVisible ? 'animate-slide-up' : 'opacity-0'}`}>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?q=80&w=1926&auto=format&fit=crop"
                alt="Professional real estate agent using AI booking system"
                width={600}
                height={500}
                className="w-full h-auto"
                priority
              />
              
              {/* Floating UI Elements */}
              <div className="absolute top-6 left-6 bg-white/95 backdrop-blur-sm rounded-lg p-4 shadow-lg animate-fade-in">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-success-forest rounded-full animate-pulse"></div>
                  <span className="text-body-small font-medium text-warm-charcoal">
                    Calendar Synced
                  </span>
                </div>
              </div>
              
              <div className="absolute bottom-6 right-6 bg-white/95 backdrop-blur-sm rounded-lg p-4 shadow-lg animate-fade-in">
                <div className="text-body-small text-warm-charcoal">
                  <div className="font-semibold">3 Showings Scheduled</div>
                  <div className="text-text-secondary">No conflicts detected</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroRealEstate;
