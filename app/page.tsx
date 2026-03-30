'use client';
import { useState } from 'react';

const CITIZENSHIPS = ['United States', 'United Kingdom', 'Canada', 'Australia', 'Germany', 'France', 'India', 'Brazil', 'South Africa', 'Netherlands', 'Sweden', 'Japan', 'Singapore', 'Mexico'];
const INCOME_RANGES = ['Under $30,000/year', '$30,000 - $60,000/year', '$60,000 - $100,000/year', 'Over $100,000/year'];
const WORK_TYPES = ['Software Engineering / Tech', 'Design / Creative', 'Marketing / Consulting', 'Writing / Content', 'E-commerce / Business', 'Teaching / Tutoring', 'Finance / Trading', 'Multiple / Mixed'];

export default function DigitalNomad() {
  const [citizenship, setCitizenship] = useState('');
  const [income, setIncome] = useState('');
  const [workType, setWorkType] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    if (!citizenship || !income) return;
    setLoading(true);
    setOutput('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `You are an expert on digital nomad visas, remote work laws, and international relocation. Generate a comprehensive digital nomad guide.

**Your Citizenship:** ${citizenship}
**Annual Income:** ${income}
**Type of Work:** ${workType || 'Remote work'}

Provide a detailed guide in markdown format:

## 🌍 Digital Nomad Visa Programs
Available visa programs for ${citizenship} citizens who want to work remotely abroad:
- Countries with nomad/digital wanderer visas (Portugal D8, Croatia, Estonia, Thailand Long-Term Resident, etc.)
- Eligibility requirements for each
- Application process and timeline
- Cost of each visa
- Duration and renewal options

## 💰 Tax Implications for Digital Nomads
Tax guidance for ${citizenship} remote workers:
- Tax residency rules and how to avoid double taxation
- Countries with tax exemptions for foreign income
- The "183-day rule" and how it works
- Tax havens vs. tax-compliant strategies
- ${citizenship} specific tax obligations for overseas earners

## 🏥 Healthcare & Insurance
Healthcare considerations for digital nomads:
- Countries with excellent affordable healthcare
- International health insurance recommendations
- Travel insurance vs. expat insurance
- How ${citizenship} healthcare works abroad

## 💻 Best Countries for ${workType || 'Remote Work'}
Top destinations ranked for your profile:
- Cost of living index
- Internet speed and reliability
- Coworking scene quality
- ${citizenship} embassy accessibility
- Community and networking opportunities

## 📋 Remote Work Infrastructure
Practical setup guide:
- Essential tools (VPN, banking, communication)
- Banking without a fixed address
- Managing ${citizenship}-based clients while abroad
- Time zone management strategies

## ⚠️ Legal Risks & How to Mitigate
Legal pitfalls for digital nomads from ${citizenship}:
- Working on tourist visas (legal risks)
- Client contracts and jurisdiction
- Currency and forex risks
- Data privacy across borders

Format with clear markdown headers, bullet points, tables, and emoji.`
        })
      });
      const data = await res.json();
      setOutput(data.output || 'No output generated.');
    } catch { setOutput('Error generating report. Please try again.'); }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <div className="text-5xl mb-3">🌴</div>
          <h1 className="text-3xl font-bold text-rose-400 mb-2">AI Digital Nomad & Remote Work Visa Guide</h1>
          <p className="text-gray-400">Find the best countries, visas, and tax strategies for remote workers</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gray-900/70 border border-gray-800 rounded-2xl p-6 space-y-5">
            <div>
              <label className="block text-sm text-gray-400 mb-1">Your Citizenship</label>
              <select value={citizenship} onChange={e => setCitizenship(e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-rose-500">
                <option value="">Select citizenship...</option>
                {CITIZENSHIPS.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Annual Remote Income</label>
              <select value={income} onChange={e => setIncome(e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-rose-500">
                <option value="">Select income range...</option>
                {INCOME_RANGES.map(i => <option key={i} value={i}>{i}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Type of Remote Work</label>
              <select value={workType} onChange={e => setWorkType(e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-rose-500">
                <option value="">Select work type...</option>
                {WORK_TYPES.map(w => <option key={w} value={w}>{w}</option>)}
              </select>
            </div>
            <button onClick={generate} disabled={loading || !citizenship || !income}
              className="w-full bg-rose-600 hover:bg-rose-500 disabled:bg-gray-700 disabled:text-gray-500 text-white font-semibold py-3 rounded-xl transition-colors">
              {loading ? '⏳ Generating...' : '🌴 Generate Nomad Guide'}
            </button>
          </div>
          <div className="bg-gray-900/70 border border-gray-800 rounded-2xl p-6">
            <h2 className="text-lg font-semibold text-rose-300 mb-4">📄 Nomad Guide</h2>
            {loading && <div className="flex items-center justify-center h-64 text-gray-400"><div className="text-center"><div className="animate-spin text-3xl mb-3">⚙️</div><p>Generating your guide...</p></div></div>}
            {!loading && !output && <div className="flex items-center justify-center h-64 text-gray-500"><p>Your digital nomad guide will appear here</p></div>}
            {output && <div className="prose prose-invert prose-sm max-w-none text-gray-200 whitespace-pre-wrap overflow-auto max-h-[600px]">{output}</div>}
          </div>
        </div>
      </div>
    </div>
  );
}
