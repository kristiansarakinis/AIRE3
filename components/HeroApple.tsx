'use client';
import Link from 'next/link';

export default function HeroApple() {
  return (
    <section className="relative bg-white pt-32 pb-20 px-6 overflow-hidden">
      <div className="max-w-[980px] mx-auto text-center">
        {/* Main heading */}
        <h1 className="text-display font-semibold text-aires-black mb-4 leading-tight tracking-tight">
          AI scheduling for
          <br />
          real estate agents.
        </h1>
        
        {/* Subheading */}
        <p className="text-h4 font-normal text-aires-text-secondary mb-8 max-w-[600px] mx-auto">
          Automate your bookings. Focus on closing deals.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <Link
            href="#contact"
            className="inline-flex items-center justify-center px-6 py-3 text-body font-normal bg-aires-blue text-white rounded-full hover:bg-aires-dark-blue transition-all duration-200"
          >
            Try it free
          </Link>
          <Link
            href="#product"
            className="inline-flex items-center justify-center px-6 py-3 text-body font-normal text-aires-blue hover:underline"
          >
            Watch the film
            <svg className="w-4 h-4 ml-2" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" />
            </svg>
          </Link>
        </div>

        {/* Hero Image/Product Shot */}
        <div className="relative mx-auto max-w-[900px]">
          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=1200&auto=format&fit=crop"
              alt="AIRES Dashboard"
              className="w-full h-full object-cover"
            />
            {/* Overlay gradient for depth */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
          </div>
        </div>

        {/* Trust indicators */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-caption text-aires-text-secondary">
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-aires-blue" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>Free 14-day trial</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-aires-blue" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>No credit card required</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-aires-blue" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>Cancel anytime</span>
          </div>
        </div>
      </div>
    </section>
  );
}
