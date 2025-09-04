import React from 'react';
import { Shield, Lock, Search, Wifi, Trophy } from 'lucide-react';
import TrainingCard from './TrainingCard';

const CybersecurityTraining: React.FC = () => {
  const cyberTrainingData = [
    {
      name: "Cryptus Cyber Security",
      title: "Ethical Hacking & Cybersecurity",
      description: "Comprehensive diploma and certifications in ethical hacking, network security, and digital forensics with claimed 100% placement assistance and industry recognition.",
      features: ["Ethical Hacking", "Network Security", "Digital Forensics", "100% Placement"],
      price: "₹55,000 - ₹85,000",
      duration: "6-8 months",
      rating: 4.9,
      website: "https://www.cryptus.in/",
      highlight: "100% Placement"
    },
    {
      name: "Boston Institute of Analytics",
      title: "Cybersecurity & Ethical Hacking",
      description: "Full curriculum including penetration testing, ethical hacking, and security analysis with flexible classroom and online modes for working professionals.",
      features: ["Pen Testing", "Flexible Modes", "Security Analysis", "Professional Focus"],
      price: "₹60,000 - ₹1,00,000",
      duration: "4-10 months",
      rating: 4.8,
      website: "https://bostoninstituteofanalytics.com/",
      highlight: "Flexible Learning"
    },
    {
      name: "GICSEH",
      title: "Global Institute of Cyber Security",
      description: "Beginner to professional-level modules with modern labs, live projects, and flexible online/classroom formats for comprehensive cybersecurity education.",
      features: ["Modern Labs", "Live Projects", "All Levels", "Global Recognition"],
      price: "₹40,000 - ₹70,000",
      duration: "5-8 months",
      rating: 4.7,
      website: "https://gicseh.com/",
      highlight: "Global Certified"
    },
    {
      name: "TechStack Academy",
      title: "Cyber Security Course",
      description: "Intensive 6-month program with 100% placement assurance and budget-friendly pricing, designed for rapid skill development and career placement.",
      features: ["6-Month Intensive", "Placement Assurance", "Budget Friendly", "Rapid Learning"],
      price: "₹23,000 - ₹28,000",
      duration: "6 months",
      rating: 4.6,
      website: "https://techstack-academy.com/",
      highlight: "Most Affordable"
    },
    {
      name: "IICSEH",
      title: "International Cyber Security Institute",
      description: "Comprehensive ethical hacking, forensics, Python, networking, and AWS certifications across 20+ specialized cybersecurity subjects with international recognition.",
      features: ["20+ Subjects", "AWS Certification", "International Recognition", "Python & Networking"],
      price: "₹50,000 - ₹90,000",
      duration: "8-12 months",
      rating: 4.8,
      website: "https://iicseh.com/",
      highlight: "International"
    },
    {
      name: "Recon Cyber Security",
      title: "Cyber Forensics Bootcamp",
      description: "Intensive 4-6 week forensic training focused on digital investigations with real-world case studies and practical investigation techniques.",
      features: ["Intensive Bootcamp", "Real Cases", "Digital Investigation", "Forensic Focus"],
      price: "₹30,000 - ₹50,000",
      duration: "4-6 weeks",
      rating: 4.5,
      website: "https://reconcybersecurity.com/",
      highlight: "Quick Intensive"
    }
  ];

  return (
    <section id="cyber-training" className="relative py-20 bg-gradient-to-b from-slate-800 to-slate-900">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-emerald-600/20 backdrop-blur-sm border border-emerald-500/30 rounded-full px-4 py-2 mb-6">
            <Shield className="h-5 w-5 text-emerald-400" />
            <span className="text-sm font-medium text-emerald-200">Cybersecurity</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">
              Cybersecurity Mastery
            </span>
          </h2>
           <div className="overflow-hidden whitespace-nowrap">
  <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed inline-block animate-marquee">
    Become a cybersecurity expert with comprehensive training from Delhi NCR's leading institutes. 
            Ethical hacking, forensics, and security analysis await.
  </p>
</div>
        </div>

        {/* Training Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
  {cyberTrainingData.map((training, index) => (
    <div
      key={index}
      className={`animate-floatTilt`}
      style={{ animationDelay: `${index * 0.3}s` }} // staggered effect
    >
      <TrainingCard 
        training={training}
        type="cyber"
        delay={index * 0.1}
      />
    </div>
  ))}
</div>


        {/* Security Features */}
        <div className="mt-20 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
  <div className="
  bg-emerald-600/10 backdrop-blur-sm border border-emerald-500/20 rounded-xl p-6 text-center
  origin-top transform-gpu will-change-[transform]
  animate-swing
  transition-transform duration-300
  hover:scale-105 hover:rotate-2 hover:shadow-glow-emerald
">
    <Lock className="h-8 w-8 text-emerald-400 mx-auto mb-3" />
    <h4 className="font-semibold text-emerald-400 mb-2">Ethical Hacking</h4>
    <p className="text-sm text-gray-400">Master penetration testing and ethical hacking techniques</p>
  </div>
 <div className="
  bg-emerald-600/10 backdrop-blur-sm border border-emerald-500/20 rounded-xl p-6 text-center
  origin-top transform-gpu will-change-[transform]
  animate-swing
  transition-transform duration-300
  hover:scale-105 hover:rotate-2 hover:shadow-glow-emerald
">
    <Search className="h-8 w-8 text-blue-400 mx-auto mb-3" />
    <h4 className="font-semibold text-blue-400 mb-2">Digital Forensics</h4>
    <p className="text-sm text-gray-400">Investigate cyber crimes and digital evidence analysis</p>
  </div>
  <div className="
  bg-emerald-600/10 backdrop-blur-sm border border-emerald-500/20 rounded-xl p-6 text-center
  origin-top transform-gpu will-change-[transform]
  animate-swing
  transition-transform duration-300
  hover:scale-105 hover:rotate-2 hover:shadow-glow-emerald
">
    <Wifi className="h-8 w-8 text-purple-400 mx-auto mb-3" />
    <h4 className="font-semibold text-purple-400 mb-2">Network Security</h4>
    <p className="text-sm text-gray-400">Secure networks and protect against cyber threats</p>
  </div>
  <div className="
  bg-emerald-600/10 backdrop-blur-sm border border-emerald-500/20 rounded-xl p-6 text-center
  origin-top transform-gpu will-change-[transform]
  animate-swing
  transition-transform duration-300
  hover:scale-105 hover:rotate-2 hover:shadow-glow-emerald
">
    <Trophy className="h-8 w-8 text-orange-400 mx-auto mb-3" />
    <h4 className="font-semibold text-orange-400 mb-2">Certifications</h4>
    <p className="text-sm text-gray-400">Industry-recognized cybersecurity certifications</p>
  </div>
</div>
      </div>
    </section>
  );
};

export default CybersecurityTraining;