"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const SolutionSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentFeature, setCurrentFeature] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById('solution-section');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentFeature((prev) => (prev + 1) % 3);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const features = [
    {
      title: "Smart Calendar Sync",
      description: "Automatically syncs with your existing calendars and prevents double bookings",
      icon: "🗓️",
      color: "sage-blue"
    },
    {
      title: "AI-Powered Scheduling",
      description: "Learns your preferences and suggests optimal meeting times for everyone",
      icon: "🤖",
      color: "dusty-rose"
    },
    {
      title: "Instant Confirmations",
      description: "Sends automatic confirmations and reminders to reduce no-shows",
      icon: "✅",
      color: "success-forest"
    }
  ];

  return (
    <section id="solution-section" className="bg-sage-blue/5 section-padding">
      <div className="container-custom">
        <div className="text-center mb-16">
          <div className={`space-y-6 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
            <h2 className="text-h2 font-bold text-warm-charcoal">
              Meet Your New{" "}
              <span className="text-gradient">Intelligent Navigator</span>
            </h2>
            <p className="text-body-large text-text-secondary max-w-3xl mx-auto leading-relaxed">
              Our AI-powered booking system doesn't just manage your calendar—it becomes your 
              personal scheduling assistant, learning your patterns and preferences to create 
              seamless experiences for you and your clients.
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Interactive Demo */}
          <div className={`relative ${isVisible ? 'animate-slide-up' : 'opacity-0'}`}>
            <div className="bg-white rounded-2xl shadow-2xl p-8 relative overflow-hidden">
              {/* Demo Interface */}
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-h3 font-semibold text-warm-charcoal">
                    AI Booking Assistant
                  </h3>
                  <div className="flex space-x-2">
                    <div className="w-3 h-3 bg-success-forest rounded-full"></div>
                    <div className="w-3 h-3 bg-warning-amber rounded-full"></div>
                    <div className="w-3 h-3 bg-alert-coral rounded-full"></div>
                  </div>
                </div>

                {/* Chat Interface */}
                <div className="space-y-4 bg-warm-cream/30 rounded-lg p-4 min-h-[200px]">
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-sage-blue rounded-full flex items-center justify-center text-white text-sm font-bold">
                      AI
                    </div>
                    <div className="bg-white rounded-lg p-3 shadow-sm flex-1">
                      <p className="text-body-small text-warm-charcoal">
                        I found 3 available slots that work for both you and your client. 
                        Would you prefer Tuesday at 2 PM, Wednesday at 10 AM, or Thursday at 4 PM?
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3 justify-end">
                    <div className="bg-sage-blue rounded-lg p-3 text-white max-w-xs">
                      <p className="text-body-small">
                        Tuesday at 2 PM works perfectly!
                      </p>
                    </div>
                    <div className="w-8 h-8 bg-dusty-rose rounded-full flex items-center justify-center text-white text-sm font-bold">
                      S
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-sage-blue rounded-full flex items-center justify-center text-white text-sm font-bold">
                      AI
                    </div>
                    <div className="bg-white rounded-lg p-3 shadow-sm flex-1">
                      <p className="text-body-small text-warm-charcoal">
                        Perfect! I've scheduled your showing for Tuesday, March 15th at 2:00 PM. 
                        Confirmations sent to both parties with property details and directions.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Status Indicators */}
                <div className="grid grid-cols-3 gap-4">
                  {features.map((feature, index) => (
                    <div
                      key={index}
                      className={`text-center p-3 rounded-lg transition-all duration-300 ${
                        currentFeature === index
                          ? `bg-${feature.color}/10 border-2 border-${feature.color}/30`
                          : 'bg-white border border-gray-200'
                      }`}
                    >
                      <div className="text-2xl mb-2">{feature.icon}</div>
                      <div className="text-body-small font-medium text-warm-charcoal">
                        {feature.title}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating Success Indicators */}
              <div className="absolute -top-4 -right-4 bg-success-forest text-white px-4 py-2 rounded-full shadow-lg animate-pulse">
                <span className="text-body-small font-medium">✓ Scheduled</span>
              </div>
            </div>
          </div>

          {/* Right Column - Features List */}
          <div className={`space-y-8 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
            <div className="space-y-6">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className={`flex items-start space-x-4 p-6 rounded-xl transition-all duration-500 cursor-pointer ${
                    currentFeature === index
                      ? `bg-${feature.color}/10 border-2 border-${feature.color}/30 shadow-lg`
                      : 'bg-white border border-gray-100 hover:shadow-md'
                  }`}
                  onClick={() => setCurrentFeature(index)}
                  style={{ animationDelay: `${index * 200}ms` }}
                >
                  <div className={`text-3xl flex-shrink-0 p-3 rounded-lg bg-${feature.color}/10`}>
                    {feature.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-body-large font-semibold text-warm-charcoal mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-body text-text-secondary leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* How It Works */}
            <div className="bg-white rounded-xl p-6 border border-sage-blue/20">
              <h3 className="text-h3 font-semibold text-warm-charcoal mb-4">
                How It Works
              </h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-sage-blue text-white rounded-full flex items-center justify-center text-body-small font-bold">
                    1
                  </div>
                  <span className="text-body text-warm-charcoal">Connect your existing calendars</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-dusty-rose text-white rounded-full flex items-center justify-center text-body-small font-bold">
                    2
                  </div>
                  <span className="text-body text-warm-charcoal">Set your availability preferences</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-success-forest text-white rounded-full flex items-center justify-center text-body-small font-bold">
                    3
                  </div>
                  <span className="text-body text-warm-charcoal">Let AI handle the rest automatically</span>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <div className="text-center lg:text-left">
              <button className="btn-primary-custom text-lg px-8 py-4 animate-pulse-gentle">
                See It In Action
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Results */}
        <div className={`mt-16 text-center ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-sage-blue/10">
            <h3 className="text-h3 font-semibold text-warm-charcoal mb-6">
              The Result? More Time for What Matters
            </h3>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="space-y-2">
                <div className="text-h2 font-bold text-success-forest">10+ hrs</div>
                <div className="text-body text-text-secondary">Saved per week</div>
              </div>
              <div className="space-y-2">
                <div className="text-h2 font-bold text-sage-blue">95%</div>
                <div className="text-body text-text-secondary">Fewer scheduling conflicts</div>
              </div>
              <div className="space-y-2">
                <div className="text-h2 font-bold text-dusty-rose">40%</div>
                <div className="text-body text-text-secondary">More client meetings</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SolutionSection;
