"use client";

import { useState, useEffect } from "react";

const PersistentCTA = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      
      // Show after scrolling past the hero section
      if (scrollPosition > windowHeight * 0.8) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className={`fixed bottom-6 right-6 z-50 transition-all duration-500 ${
      isVisible ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
    }`}>
      <div className={`bg-white rounded-2xl shadow-2xl border border-sage-blue/20 overflow-hidden transition-all duration-300 ${
        isMinimized ? 'w-16 h-16' : 'w-80'
      }`}>
        {isMinimized ? (
          /* Minimized State */
          <button
            onClick={() => setIsMinimized(false)}
            className="w-full h-full flex items-center justify-center bg-sage-blue text-white hover:bg-sage-blue/90 transition-colors duration-300"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          </button>
        ) : (
          /* Expanded State */
          <div className="p-6">
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-success-forest rounded-full animate-pulse"></div>
                <span className="text-body-small font-semibold text-warm-charcoal">
                  Ready to get started?
                </span>
              </div>
              <button
                onClick={() => setIsMinimized(true)}
                className="text-text-secondary hover:text-warm-charcoal transition-colors duration-200"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                </svg>
              </button>
            </div>

            {/* Content */}
            <div className="space-y-4">
              <h3 className="text-body-large font-semibold text-warm-charcoal leading-tight">
                Transform Your Scheduling in 2 Minutes
              </h3>
              
              <p className="text-body-small text-text-secondary">
                Join 500+ agents saving 10+ hours weekly with our AI booking system.
              </p>

              {/* Quick Benefits */}
              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-body-small text-warm-charcoal">
                  <svg className="w-3 h-3 text-success-forest flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span>No more double bookings</span>
                </div>
                <div className="flex items-center space-x-2 text-body-small text-warm-charcoal">
                  <svg className="w-3 h-3 text-success-forest flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span>Instant client confirmations</span>
                </div>
                <div className="flex items-center space-x-2 text-body-small text-warm-charcoal">
                  <svg className="w-3 h-3 text-success-forest flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span>40% more appointments</span>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="space-y-3 pt-2">
                <button className="w-full bg-sage-blue text-white hover:bg-sage-blue/90 transition-all duration-300 font-semibold text-body px-6 py-3 rounded-lg shadow-md hover:shadow-lg hover:scale-[1.02]">
                  Start Free Trial
                </button>
                <button className="w-full border border-sage-blue text-sage-blue hover:bg-sage-blue hover:text-white transition-all duration-300 font-medium text-body-small px-6 py-2 rounded-lg">
                  Watch Demo
                </button>
              </div>

              {/* Trust Indicator */}
              <p className="text-caption text-text-secondary text-center">
                No credit card • Setup in 2 minutes
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PersistentCTA;
