import { useState, useEffect, useRef } from 'react';
import pango from '../assets/p1.avif';
import p2 from '../assets/p2.avif';
import p3 from '../assets/p3.avif';
import p4 from '../assets/p4.avif';

// Main App component containing all the logic and UI
export default function App() {
   const [currentPhone, setCurrentPhone] = useState(0);
  const [isPhoneVisible, setIsPhoneVisible] = useState(false);
  const sectionsRef = useRef<HTMLDivElement[]>([]);
const sectionContent = [
    {
      title: "AI-Powered Threat Detection",
      description: "Leverage machine learning to identify and neutralize cyber threats in real-time.",
       bgClass:
      "bg-gradient-to-br from-blue-500 via-indigo-600 to-purple-700",
      phoneImage: pango,
      phoneScale: "scale-100"
    },
    {
  title: "Predictive Security Analytics",
  description:
    "Forecast potential vulnerabilities and stay one step ahead of attacks with intelligent data analysis.",
  bgClass:
    "bg-gradient-to-tr from-green-300 via-lime-500 to-emerald-600", // brighter neon green blend
  phoneImage: p2,
  phoneScale: "scale-100",
},
{
  title: "Automated Compliance Audits",
  description:
    "Ensure regulatory adherence effortlessly with our AI-driven security and compliance platform.",
  bgClass: "bg-gradient-to-bl from-cyan-300 via-blue-500 to-indigo-700",
 // brighter metallic silver-to-dark look
  phoneImage: p3,
  phoneScale: "scale-100",
},

    {
      title: "Secure Digital Infrastructure",
      description: "Build a resilient and impenetrable foundation for your business with cutting-edge AI security.",
       bgClass:
      "bg-gradient-to-br from-purple-500 via-pink-600 to-red-700", // sharp neon gradient
      phoneImage: p4,
      phoneScale: "scale-100"
    },
  ];


  useEffect(() => {
    // Scroll event handler to update the current phone image
    const handleScroll = () => {
      const scrollY = window.scrollY + window.innerHeight / 2;
      let newPhoneIndex = 0;

      // Check if the scroll position is within the content sections to show the phone
      if (sectionsRef.current.length > 0) {
        const firstSection = sectionsRef.current[0];
        const lastSection = sectionsRef.current[sectionContent.length - 1];
        
        const isPastFirst = scrollY > firstSection.offsetTop + firstSection.offsetHeight / 2;
        const isBeforeLast = scrollY < lastSection.offsetTop + lastSection.offsetHeight;
        
        setIsPhoneVisible(isPastFirst && isBeforeLast);
      }

      for (let i = 0; i < sectionsRef.current.length; i++) {
        const section = sectionsRef.current[i];
        if (section) {
          const sectionTop = section.offsetTop;
          const sectionHeight = section.offsetHeight;
          if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            newPhoneIndex = i;
            break;
          }
        }
      }
      setCurrentPhone(newPhoneIndex);
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Section component to display content for each large phone
  const Section = ({ title, description, bgClass, sectionRef }: { title: string; description: string; bgClass: string; sectionRef: React.Ref<HTMLDivElement> }) => {
    <video
    autoPlay
    loop
    muted
    playsInline
    className="absolute inset-0 w-full h-full object-cover"
  >
    <source src="/src/assets/f.mp4" type="video/mp4" />
  </video>
    return (
      <div ref={sectionRef} className={`h-[100vh] flex flex-col justify-center items-center text-center text-white p-8 transition-colors duration-1000 ${bgClass}`}>
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight mb-4">{title}</h1>
        <p className="text-xl sm:text-2xl font-light max-w-2xl">{description}</p>
      </div>
    );
  };

// Floating phone component to display the phone
const PhoneViewer = ({ currentPhone }: { currentPhone: number }) => {
  const currentPhoneData = sectionContent[currentPhone];
  return (
    <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 pointer-events-none w-[85%] sm:w-[40%]">
      <div
        className="relative aspect-[16/9] rounded-2xl overflow-hidden shadow-2xl transition-transform duration-1000 mx-auto"
        style={{ transform: `scale(0.9)` }} // bigger than 0.8 but not full size
      >
        <img
          key={currentPhone}
          src={currentPhoneData.phoneImage}
          alt={`Phone displaying ${currentPhoneData.title}`}
          className="w-full h-full object-contain transition-opacity duration-1000 ease-in-out opacity-100 animate-fadeIn"
        />
      </div>
    </div>
  );
};


  
  // Tailwind CSS animation for fade in
  const tailwindAnimation = `
    @keyframes fadeIn {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    .animate-fadeIn {
      animation: fadeIn 0.5s ease-out;
    }
  `;

  return (
    <div className="min-h-screen font-sans text-white">
      {/* Load Tailwind CSS */}
      <script src="https://cdn.tailwindcss.com"></script>
      <style>{tailwindAnimation}</style>
      
      {/* Floating phone viewer */}
      {isPhoneVisible && <PhoneViewer currentPhone={currentPhone} />}

      {/* Main scrolling content sections */}
      {sectionContent.map((section, index) => (
        <Section
          key={index}
          title={section.title}
          description={section.description}
          bgClass={section.bgClass}
          sectionRef={el => { sectionsRef.current[index] = el as HTMLDivElement; }}
        />
      ))}
    </div>
  );
}