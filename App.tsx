
import React, { useState } from 'react';
import Hero from './components/Hero';
import Dashboard from './components/Dashboard';
import { Architecture, Ethics, Impact } from './components/PresentationSections';

const App: React.FC = () => {
  const [view, setView] = useState<'landing' | 'demo'>('landing');

  return (
    <div className="min-h-screen font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-50 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setView('landing')}>
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
              <i className="fas fa-brain"></i>
            </div>
            <span className="font-black text-xl tracking-tighter">MindSense</span>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setView('landing')}
              className={`text-sm font-bold transition-colors ${view === 'landing' ? 'text-indigo-600' : 'text-slate-500 hover:text-slate-900'}`}
            >
              Framework
            </button>
            <button 
              onClick={() => setView('demo')}
              className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${
                view === 'demo' 
                  ? 'bg-indigo-600 text-white shadow-lg' 
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Live Demo
            </button>
          </div>
        </div>
      </nav>

      {/* View Controller */}
      <main className="pt-16">
        {view === 'landing' ? (
          <div className="animate-in fade-in duration-500">
            <Hero />
            <Architecture />
            <Ethics />
            <Impact />
            
            {/* CTA */}
            <section className="py-20 text-center">
              <h2 className="text-4xl font-bold mb-8">Ready to see it in action?</h2>
              <button 
                onClick={() => setView('demo')}
                className="px-10 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-2xl shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-1"
              >
                Launch IoT Simulator
              </button>
            </section>

            <footer className="py-12 bg-slate-950 text-slate-500 text-center text-sm border-t border-slate-900">
              <p className="mb-2">MindSense © 2024. Designed for the Sparkathon Competition.</p>
              <p>Harnessing empathetic intelligence to safeguard student mental health.</p>
            </footer>
          </div>
        ) : (
          <div className="animate-in fade-in zoom-in-95 duration-500">
            <Dashboard />
          </div>
        )}
      </main>

      {/* Floating Support Info */}
      <div className="fixed bottom-6 right-6 z-50">
        <a 
          href="#" 
          className="w-14 h-14 bg-slate-900 text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform group"
          title="Ethical Help"
        >
          <i className="fas fa-hands-helping group-hover:animate-bounce"></i>
        </a>
      </div>
    </div>
  );
};

export default App;
