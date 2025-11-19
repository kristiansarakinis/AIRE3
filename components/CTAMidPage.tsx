"use client";

import { useState, useEffect } from "react";

const CTAMidPage = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById('cta-mid-page');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="cta-mid-page" className="bg-gradient-to-br from-sage-blue to-sage-blue/80 section-padding">
      <div className="container-custom">
        <div className={`text-center text-white ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
          <div className="max-w-4xl mx-auto space-y-8">
            {/* Main Headline */}
            <h2 className="text-h2 lg:text-5xl font-bold leading-tight">
              Stop Losing Deals to Scheduling Chaos
            </h2>
            
            {/* Supporting Text */}
            <p className="text-body-large lg:text-xl opacity-90 leading-relaxed max-w-3xl mx-auto">
              Every minute spent on scheduling back-and-forth is a minute not spent closing deals. 
              Join 500+ agents who've automated their way to 40% more appointments and 10+ hours of freedom weekly.
            </p>

            {/* Urgency Element */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 max-w-2xl mx-auto">
              <div className="flex items-center justify-center space-x-4 mb-4">
                <div className="w-3 h-3 bg-success-forest rounded-full animate-pulse"></div>
                <span className="text-body font-semibold">Limited Time: Free Setup Worth $297</span>
              </div>
              <p className="text-body-small opacity-80">
                We're waiving our usual setup fee for the first 100 real estate agents this month. 
                Only 23 spots remaining.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
              <button className="bg-white text-sage-blue hover:bg-warm-cream transition-all duration-300 font-semibold text-lg px-10 py-5 rounded-xl shadow-lg hover:shadow-xl hover:scale-105 animate-pulse-gentle">
                Claim Your Free Setup Now
              </button>
              <button className="border-2 border-white text-white hover:bg-white hover:text-sage-blue transition-all duration-300 font-semibold text-lg px-10 py-5 rounded-xl">
                Watch 2-Minute Demo
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-8 pt-6 text-body-small opacity-80">
              <div className="flex items-center space-x-2">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                <span>No credit card required</span>
              </div>
              <div className="flex items-center space-x-2">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                <span>Setup in under 2 minutes</span>
              </div>
              <div className="flex items-center space-x-2">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                <span>Cancel anytime</span>
              </div>
            </div>

            {/* Social Proof */}
            <div className="pt-8">
              <div className="flex items-center justify-center space-x-6">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div
                      key={i}
                      className="w-10 h-10 rounded-full bg-white/20 border-2 border-white flex items-center justify-center text-white font-semibold text-body-small"
                    >
                      {String.fromCharCode(64 + i)}
                    </div>
                  ))}
                </div>
                <div className="text-left">
                  <div className="font-semibold">500+ Real Estate Agents</div>
                  <div className="text-body-small opacity-80">Already transformed their business</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTAMidPage;
