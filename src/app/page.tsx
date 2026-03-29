'use client';

import { useState } from 'react';

const DELIVERABLE_TYPES = [
  'Strategy Document',
  'Operational Assessment',
  'Digital Transformation Roadmap',
  'Cost Optimization Study',
  'Market Entry Strategy',
  'Organization Design',
  'Technology Roadmap',
  'M&A Integration Plan',
  'Performance Improvement Plan',
  'Business Case / Investment Thesis',
];

const ENGAGEMENT_TYPES = [
  'Corporate Strategy',
  'Operations Excellence',
  'Digital / Technology',
  'Financial Advisory',
  'Organization & Change',
  'Market Entry & Growth',
  'M&A Due Diligence & Integration',
  'Risk & Compliance',
];

const TIMELINES = [
  '4 weeks or less',
  '4–8 weeks',
  '2–3 months',
  '3–6 months',
  '6–12 months',
  'Ongoing / Embedded',
];

export default function ConsultingDeliverablePage() {
  const [deliverableType, setDeliverableType] = useState(DELIVERABLE_TYPES[0]);
  const [engagementType, setEngagementType] = useState(ENGAGEMENT_TYPES[0]);
  const [clientIndustry, setClientIndustry] = useState('');
  const [problemStatement, setProblemStatement] = useState('');
  const [scope, setScope] = useState('');
  const [objectives, setObjectives] = useState('');
  const [timeline, setTimeline] = useState(TIMELINES[0]);
  const [stakeholders, setStakeholders] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!problemStatement.trim()) return;
    setLoading(true);
    setOutput('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ deliverableType, engagementType, clientIndustry, problemStatement, scope, objectives, timeline, stakeholders }),
      });
      const text = await res.text();
      setOutput(text);
    } catch {
      setOutput('Error generating consulting deliverable. Please try again.');
    }
    setLoading(false);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0f] to-[#1a1a2e] text-white">
      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="mb-10">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-purple-200 bg-clip-text text-transparent mb-2">
            💼 Consulting Deliverable Framework Generator
          </h1>
          <p className="text-gray-400 text-lg">
            Generate comprehensive consulting frameworks: strategies, roadmaps, assessments, and plans.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="bg-white/5 border border-white/10 rounded-xl p-5">
            <label className="block text-sm font-semibold text-purple-300 mb-2">Deliverable Type</label>
            <select
              value={deliverableType}
              onChange={e => setDeliverableType(e.target.value)}
              className="w-full bg-[#0a0a0f] border border-purple-500/30 rounded-lg px-3 py-2.5 text-white focus:outline-none focus:border-purple-500 text-sm"
            >
              {DELIVERABLE_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-xl p-5">
            <label className="block text-sm font-semibold text-purple-300 mb-2">Engagement Type</label>
            <select
              value={engagementType}
              onChange={e => setEngagementType(e.target.value)}
              className="w-full bg-[#0a0a0f] border border-purple-500/30 rounded-lg px-3 py-2.5 text-white focus:outline-none focus:border-purple-500 text-sm"
            >
              {ENGAGEMENT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-xl p-5">
            <label className="block text-sm font-semibold text-purple-300 mb-2">Engagement Timeline</label>
            <select
              value={timeline}
              onChange={e => setTimeline(e.target.value)}
              className="w-full bg-[#0a0a0f] border border-purple-500/30 rounded-lg px-3 py-2.5 text-white focus:outline-none focus:border-purple-500 text-sm"
            >
              {TIMELINES.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-xl p-5">
            <label className="block text-sm font-semibold text-purple-300 mb-2">
              Client Industry
            </label>
            <textarea
              value={clientIndustry}
              onChange={e => setClientIndustry(e.target.value)}
              placeholder="e.g., Global retail bank with $50B AUM..."
              rows={2}
              className="w-full bg-[#0a0a0f] border border-purple-500/30 rounded-lg px-3 py-2.5 text-white placeholder-gray-600 focus:outline-none focus:border-purple-500 text-sm resize-y"
            />
          </div>
        </div>

        <div className="space-y-4 mb-6">
          <div className="bg-white/5 border border-white/10 rounded-xl p-5">
            <label className="block text-sm font-semibold text-purple-300 mb-2">
              Problem Statement / Business Question <span className="text-red-400">*</span>
            </label>
            <textarea
              value={problemStatement}
              onChange={e => setProblemStatement(e.target.value)}
              placeholder="e.g., Client's digital banking adoption is 15% below industry benchmark despite $200M technology investment over 3 years. Customer satisfaction scores are declining. Leadership suspects the technology roadmap is misaligned with customer needs..."
              rows={4}
              className="w-full bg-[#0a0a0f] border border-purple-500/30 rounded-lg px-4 py-2.5 text-white placeholder-gray-600 focus:outline-none focus:border-purple-500 text-sm resize-y"
            />
          </div>

          <div className="bg-white/5 border border-white/10 rounded-xl p-5">
            <label className="block text-sm font-semibold text-purple-300 mb-2">
              Scope & Out-of-Scope
            </label>
            <textarea
              value={scope}
              onChange={e => setScope(e.target.value)}
              placeholder="In scope: Mobile and web banking platforms, customer journey mapping, technology vendor assessment. Out of scope: Branch operations, back-end core banking systems, third-party payment integrations..."
              rows={3}
              className="w-full bg-[#0a0a0f] border border-purple-500/30 rounded-lg px-4 py-2.5 text-white placeholder-gray-600 focus:outline-none focus:border-purple-500 text-sm resize-y"
            />
          </div>

          <div className="bg-white/5 border border-white/10 rounded-xl p-5">
            <label className="block text-sm font-semibold text-purple-300 mb-2">
              Objectives & Success Metrics
            </label>
            <textarea
              value={objectives}
              onChange={e => setObjectives(e.target.value)}
              placeholder="e.g., 1. Increase digital adoption rate by 20pp within 18 months. 2. Improve NPS from 32 to 50. 3. Reduce digital support call volume by 30%. 4. Deliver actionable technology roadmap by Week 8..."
              rows={3}
              className="w-full bg-[#0a0a0f] border border-purple-500/30 rounded-lg px-4 py-2.5 text-white placeholder-gray-600 focus:outline-none focus:border-purple-500 text-sm resize-y"
            />
          </div>

          <div className="bg-white/5 border border-white/10 rounded-xl p-5">
            <label className="block text-sm font-semibold text-purple-300 mb-2">
              Key Stakeholders
            </label>
            <textarea
              value={stakeholders}
              onChange={e => setStakeholders(e.target.value)}
              placeholder="e.g., Sponsor: Chief Digital Officer. Decision makers: CTO, Chief Customer Officer. Data owners: VP Engineering, Head of Product. End users: Customer experience team, branch managers..."
              rows={2}
              className="w-full bg-[#0a0a0f] border border-purple-500/30 rounded-lg px-4 py-2.5 text-white placeholder-gray-600 focus:outline-none focus:border-purple-500 text-sm resize-y"
            />
          </div>

          <button
            onClick={handleGenerate}
            disabled={loading || !problemStatement.trim()}
            className="w-full py-4 rounded-xl font-bold text-lg bg-gradient-to-r from-purple-600 to-purple-400 hover:from-purple-500 hover:to-purple-300 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-lg shadow-purple-900/30"
          >
            {loading ? '🔄 Generating Deliverable Framework...' : '💼 Generate Consulting Deliverable Framework'}
          </button>
        </div>

        {output && (
          <div className="bg-white/5 border border-white/10 rounded-xl overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
              <h2 className="font-bold text-purple-300">📋 Generated Consulting Framework</h2>
              <button
                onClick={handleCopy}
                className="px-4 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-sm font-semibold transition-colors"
              >
                {copied ? '✅ Copied!' : '📋 Copy'}
              </button>
            </div>
            <div className="p-6">
              <pre className="whitespace-pre-wrap text-gray-200 leading-relaxed text-sm">{output}</pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
