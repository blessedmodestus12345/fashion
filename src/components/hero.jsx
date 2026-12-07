import React from 'react';

export default function HeroBanner({
  imageSrc = 'https://cdn.sanity.io/images/0v989dzu/production/77edc538c4546ce1a55d9b7490e5e370cbc106b0-1290x1611.jpg?w=700&q=100&crop=center&auto=format',
  eyebrow = "TIS THE SEASON",
  heading = 'UP TO 80% OFF SITEWIDE',
  ctaText = 'SHOP NOW',
  ctaLink = '#shop',
}) {
  return (
    <section className="relative w-full h-[520px] md:h-[620px] lg:h-[680px] bg-[#1e3127] overflow-hidden font-sans select-none">
      {/* Background Campaign Image */}
      <img
        src={imageSrc}
        alt="Holiday Campaign Promotional Banner"
        className="w-full h-full object-cover object-center"
      />

      {/* Subtle Bottom-to-Top Vignette for Text Contrast */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/20 to-transparent" />

      {/* Centered Text & CTA Overlay */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-4 pt-12">
        <p className="text-xs md:text-sm font-medium tracking-[0.28em] uppercase mb-2 drop-shadow">
          {eyebrow}
        </p>

        <h1 className="text-3xl sm:text-5xl md:text-6xl font-normal tracking-wide uppercase mb-4 drop-shadow-md">
          {heading}
        </h1>

        <a
          href={ctaLink}
          className="text-xs md:text-sm font-bold tracking-[0.15em] uppercase border-b-2 border-white pb-1 hover:text-gray-200 hover:border-gray-200 transition-colors"
        >
          {ctaText}
        </a>
      </div>
    </section>
  );
}
