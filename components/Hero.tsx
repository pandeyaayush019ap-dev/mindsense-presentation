
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-20 pb-16 lg:pt-32 lg:pb-24 px-4 overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-indigo-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-emerald-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse delay-700"></div>

      <div className="max-w-7xl mx-auto text-center relative z-10">
        <div className="inline-block px-4 py-2 bg-indigo-50 border border-indigo-100 rounded-full text-indigo-600 font-bold text-sm mb-6 animate-bounce">
          Sparkathon 2024 Entry: Mental Wellness Revolution
        </div>
        <h1 className="text-5xl lg:text-7xl font-black text-slate-900 mb-6 tracking-tight">
          Mind<span className="text-indigo-600">Sense</span>
        </h1>
        <p className="text-2xl lg:text-3xl text-slate-600 font-medium mb-4">
          An Ethical IoT Framework for Early Stress Detection
        </p>
        <p className="text-xl text-slate-500 max-w-2xl mx-auto italic mb-10">
          "Detect early. Intervene ethically. Protect student potential."
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 max-w-5xl mx-auto">
          <div className="p-6 bg-white rounded-2xl shadow-sm border border-slate-100 text-left">
            <div className="w-12 h-12 bg-rose-100 text-rose-600 rounded-xl flex items-center justify-center mb-4 text-xl">
              <i className="fas fa-exclamation-triangle"></i>
            </div>
            <h3 className="font-bold text-lg mb-2">The Hidden Crisis</h3>
            <p className="text-slate-500 text-sm">1 in 3 students suffer from chronic stress or burnout. Most remain undetected due to stigma.</p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow-sm border border-slate-100 text-left">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mb-4 text-xl">
              <i className="fas fa-shield-alt"></i>
            </div>
            <h3 className="font-bold text-lg mb-2">Privacy First</h3>
            <p className="text-slate-500 text-sm">No audio/video surveillance. Focuses on physiological patterns, not personal content.</p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow-sm border border-slate-100 text-left">
            <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center mb-4 text-xl">
              <i className="fas fa-microchip"></i>
            </div>
            <h3 className="font-bold text-lg mb-2">Edge Intelligence</h3>
            <p className="text-slate-500 text-sm">Raw data processed locally. Only stress indicators reach the cloud for scoring.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
