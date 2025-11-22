import React from 'react';
import { Globe, Zap, Layers } from 'lucide-react';

const Benefits: React.FC = () => {
  const benefits = [
    {
      icon: <Globe className="w-8 h-8 text-blue-600" />,
      title: "Global Access",
      description: "Read from anywhere in the world with no restrictions or paywalls."
    },
    {
      icon: <Zap className="w-8 h-8 text-amber-500" />,
      title: "Instant Downloads",
      description: "Get your favorite books in seconds in PDF, ePub, or Kindle formats."
    },
    {
      icon: <Layers className="w-8 h-8 text-purple-600" />,
      title: "Curated Collections",
      description: "Hand-picked lists of must-read classics and hidden gems."
    }
  ];

  return (
    <section id="benefits" className="py-20 px-6 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-200/20 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div key={index} className="glass p-8 rounded-3xl hover:-translate-y-2 transition-transform duration-300">
              <div className="w-16 h-16 bg-white/50 rounded-2xl flex items-center justify-center mb-6 shadow-inner">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">{benefit.title}</h3>
              <p className="text-slate-600 leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
