import React from 'react';
import { ArrowRight, Sparkles, Zap, Target } from 'lucide-react';
import { Typewriter } from "react-simple-typewriter";
import video from '../assets/p.mp4';

const Hero: React.FC = () => {
  const scrollToTraining = () => {
    document.getElementById('ai-training')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Video */}
  <video
  autoPlay
  loop
  muted
  playsInline
  className="absolute inset-0 w-full h-full object-cover"
>
  <source src={video} type="video/mp4" />
</video>
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900/20 to-emerald-900/20">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%23ffffff%22 fill-opacity=%220.03%22%3E%3Cpath d=%22M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-20"></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-float-delayed"></div>
        <div className="absolute top-3/4 left-1/2 w-48 h-48 bg-purple-500/10 rounded-full blur-3xl animate-float-slow"></div>
      </div>

      <div className="relative z-10 container mx-auto px-6 text-center">
        {/* Premium Badge */}
        <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-600/20 to-emerald-600/20 backdrop-blur-sm border border-blue-500/30 rounded-full px-4 py-2 mb-8 animate-fade-in">
          <Sparkles className="h-4 w-4 text-blue-400" />
          <span className="text-sm font-medium text-blue-200">Delhi NCR's Premier Training Hub</span>
        </div>

        {/* Main Heading */}
        <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-slide-up">
          <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-emerald-400 bg-clip-text text-transparent">
            Master the Future
          </span>
        </h1>
        
        <h2 className="text-2xl md:text-4xl font-light mb-8 text-gray-300 animate-slide-up-delayed">
          AI & Cybersecurity Training Excellence
        </h2>

        {/* Feature Pills */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
  <div className="flex items-center space-x-2 bg-blue-600/20 backdrop-blur-sm border border-blue-500/30 rounded-full px-4 py-2 animate-slideInRight">
    <Zap className="h-4 w-4 text-blue-400" />
    <span className="text-sm font-medium">Industry Experts</span>
  </div>

  <div className="flex items-center space-x-2 bg-emerald-600/20 backdrop-blur-sm border border-emerald-500/30 rounded-full px-4 py-2 animate-slideInRight delay-200">
    <Target className="h-4 w-4 text-emerald-400" />
    <span className="text-sm font-medium">100% Placement</span>
  </div>

  <div className="flex items-center space-x-2 bg-purple-600/20 backdrop-blur-sm border border-purple-500/30 rounded-full px-4 py-2 animate-slideInLeft delay-400">
    <Sparkles className="h-4 w-4 text-purple-400" />
    <span className="text-sm font-medium">Hands-on Projects</span>
  </div>
</div>

        <p className="text-xl text-gray-200 mb-12 max-w-3xl mx-auto leading-relaxed font-light">
  <Typewriter
    words={[
      "Discover Delhi NCR's most prestigious institutes offering cutting-edge AI and cybersecurity training. Transform your career with industry-leading certifications and practical experience."
    ]}
    loop={1} // type once
    cursor
    cursorStyle="|"
    typeSpeed={40}  // speed of typing
    deleteSpeed={0} // no delete
    delaySpeed={1000} // delay before typing starts
  />
</p>


        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up-slow">
          <button 
            onClick={scrollToTraining}
            className="group bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 px-8 py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/25"
          >
            <span className="flex items-center justify-center space-x-2">
              <span>Explore Training</span>
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </span>
          </button>
          <button 
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="group border-2 border-emerald-500 hover:bg-emerald-500 px-8 py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105"
          >
            Get Consultation
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 mt-20 animate-fade-in-slower">
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-blue-400 mb-2">50+</div>
            <div className="text-sm text-gray-400">Training Partners</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-emerald-400 mb-2">10K+</div>
            <div className="text-sm text-gray-400">Students Trained</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-purple-400 mb-2">95%</div>
            <div className="text-sm text-gray-400">Success Rate</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;