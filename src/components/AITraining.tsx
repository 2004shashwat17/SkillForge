import React from 'react';
import { Brain, Star, Users, Clock, Trophy, ExternalLink } from 'lucide-react';
import TrainingCard from './TrainingCard';

const AITraining: React.FC = () => {
  const aiTrainingData = [
    {
      name: "Besant Technologies",
      title: "Artificial Intelligence Course",
      description:
        "Besant Technologies provides one of the most practical AI courses in Delhi NCR. The curriculum covers deep learning, machine learning, and neural networks while emphasizing hands-on projects. Their trainers are industry professionals with years of AI domain expertise, and students get exposure to real-world case studies for better job readiness.",
      features: [
        "Deep Learning",
        "Machine Learning",
        "Neural Networks",
        "Real Projects",
      ],
      price: "₹45,000 - ₹75,000",
      duration: "6-8 months",
      rating: 4.8,
      website: "https://www.besanttechnologies.com",
      highlight: "Most Popular",
    },
    {
      name: "AnalytixLabs",
      title: "Applied AI Course",
      description:
        "AnalytixLabs, in collaboration with E&ICT Academy (IIT Guwahati), offers a top-tier Applied AI course. It focuses on practical AI implementation across industries like finance, healthcare, and retail. Students benefit from dual certification, strong placement support, and mentorship from IIT faculty and industry experts.",
      features: [
        "IIT Collaboration",
        "Dual Certification",
        "Placement Guarantee",
        "Applied AI",
      ],
      price: "₹80,000 - ₹1,20,000",
      duration: "9-12 months",
      rating: 4.9,
      website: "https://www.analytixlabs.com",
      highlight: "IIT Certified",
    },
    {
      name: "Great Learning",
      title: "AI Program Delhi NCR",
      description:
        "Great Learning’s AI program is ideal for working professionals. It combines hybrid learning (online + offline) with live projects, mentorship sessions, and career support. The program is backed by industry leaders and offers globally recognized certifications, making it a strong choice for career transition into AI.",
      features: [
        "Live Projects",
        "Mentorship",
        "Career Support",
        "Industry Recognition",
      ],
      price: "₹70,000 - ₹1,00,000",
      duration: "8-10 months",
      rating: 4.7,
      website: "https://www.greatlearning.in",
      highlight: "Industry Leaders",
    },
    {
      name: "DUCAT",
      title: "Artificial Intelligence Training",
      description:
        "DUCAT is known for providing budget-friendly yet highly practical AI training. Their course focuses on machine learning, NLP, and deep learning, combined with hands-on lab sessions. The program is designed for freshers and students who want to quickly build AI skills with real-world tools and technologies.",
      features: ["ML Modules", "Deep Learning", "NLP", "Lab Sessions"],
      price: "₹35,000 - ₹60,000",
      duration: "4-6 months",
      rating: 4.6,
      website: "https://www.ducatindia.com/artificial-intelligence-training-in-delhi?utm_source=chatgpt.com",
      highlight: "Budget Friendly",
    },
    {
      name: "TechStack Academy",
      title: "Artificial Intelligence Course",
      description:
        "TechStack Academy delivers one of the most flexible AI training programs in Delhi NCR. With an included 3-month internship, small batch sizes, and personalized mentorship, students gain both theoretical knowledge and industry experience. Placement assistance ensures job opportunities right after course completion.",
      features: [
        "3-Month Internship",
        "Small Batches",
        "Placement Assistance",
        "Personalized Learning",
      ],
      price: "₹35,000 - ₹1,50,000",
      duration: "6-9 months",
      rating: 4.8,
      website: "https://www.techstack-academy.com",
      highlight: "Internship Included",
    },
    {
      name: "UpGrad",
      title: "AI & ML Course",
      description:
        "UpGrad offers a premium AI and ML executive program targeted at professionals aiming for leadership roles. It includes live sessions, mentorship, industry capstone projects, and networking opportunities. The program is backed by top universities and guarantees exposure to cutting-edge AI tools and frameworks.",
      features: [
        "Executive Level",
        "Live Sessions",
        "Capstone Projects",
        "Career Advancement",
      ],
      price: "₹80,000 - ₹1,20,000",
      duration: "10-12 months",
      rating: 4.7,
      website: "https://www.upgrad.com",
      highlight: "Executive Program",
    },
  ];

  return (
    <section id="ai-training" className="relative py-20 bg-gradient-to-b from-slate-900 to-slate-800">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-blue-600/20 backdrop-blur-sm border border-blue-500/30 rounded-full px-4 py-2 mb-6">
            <Brain className="h-5 w-5 text-blue-400" />
            <span className="text-sm font-medium text-blue-200">Artificial Intelligence</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              AI Training Excellence
            </span>
          </h2>
          
          <div className="overflow-hidden whitespace-nowrap">
  <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed inline-block animate-marquee">
    Master artificial intelligence with Delhi NCR's most prestigious training institutes. 
    From machine learning fundamentals to advanced neural networks.
  </p>
</div>

        </div>

        {/* Training Cards Grid */}
        <div className="
  bg-emerald-600/10 backdrop-blur-sm border border-emerald-500/20 rounded-xl p-6 text-center
  origin-top transform-gpu will-change-[transform]
  animate-swing
  transition-transform duration-300
  hover:scale-105 hover:rotate-2 hover:shadow-glow-emerald
">
          {aiTrainingData.map((training, index) => (
            <TrainingCard 
              key={index}
              training={training}
              type="ai"
              delay={index * 0.1}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-blue-600/10 to-purple-600/10 backdrop-blur-sm border border-blue-500/20 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-blue-400 mb-4">Ready to Start Your AI Journey?</h3>
            <p className="text-gray-400 mb-6">Join thousands of professionals who've transformed their careers with AI expertise.</p>
            <button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105">
              Compare All AI Courses
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AITraining;