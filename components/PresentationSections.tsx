
import React from 'react';

export const Architecture: React.FC = () => (
  <section className="py-20 bg-slate-900 text-white">
    <div className="max-w-7xl mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold mb-4">System Architecture</h2>
        <p className="text-slate-400">How IoT + AI create empathetic intelligence</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {[
          { icon: 'fa-wearable-ring', title: 'Data Collection', text: 'Wearables (HRV, Sleep, Activity) + Hostel Sensors (Light, Noise).' },
          { icon: 'fa-server', title: 'Edge Processing', text: 'Local IoT Gateway processes raw signals. Minimizes data misuse risk.' },
          { icon: 'fa-brain', title: 'AI Stress Scoring', text: 'Trend-based ML model generates High/Medium/Low risk scores.' },
          { icon: 'fa-hand-holding-heart', title: 'Smart Intervention', text: 'Self-care tips, wellness nudges, or counselor alerts.' }
        ].map((item, i) => (
          <div key={i} className="relative group p-6 border border-slate-800 rounded-2xl hover:border-indigo-500 transition-all">
            <div className="text-3xl text-indigo-400 mb-4"><i className={`fas ${item.icon}`}></i></div>
            <h3 className="text-xl font-bold mb-2">{item.title}</h3>
            <p className="text-slate-400 text-sm">{item.text}</p>
            {i < 3 && <div className="hidden md:block absolute -right-4 top-1/2 translate-x-1/2 -translate-y-1/2 z-10 text-slate-700 text-2xl"><i className="fas fa-chevron-right"></i></div>}
          </div>
        ))}
      </div>
    </div>
  </section>
);

export const Ethics: React.FC = () => (
  <section className="py-20 bg-white">
    <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
      <div>
        <h2 className="text-4xl font-bold text-slate-900 mb-6">The Ethical Foundation</h2>
        <p className="text-lg text-slate-600 mb-8 leading-relaxed">
          MindSense is built on the belief that mental health data belongs to the student. 
          Our system is designed to be a supportive companion, not a digital prison.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {[
            { label: 'Zero Surveillance', desc: 'No audio, video, or chat logs.' },
            { label: 'Full Consent', desc: 'Opt-in/Opt-out at any time.' },
            { label: 'Human-in-the-loop', desc: 'AI suggests, experts decide.' },
            { label: 'Anonymization', desc: 'Identity-masked risk pooling.' }
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-4">
              <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-lg flex items-center justify-center shrink-0">
                <i className="fas fa-shield-alt"></i>
              </div>
              <div>
                <h4 className="font-bold text-slate-900">{item.label}</h4>
                <p className="text-sm text-slate-500">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="relative">
        <div className="bg-indigo-600 rounded-[3rem] p-10 text-white shadow-2xl overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10 text-9xl"><i className="fas fa-lock"></i></div>
          <h3 className="text-2xl font-bold mb-4">"Technology assists — it does not diagnose."</h3>
          <p className="text-indigo-100 text-lg">
            By shifting the focus from 'personal content' to 'behavioral patterns', we eliminate the fear of judgement while maintaining effective monitoring.
          </p>
          <div className="mt-8 pt-8 border-t border-indigo-500/30 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-indigo-400 flex items-center justify-center text-xl">
              <i className="fas fa-user-shield"></i>
            </div>
            <div>
              <p className="font-bold">Privacy Protocol v2.1</p>
              <p className="text-xs text-indigo-200 uppercase tracking-widest">Active & Validated</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export const Impact: React.FC = () => (
  <section className="py-20 bg-slate-50">
    <div className="max-w-7xl mx-auto px-4">
      <h2 className="text-3xl font-bold text-center mb-12">Universal Scalability & Impact</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { title: 'For Students', icon: 'fa-user-graduate', color: 'text-indigo-600', points: ['Early mental health support', 'Reduced anxiety', 'Zero stigma system'] },
          { title: 'For Institutions', icon: 'fa-university', color: 'text-emerald-600', points: ['Lower dropout rates', 'Data-driven wellness', 'Safer campuses'] },
          { title: 'For Society', icon: 'fa-globe', color: 'text-rose-600', points: ['Prevention > Cure', 'Mental health normalization', 'Scalable national model'] }
        ].map((item, i) => (
          <div key={i} className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-md transition-shadow">
            <div className={`text-4xl mb-6 ${item.color}`}><i className={`fas ${item.icon}`}></i></div>
            <h3 className="text-xl font-bold mb-4">{item.title}</h3>
            <ul className="space-y-3">
              {item.points.map((p, j) => (
                <li key={j} className="text-slate-600 flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-300"></span> {p}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);
