'use client';
import Link from 'next/link';

export default function CTAApple() {
  return (
    <section className="bg-aires-light-gray py-20 px-6">
      <div className="max-w-[980px] mx-auto text-center">
        <h2 className="text-h1 font-semibold text-aires-black mb-4">
          Ready to transform your scheduling?
        </h2>
        <p className="text-body-large text-aires-text-secondary mb-8 max-w-[600px] mx-auto">
          Join hundreds of real estate agents who've reclaimed their time with AIRES.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="#contact"
            className="inline-flex items-center justify-center px-8 py-4 text-body-large font-normal bg-aires-blue text-white rounded-full hover:bg-aires-dark-blue transition-all duration-200 hover:scale-[1.02]"
          >
            Start your free trial
          </Link>
          <Link
            href="#features"
            className="inline-flex items-center justify-center px-8 py-4 text-body-large font-normal text-aires-blue hover:underline"
          >
            Learn more
          </Link>
        </div>
        <p className="text-caption text-aires-text-secondary mt-6">
          Free 14-day trial. No credit card required.
        </p>
      </div>
    </section>
  );
}
