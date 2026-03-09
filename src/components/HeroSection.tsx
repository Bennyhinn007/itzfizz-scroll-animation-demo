'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/dist/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface Stat {
  value: string;
  label: string;
  icon: string;
}

const HeroSection: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const scrollElementRef = useRef<HTMLDivElement>(null);
  const [isInitialized, setIsInitialized] = useState(false);

  const stats: Stat[] = [
    { value: '98%', label: 'Smooth Performance', icon: '⚡' },
    { value: '100%', label: 'Scroll Driven', icon: '🎯' },
    { value: '60fps', label: 'Liquid Motion', icon: '✨' },
  ];

  useEffect(() => {
    if (!isInitialized) return;

    // Ensure GSAP is ready
    if (!gsap) return;

    // Clear any existing ScrollTrigger instances
    ScrollTrigger.getAll().forEach(trigger => trigger.kill());

    const ctx = gsap.context(() => {
      // Initial load animations for headline with more dramatic effect
      if (headlineRef.current) {
        const letters = headlineRef.current.querySelectorAll('.letter');
        
        gsap.fromTo(
          letters,
          {
            opacity: 0,
            y: 40,
            rotationX: 90,
          },
          {
            opacity: 1,
            y: 0,
            rotationX: 0,
            duration: 0.8,
            stagger: 0.08,
            ease: 'back.out(1.5)',
          }
        );
      }

      // Animate stats with more elegant entrance
      if (statsRef.current) {
        const statItems = statsRef.current.querySelectorAll('.stat-item');
        gsap.fromTo(
          statItems,
          {
            opacity: 0,
            y: 30,
            scale: 0.8,
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1,
            stagger: 0.15,
            ease: 'elastic.out(1, 0.6)',
            delay: 0.4,
          }
        );
      }

      // Scroll-based animation for the hero visual element - tied to scroll progress
      if (scrollElementRef.current && heroRef.current) {
        // Main visual element follows scroll with smooth easing
        gsap.to(scrollElementRef.current, {
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 2, // Smooth, responsive scrolling
            markers: false,
          },
          y: 200,
          scale: 0.7,
          opacity: 0.15,
          rotation: 45,
          ease: 'power2.inOut',
        });

        // Remove headline scroll animation - keeps it visible permanently
      }

      // Animated rings that respond to scroll - DISABLED for performance
      // const rings = document.querySelectorAll('.scroll-ring');
      // if (rings.length > 0) {
      //   rings.forEach((ring, index) => {
      //     gsap.to(ring, {
      //       scrollTrigger: {
      //         trigger: heroRef.current,
      //         start: 'top top',
      //         end: 'bottom top',
      //         scrub: 2,
      //         markers: false,
      //       },
      //       rotation: -360 * (index + 1),
      //       scale: 0.8 - index * 0.1,
      //       ease: 'power2.inOut',
      //     });
      //   });
      // }

      // Scroll animations for cards in sections - optimized for performance
      const scrollElements = document.querySelectorAll('.scroll-element');
      scrollElements.forEach((element, index) => {
        if (index % 2 === 0) {
          // Only animate even-indexed elements for performance
          gsap.to(element, {
            scrollTrigger: {
              trigger: element,
              start: 'top bottom',
              end: 'top center',
              scrub: 1,
              markers: false,
            },
            y: -15,
            opacity: 1,
            ease: 'power2.out',
          });
        }
      });
    });

    return () => ctx.revert();
  }, [isInitialized]);

  useEffect(() => {
    // Delay initialization to ensure DOM is ready
    const timer = setTimeout(() => {
      setIsInitialized(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <div
        ref={heroRef}
        className="relative w-full h-screen overflow-hidden flex flex-col items-center justify-center"
        suppressHydrationWarning
      >
        {/* Modern gradient background with glassmorphism */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
          {/* Animated gradient overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-cyan-400/10 via-transparent to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 via-transparent to-cyan-400/5"></div>
        </div>

        {/* Gen-Z style animated blobs */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Animated blob 1 - Top right */}
          <div className="absolute -top-1/2 -right-1/4 w-[800px] h-[800px] bg-gradient-to-br from-cyan-400 via-purple-500 to-pink-500 rounded-full filter blur-3xl opacity-20"></div>
          
          {/* Animated blob 2 - Bottom left */}
          <div className="absolute -bottom-1/2 -left-1/4 w-[700px] h-[700px] bg-gradient-to-tr from-purple-500 via-fuchsia-500 to-cyan-400 rounded-full filter blur-3xl opacity-15"></div>
          
          {/* Animated blob 3 - Center */}
          <div className="absolute top-1/3 right-1/3 w-[600px] h-[600px] bg-gradient-to-br from-pink-400 to-purple-600 rounded-full filter blur-3xl opacity-10"></div>
        </div>

        {/* Scroll-responsive visual element */}
        <div
          ref={scrollElementRef}
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
        >
          <div className="relative">
            {/* Animated ring with gradient */}
            <div className="scroll-ring w-96 h-96 rounded-full border-2 border-transparent bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-border opacity-50 drop-shadow-lg"></div>
            
            {/* Inner structure */}
            <div className="scroll-ring relative w-80 h-80 rounded-full border-2 border-purple-400/50 mx-auto mt-[-320px] flex items-center justify-center backdrop-blur-md drop-shadow-lg">
              <div className="scroll-ring absolute w-64 h-64 rounded-full border border-cyan-400/40 drop-shadow-md"></div>
              
              {/* Center glow */}
              <div className="absolute w-48 h-48 rounded-full bg-gradient-to-br from-cyan-400/30 via-purple-500/20 to-pink-400/30 flex items-center justify-center backdrop-blur-xl">
                <div className="text-center">
                  <div className="text-cyan-300 text-xs font-light tracking-widest mb-2 animate-pulse">SCROLL</div>
                  <div className="w-6 h-6 border-2 border-cyan-300/70 rounded-full mx-auto animate-pulse drop-shadow-md"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main content */}
        <div className="relative z-10 text-center px-4 max-w-5xl">
          {/* Subtitle */}
          <div className="mb-8 text-cyan-300 text-xs font-light tracking-[0.2em] uppercase animate-fade-in drop-shadow-md">
            Scroll for the vibes
          </div>

          {/* Headline - WELCOME ITZFIZZ */}
          <h1
            ref={headlineRef}
            className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black font-sans mb-6 tracking-[0.25em] select-none text-cyan-300 drop-shadow-lg"
            style={{ perspective: '1000px' }}
          >
            {'WELCOME ITZFIZZ'.split('').map((letter, i) => (
              <span key={i} className="letter inline-block">
                {letter === ' ' ? '\u00A0' : letter}
              </span>
            ))}
          </h1>

          {/* Animated underline */}
          <div className="h-1 w-32 mx-auto mb-12 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-400 rounded-full opacity-90 animate-pulse shadow-lg shadow-cyan-400/50"></div>

          {/* Statistics section */}
          <div
            ref={statsRef}
            className="flex flex-col md:flex-row gap-8 md:gap-12 justify-center items-center mt-16"
            suppressHydrationWarning
          >
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className="stat-item text-center group cursor-pointer transform hover:scale-110 transition-all duration-300 relative"
                suppressHydrationWarning
              >
                {/* Glassmorphic card background */}
                <div className="absolute inset-0 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 group-hover:border-cyan-400/50 transition-all group-hover:bg-white/10 group-hover:backdrop-blur-2xl shadow-lg"></div>
                
                {/* Icon */}
                <div className="relative text-5xl mb-3 transform group-hover:scale-125 group-hover:rotate-12 transition-all duration-300">
                  {stat.icon}
                </div>

                {/* Value */}
                <div className="relative text-5xl md:text-6xl font-black bg-gradient-to-r from-cyan-300 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
                  {stat.value}
                </div>

                {/* Label */}
                <div className="relative text-sm md:text-base tracking-widest font-light text-cyan-200">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* Call to action */}
          <div className="mt-20 text-cyan-300 text-sm font-light tracking-widest animate-bounce drop-shadow-md">
            ↓ scroll down ↓
          </div>
        </div>

        {/* Bottom scroll indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2">
          <div className="flex flex-col items-center gap-4">
            <div className="text-cyan-300/70 text-xs font-light tracking-widest">SCROLL</div>
            <svg className="w-6 h-6 text-cyan-300/70 animate-bounce drop-shadow-md" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </div>

      {/* Content section 1 - Cyan gradient */}
      <section className="relative min-h-screen overflow-hidden py-20 flex items-center justify-center">
        {/* Modern gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-cyan-900/40 to-slate-900">
          <div className="absolute inset-0 bg-gradient-to-t from-cyan-500/10 via-transparent to-transparent"></div>
        </div>

        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-gradient-to-l from-cyan-400 rounded-full filter blur-3xl opacity-20"></div>
          <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-gradient-to-tr from-purple-500/20 rounded-full filter blur-3xl opacity-15"></div>
        </div>

        {/* Floating cards with scroll animations */}
        <div className="relative z-10 max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-7xl font-black mb-8 bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
              Scroll the Magic
            </h2>
            <p className="text-lg md:text-xl text-cyan-200 leading-relaxed font-light">
              Watch elements dance as you scroll. Everything moves with intention and style.
            </p>
          </div>

          {/* Animated feature cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: '✨', title: 'Smooth', desc: 'Fluid animations' },
              { icon: '🎨', title: 'Modern', desc: 'Gen-z aesthetic' },
              { icon: '⚡', title: 'Fast', desc: '60fps always' },
            ].map((item, i) => (
              <div key={i} className="group scroll-element" data-scroll-offset={i}>
                <div className="relative rounded-2xl backdrop-blur-xl bg-cyan-400/10 border border-cyan-400/30 p-8 h-full hover:border-cyan-400/60 hover:bg-cyan-400/20 transition-all duration-300 hover:translate-y-4" style={{ boxShadow: '0 8px 32px rgba(34, 211, 238, 0.15)' }}>
                  <div className="text-5xl mb-4 group-hover:scale-125 group-hover:rotate-12 transition-all duration-300">{item.icon}</div>
                  <h3 className="text-xl font-bold text-cyan-300 mb-2">{item.title}</h3>
                  <p className="text-cyan-200/80 text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Content section 2 - Purple gradient */}
      <section className="relative min-h-screen overflow-hidden py-20 flex items-center justify-center">
        {/* Modern gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900/40 to-slate-900">
          <div className="absolute inset-0 bg-gradient-to-b from-purple-500/10 via-transparent to-transparent"></div>
        </div>

        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/3 left-0 w-[600px] h-[600px] bg-gradient-to-r from-purple-500 rounded-full filter blur-3xl opacity-20"></div>
          <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-gradient-to-l from-pink-500/20 rounded-full filter blur-3xl opacity-15"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-7xl font-black mb-8 bg-gradient-to-r from-purple-300 to-pink-400 bg-clip-text text-transparent">
              Performance Driven
            </h2>
            <p className="text-lg md:text-xl text-purple-200 leading-relaxed font-light">
              Experience buttery smooth animations optimized for every device.
            </p>
          </div>

          {/* Animated metric cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { num: '99.9%', label: 'Uptime' },
              { num: '60fps', label: 'Always' },
              { num: '0ms', label: 'Latency' },
            ].map((item, i) => (
              <div key={i} className="group scroll-element" data-scroll-offset={i}>
                <div className="relative rounded-2xl backdrop-blur-xl bg-purple-400/10 border border-purple-400/30 p-8 h-full hover:border-purple-400/60 hover:bg-purple-400/20 transition-all duration-300 hover:translate-y-4" style={{ boxShadow: '0 8px 32px rgba(168, 85, 247, 0.15)' }}>
                  <div className="text-6xl font-black text-transparent bg-gradient-to-r from-purple-300 to-pink-400 bg-clip-text mb-2">{item.num}</div>
                  <p className="text-purple-200/80 text-sm font-light">{item.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Content section 3 - Pink gradient */}
      <section className="relative min-h-screen overflow-hidden py-20 flex items-center justify-center">
        {/* Modern gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-pink-900/30 to-slate-900">
          <div className="absolute inset-0 bg-gradient-to-t from-pink-500/10 via-transparent to-transparent"></div>
        </div>

        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-1/4 right-1/4 w-[700px] h-[700px] bg-gradient-to-br from-pink-500 to-orange-500 rounded-full filter blur-3xl opacity-20"></div>
          <div className="absolute bottom-0 -left-1/4 w-[500px] h-[500px] bg-gradient-to-tr from-purple-500/20 rounded-full filter blur-3xl opacity-15"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-5xl md:text-7xl font-black mb-8 bg-gradient-to-r from-pink-300 to-orange-400 bg-clip-text text-transparent">
            Creative Freedom
          </h2>
          <p className="text-lg md:text-xl text-pink-200 leading-relaxed font-light mb-16 max-w-2xl mx-auto">
            Build stunning websites with scroll-driven animations that captivate your audience.
          </p>

          {/* Interactive feature showcase */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { emoji: '🎬', title: 'Cinematics', desc: 'Movie-like sequences' },
              { emoji: '🎮', title: 'Interactive', desc: 'User-driven action' },
              { emoji: '🌈', title: 'Colorful', desc: 'Modern aesthetics' },
              { emoji: '🚀', title: 'Fast', desc: 'Lightning quick' },
            ].map((item, i) => (
              <div key={i} className="group scroll-element" data-scroll-offset={i}>
                <div className="relative rounded-2xl backdrop-blur-xl bg-pink-400/10 border border-pink-400/30 p-8 h-full hover:border-pink-400/60 hover:bg-pink-400/20 transition-all duration-300 hover:scale-105" style={{ boxShadow: '0 8px 32px rgba(236, 72, 153, 0.15)' }}>
                  <div className="text-6xl mb-4 group-hover:rotate-12 transition-transform duration-300">{item.emoji}</div>
                  <h3 className="text-xl font-bold text-pink-300 mb-2">{item.title}</h3>
                  <p className="text-pink-200/80 text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Content section 4 - Final cyan gradient */}
      <section className="relative min-h-screen overflow-hidden py-20 flex items-center justify-center">
        {/* Modern gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-cyan-900/40 to-slate-900">
          <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/10 via-transparent to-transparent"></div>
        </div>

        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-gradient-to-b from-cyan-400 rounded-full filter blur-3xl opacity-20"></div>
          <div className="absolute bottom-1/3 right-0 w-[500px] h-[500px] bg-gradient-to-l from-purple-500/20 rounded-full filter blur-3xl opacity-15"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-6xl md:text-8xl font-black mb-8 bg-gradient-to-r from-cyan-300 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            Let's Go
          </h2>
          <p className="text-xl md:text-2xl text-cyan-200 leading-relaxed font-light mb-12">
            Your journey starts here. Build something amazing today.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="group relative px-8 py-4 font-bold rounded-full overflow-hidden transition-all duration-300 hover:scale-110 hover:-translate-y-1">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-purple-500 opacity-100 group-hover:opacity-110"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-purple-500 opacity-0 group-hover:opacity-100 blur-lg transition-opacity"></div>
              <span className="relative text-white">Get Started</span>
            </button>
            <button className="group relative px-8 py-4 font-bold rounded-full border-2 border-cyan-400 text-cyan-300 hover:border-cyan-300 hover:text-cyan-200 transition-all duration-300 hover:scale-110 hover:-translate-y-1 backdrop-blur-sm">
              Learn More
            </button>
          </div>

          {/* Footer text */}
          <div className="mt-16 pt-8 border-t border-cyan-400/20">
            <p className="text-cyan-300/60 text-sm font-light">
              Made with ✨ for the modern web
            </p>
          </div>
        </div>
      </section>

      {/* CSS for scroll animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(30px);
          }
        }
      `}</style>
    </>
  );
};

export default HeroSection;
