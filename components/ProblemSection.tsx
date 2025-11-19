"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const ProblemSection = () => {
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

    const element = document.getElementById('problem-section');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const problems = [
    {
      icon: "📅",
      title: "Double Bookings",
      description: "Accidentally scheduling two clients at the same time, leading to awkward cancellations and lost trust."
    },
    {
      icon: "📱",
      title: "Phone Tag Marathon",
      description: "Endless back-and-forth calls and texts just to find a mutually available time slot."
    },
    {
      icon: "⏰",
      title: "Time Zone Confusion",
      description: "Missing appointments because of miscommunicated times or forgotten time zone differences."
    },
    {
      icon: "📋",
      title: "Manual Chaos",
      description: "Juggling multiple calendars, sticky notes, and apps that don't sync properly."
    }
  ];

  return (
    <section id="problem-section" className="bg-white section-padding">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Content */}
          <div className={`space-y-8 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
            <div className="space-y-4">
              <h2 className="text-h2 font-bold text-warm-charcoal leading-tight">
                Does This Sound Like Your Daily Reality?
              </h2>
              <p className="text-body-large text-text-secondary leading-relaxed">
                You're not alone. 87% of real estate agents report that scheduling conflicts 
                are their biggest source of daily stress and lost opportunities.
              </p>
            </div>

            <div className="space-y-6">
              {problems.map((problem, index) => (
                <div
                  key={index}
                  className={`flex items-start space-x-4 p-4 rounded-lg bg-warm-cream/50 border border-sage-blue/10 transition-all duration-300 hover:shadow-md ${
                    isVisible ? 'animate-slide-up' : 'opacity-0'
                  }`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="text-2xl flex-shrink-0 mt-1">
                    {problem.icon}
                  </div>
                  <div>
                    <h3 className="text-body-large font-semibold text-warm-charcoal mb-2">
                      {problem.title}
                    </h3>
                    <p className="text-body text-text-secondary">
                      {problem.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Pain Point Quote */}
            <div className="bg-dusty-rose/10 border-l-4 border-dusty-rose p-6 rounded-r-lg">
              <blockquote className="text-body-large italic text-warm-charcoal">
                "I spend more time managing my calendar than actually showing houses. 
                It's exhausting and it's costing me clients."
              </blockquote>
              <cite className="text-body-small text-text-secondary mt-2 block">
                — Sarah J., Real Estate Agent
              </cite>
            </div>
          </div>

          {/* Right Column - Visual */}
          <div className={`relative ${isVisible ? 'animate-slide-up' : 'opacity-0'}`}>
            <div className="relative">
              <Image
                src="https://images.unsplash.com/photo-1551836022-deb4988cc6c0?q=80&w=1926&auto=format&fit=crop"
                alt="Stressed real estate agent overwhelmed by scheduling chaos"
                width={600}
                height={500}
                className="w-full h-auto rounded-2xl shadow-xl"
              />
              
              {/* Floating Stress Indicators */}
              <div className="absolute top-4 left-4 bg-alert-coral/90 backdrop-blur-sm text-white px-4 py-2 rounded-lg shadow-lg animate-pulse">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span className="text-body-small font-medium">Double Booked!</span>
                </div>
              </div>
              
              <div className="absolute top-20 right-4 bg-warning-amber/90 backdrop-blur-sm text-white px-4 py-2 rounded-lg shadow-lg animate-pulse">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span className="text-body-small font-medium">3 Missed Calls</span>
                </div>
              </div>
              
              <div className="absolute bottom-4 left-4 bg-warm-charcoal/90 backdrop-blur-sm text-white px-4 py-2 rounded-lg shadow-lg">
                <div className="text-body-small">
                  <div className="font-semibold">Time Lost Daily:</div>
                  <div className="text-dusty-rose">2.5 Hours</div>
                </div>
              </div>
            </div>

            {/* Background Pattern */}
            <div className="absolute -top-8 -right-8 w-32 h-32 bg-sage-blue/5 rounded-full -z-10"></div>
            <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-dusty-rose/5 rounded-full -z-10"></div>
          </div>
        </div>

        {/* Bottom Statistics */}
        <div className={`mt-16 grid md:grid-cols-3 gap-8 text-center ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
          <div className="space-y-2">
            <div className="text-h2 font-bold text-sage-blue">2.5 hrs</div>
            <div className="text-body text-text-secondary">Lost daily to scheduling chaos</div>
          </div>
          <div className="space-y-2">
            <div className="text-h2 font-bold text-dusty-rose">23%</div>
            <div className="text-body text-text-secondary">Of deals lost due to poor scheduling</div>
          </div>
          <div className="space-y-2">
            <div className="text-h2 font-bold text-warm-charcoal">87%</div>
            <div className="text-body text-text-secondary">Of agents report scheduling stress</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
