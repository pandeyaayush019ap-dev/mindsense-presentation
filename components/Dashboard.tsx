
import React, { useState, useEffect } from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area 
} from 'recharts';
import { analyzeMetrics } from '../services/geminiService';
import { IoTMetrics, WellnessReport, RiskLevel, HistoricalData } from '../types';

const Dashboard: React.FC = () => {
  const [metrics, setMetrics] = useState<IoTMetrics>({
    heartRateVariability: 65,
    sleepHours: 7.5,
    physicalActivity: 80,
    roomNoiseLevel: 35,
    lightExposure: 400,
    occupancyHours: 4
  });

  const [report, setReport] = useState<WellnessReport | null>(null);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState<HistoricalData[]>([]);

  // Simulate historical data generation
  useEffect(() => {
    const mockHistory = Array.from({ length: 7 }, (_, i) => ({
      time: `Day ${i + 1}`,
      hrv: Math.floor(Math.random() * (75 - 55) + 55),
      sleep: Math.floor(Math.random() * (9 - 5) + 5),
      activity: Math.floor(Math.random() * 100)
    }));
    setHistory(mockHistory);
  }, []);

  const runAnalysis = async () => {
    setLoading(true);
    const result = await analyzeMetrics(metrics);
    setReport(result);
    setLoading(false);
  };

  const updateMetric = (key: keyof IoTMetrics, val: number) => {
    setMetrics(prev => ({ ...prev, [key]: val }));
  };

  return (
    <div className="p-4 lg:p-8 max-w-7xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-800">Edge Monitoring Center</h2>
          <p className="text-slate-500">Live IoT Gateway: Non-intrusive student wellness data</p>
        </div>
        <button 
          onClick={runAnalysis}
          disabled={loading}
          className={`px-6 py-3 rounded-xl font-semibold transition-all flex items-center gap-2 ${
            loading ? 'bg-slate-300' : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg'
          }`}
        >
          {loading ? (
            <><i className="fas fa-circle-notch fa-spin"></i> Processing...</>
          ) : (
            <><i className="fas fa-brain"></i> Trigger AI Analysis</>
          )}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Metric Controls */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 space-y-6">
          <h3 className="font-bold text-lg flex items-center gap-2">
            <i className="fas fa-sliders-h text-indigo-500"></i> Simulated Sensors
          </h3>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-slate-600 flex justify-between">
                <span>HRV (ms)</span>
                <span className="text-indigo-600 font-bold">{metrics.heartRateVariability}</span>
              </label>
              <input 
                type="range" min="20" max="100" step="1" 
                value={metrics.heartRateVariability}
                onChange={(e) => updateMetric('heartRateVariability', parseInt(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-600 flex justify-between">
                <span>Sleep (Hrs)</span>
                <span className="text-indigo-600 font-bold">{metrics.sleepHours}</span>
              </label>
              <input 
                type="range" min="0" max="12" step="0.5" 
                value={metrics.sleepHours}
                onChange={(e) => updateMetric('sleepHours', parseFloat(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-600 flex justify-between">
                <span>Activity (%)</span>
                <span className="text-indigo-600 font-bold">{metrics.physicalActivity}</span>
              </label>
              <input 
                type="range" min="0" max="100" step="1" 
                value={metrics.physicalActivity}
                onChange={(e) => updateMetric('physicalActivity', parseInt(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-600 flex justify-between">
                <span>Room Occupancy (Hrs)</span>
                <span className="text-indigo-600 font-bold">{metrics.occupancyHours}</span>
              </label>
              <input 
                type="range" min="0" max="24" step="1" 
                value={metrics.occupancyHours}
                onChange={(e) => updateMetric('occupancyHours', parseInt(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
            </div>
          </div>
        </div>

        {/* Analytics Visualization */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
            <i className="fas fa-chart-line text-indigo-500"></i> Trend Analysis (Historical)
          </h3>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={history}>
                <defs>
                  <linearGradient id="colorHrv" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)'}}
                />
                <Area type="monotone" dataKey="hrv" stroke="#6366f1" fillOpacity={1} fill="url(#colorHrv)" name="HRV Trend" />
                <Area type="monotone" dataKey="sleep" stroke="#10b981" fillOpacity={0.1} name="Sleep Pattern" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Analysis Results */}
      {report && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className={`p-8 rounded-3xl border ${
            report.riskLevel === RiskLevel.LOW ? 'bg-emerald-50 border-emerald-100' :
            report.riskLevel === RiskLevel.MEDIUM ? 'bg-amber-50 border-amber-100' : 'bg-rose-50 border-rose-100'
          }`}>
            <div className="flex justify-between items-start mb-6">
              <div>
                <p className="text-slate-500 uppercase tracking-widest text-xs font-bold mb-1">Risk Assessment</p>
                <h3 className={`text-4xl font-black ${
                  report.riskLevel === RiskLevel.LOW ? 'text-emerald-700' :
                  report.riskLevel === RiskLevel.MEDIUM ? 'text-amber-700' : 'text-rose-700'
                }`}>
                  {report.riskLevel} Risk
                </h3>
              </div>
              <div className="text-4xl font-black opacity-30">#{report.score}</div>
            </div>
            <div className="space-y-4">
              {report.insights.map((insight, idx) => (
                <div key={idx} className="flex gap-3 items-start">
                  <i className="fas fa-check-circle mt-1 text-emerald-500"></i>
                  <p className="text-slate-700 text-sm">{insight}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-900 text-white p-8 rounded-3xl flex flex-col justify-between">
            <div>
              <p className="text-indigo-400 uppercase tracking-widest text-xs font-bold mb-4">Ethical Intervention</p>
              <h4 className="text-2xl font-bold mb-4">Wellness Nudge</h4>
              <p className="text-slate-300 text-lg leading-relaxed italic">
                "{report.recommendation}"
              </p>
            </div>
            <div className="mt-8 pt-6 border-t border-slate-800 flex items-center justify-between">
              <span className="text-xs text-slate-500">
                <i className="fas fa-shield-alt mr-2"></i> Private Edge-Only Alert
              </span>
              <button className="text-indigo-400 font-bold hover:text-indigo-300 transition-colors">
                Contact Counselor <i className="fas fa-arrow-right ml-2 text-xs"></i>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
