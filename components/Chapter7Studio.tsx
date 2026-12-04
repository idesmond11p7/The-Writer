'use client';

import React, { useState } from 'react';
import {
  BookOpen,
  ShieldCheck,
  Sparkles,
  PenTool,
  Clock,
  Check,
  Copy,
  Send,
  Layers,
  CheckCircle2,
  Compass,
  Eye,
  AlertOctagon,
  Flame,
} from 'lucide-react';
import {
  CHAPTER_7_METADATA,
  CHAPTER_7_FULL_TEXT,
  CHAPTER_7_PASS2_TEXT,
  CHAPTER_7_SECTIONS,
} from '@/lib/chapter7Text';
import ScribbleHubCopyModal from './ScribbleHubCopyModal';

const CONTINUITY_LOCKS = [
  {
    label: 'Ch. 6 Seam & Held HB Pencil (Beat 1)',
    detail:
      'Opens on the brown wrapper folding back as Ira sets the held HB pencil down beside the other two and his sleeved eraser, keeping his hands quiet in his lap until \u201cBegin.\u201d',
  },
  {
    label: 'Airtight Question 24 Math (Beat 2)',
    detail:
      'Circle of radius R through the origin centered at (0, R) + upward parabola y = ax\u00b2 through the two upper vertices. Symmetry + y = \u00b1\u221a3x solves both area and curvature constant a = 2/R cleanly.',
  },
  {
    label: 'Glass Connector Geometry & Placard (Beats 2–3)',
    detail:
      'Proctor instructs examinees to bring blue desk placards to the East Wing; Ira pockets 1044 and holds his white admission slip. Exterior campus glass + rail sit on the left flank while sealed frosted FeliCa doors line the right wall.',
  },
  {
    label: 'Room 204 Occlusion, Q39 Physics & Desk 38 (Beat 4)',
    detail:
      'Dim lab bays and stacked monitors are glimpsed through a hallway doorway glass inset BEFORE Room 204 (frosted glass stays opaque). Q39 uses steady-state \u0394T = P / (\u1e41\u00b7c) with unit-conversion catch; Desk 38 freezes his right hand on \u201cthe last unit.\u201d',
  },
  {
    label: 'Minami-Chofu JR Fare & Decompression (Beat 5)',
    detail:
      'Unbothered bakery clerk (160-yen curry bun), park wall decompression watching Soma students, explicit JR paper-fare purchase at Minami-Chofu before feeding the mechanical slot beside Suica commuters, and graphite palm smudge.',
  },
  {
    label: 'Exact Chapter 8 Handoff Lock (Beat 6)',
    detail:
      'Pale kitchen counter light left ON, washing graphite & brief mirror tie, blue 1044 placard directly atop the brown envelope/papers, and dented aluminum kettle freshly lit and still heating—ending cleanly on the quiet hum of the water.',
  },
];

export default function Chapter7Studio() {
  const [activeTab, setActiveTab] = useState<'manuscript' | 'audit'>('manuscript');
  const [passFilter, setPassFilter] = useState<'all' | 'pass1' | 'pass2'>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isScribbleHubModalOpen, setIsScribbleHubModalOpen] = useState<boolean>(false);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const visibleSections = CHAPTER_7_SECTIONS.filter((sec) => {
    if (passFilter === 'pass1') return sec.pass === 1;
    if (passFilter === 'pass2') return sec.pass === 2;
    return true;
  });

  return (
    <div className="flex-1 overflow-y-auto bg-[#09090b] text-stone-200">
      <div className="max-w-7xl mx-auto p-6 lg:p-10 space-y-8">
        {/* Master Header Card */}
        <div className="border border-sky-500/35 bg-gradient-to-br from-[#0b131c] via-[#0e1116] to-[#0a0a0f] rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 text-xs font-mono uppercase tracking-widest text-sky-400">
              <PenTool className="w-4 h-4" />
              <span>Chapter 7 · The Examination (Complete · Beats 1–6)</span>
            </div>
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              <span className="px-2.5 py-1 rounded-md bg-sky-950/60 border border-sky-800/60 text-sky-300 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                <span>Early March 2005 · 9:00 AM – ~5:35 PM</span>
              </span>
              <span className="px-2.5 py-1 rounded-md bg-emerald-950/60 border border-emerald-800/60 text-emerald-300 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Ch. 6 &amp; Ch. 8 Seams Locked</span>
              </span>
              <button
                onClick={() => setIsScribbleHubModalOpen(true)}
                className="px-3.5 py-1.5 rounded-md bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold flex items-center gap-1.5 shadow-md shadow-amber-500/20 transition-all cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Copy for Scribble Hub</span>
              </button>
            </div>
          </div>

          <div className="space-y-2.5 max-w-4xl">
            <h1 className="text-2xl sm:text-3xl font-serif text-stone-100 tracking-tight">
              Chapter 7 — The Examination (Complete Manuscript)
            </h1>
            <p className="text-sm text-stone-300 leading-relaxed font-sans">
              Full Soma Academy examination day: Room 301 Language &amp; borrowed-fluency audit (Beat 1), Mathematics Question 24 symmetry pivot (Beat 2), the 4&deg;C courtyard &amp; glass connector shift (Beat 3), East Wing Science &amp; Applicant 1038&apos;s margin tick (Beat 4), downhill bakery decompression &amp; 2005 Suica commute (Beat 5), and the dusk apartment handoff straight into Chapter 8 (Beat 6).
            </p>
          </div>

          {/* Subtabs */}
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-stone-800/80 font-mono text-xs">
            <button
              onClick={() => setActiveTab('manuscript')}
              className={`px-3.5 py-1.5 rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'manuscript'
                  ? 'bg-sky-400 text-stone-950 font-bold shadow-md shadow-sky-500/20'
                  : 'bg-stone-900 hover:bg-stone-800 text-stone-300 border border-stone-800'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>
                Complete Manuscript ({CHAPTER_7_METADATA.wordCount.toLocaleString()} words · Beats 1–6)
              </span>
            </button>
            <button
              onClick={() => setActiveTab('audit')}
              className={`px-3.5 py-1.5 rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'audit'
                  ? 'bg-amber-400 text-stone-950 font-bold shadow-md shadow-amber-500/20'
                  : 'bg-stone-900 hover:bg-stone-800 text-stone-300 border border-stone-800'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Continuity Locks &amp; Ch. 8 Seam Audit</span>
            </button>
          </div>
        </div>

        {/* TAB 1: COMPLETE MANUSCRIPT */}
        {activeTab === 'manuscript' && (
          <div className="space-y-6">
            <div className="p-6 rounded-2xl border border-amber-500/35 bg-gradient-to-br from-[#17130b] via-[#101015] to-[#0a0a0f] space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-800/80 pb-4">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="px-2.5 py-0.5 rounded text-xs font-mono font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Complete · Beats 1–6</span>
                    </span>
                    <span className="px-2 py-0.5 rounded text-[11px] font-mono font-semibold bg-stone-900 text-stone-300 border border-stone-800">
                      Author: {CHAPTER_7_METADATA.author}
                    </span>
                    <h2 className="text-xl sm:text-2xl font-serif text-stone-100">
                      {CHAPTER_7_METADATA.title}
                    </h2>
                  </div>
                  <p className="text-xs text-stone-400 font-mono">
                    {CHAPTER_7_METADATA.wordCount.toLocaleString()} words total (Pass 1: {CHAPTER_7_METADATA.pass1WordCount.toLocaleString()} · Pass 2: {CHAPTER_7_METADATA.pass2WordCount.toLocaleString()}) · {CHAPTER_7_METADATA.readingTime}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => setIsScribbleHubModalOpen(true)}
                    className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs font-mono transition-colors flex items-center gap-2 shadow-md shadow-amber-500/20 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Copy for Scribble Hub</span>
                  </button>
                  <button
                    onClick={() => handleCopy('ch7_pass2_text', CHAPTER_7_PASS2_TEXT)}
                    className="px-3.5 py-2 rounded-lg bg-sky-950/70 hover:bg-sky-900/70 border border-sky-800/70 text-sky-200 text-xs font-mono transition-colors flex items-center gap-2 cursor-pointer"
                  >
                    {copiedId === 'ch7_pass2_text' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400">Copied Pass 2</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Pass 2 (Beats 4–6)</span>
                      </>
                    )}
                  </button>
                  <button
                    onClick={() => handleCopy('ch7_full_text', CHAPTER_7_FULL_TEXT)}
                    className="px-3.5 py-2 rounded-lg bg-stone-900 hover:bg-stone-800 border border-stone-800 text-stone-300 text-xs font-mono transition-colors flex items-center gap-2 cursor-pointer"
                  >
                    {copiedId === 'ch7_full_text' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400">Copied Full Ch. 7</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Full Chapter 7</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-sky-950/30 border border-sky-800/50 flex items-center gap-2.5 text-xs font-mono text-sky-200">
                <Sparkles className="w-4 h-4 text-sky-400 flex-shrink-0" />
                <span>
                  <strong>Complete Soma Revision Verified:</strong> Stitches Pass 1 (Beats 1–3) and Pass 2 (Beats 4–6) with 0 chained &ldquo;-ing&rdquo; openers, 0 negation pivots, and an exact opening-line handoff into Chapter 8 (kettle heating, pale kitchen light ON, blue 1044 placard atop the brown envelope).
                </span>
              </div>

              {/* Pass Filter + Jump Links */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono">
                  <span className="text-stone-500 text-[11px] uppercase mr-1">View:</span>
                  {(
                    [
                      { id: 'all', label: 'All Beats (1–6)' },
                      { id: 'pass1', label: 'Pass 1 (Beats 1–3)' },
                      { id: 'pass2', label: 'Pass 2 (Beats 4–6)' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => setPassFilter(opt.id)}
                      className={`px-2.5 py-1 rounded text-[11px] transition-colors cursor-pointer ${
                        passFilter === opt.id
                          ? 'bg-sky-500/25 border border-sky-400/60 text-sky-200 font-semibold'
                          : 'bg-stone-900/80 hover:bg-stone-800 border border-stone-800 text-stone-400'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono">
                  <span className="text-stone-500 text-[11px] uppercase mr-1">Jump:</span>
                  {visibleSections.map((sec) => (
                    <a
                      key={sec.partNumber}
                      href={`#ch7-beat-${sec.partNumber}`}
                      className="px-2 py-1 rounded bg-stone-900/80 hover:bg-stone-800 border border-stone-800 text-stone-300 text-[11px] transition-colors"
                    >
                      B{sec.partNumber}: {sec.title.split(':')[1]?.split('(')[0]?.trim() || `Beat ${sec.partNumber}`}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Prose Container */}
            <div className="space-y-8 bg-[#0c0d11] p-6 sm:p-10 rounded-2xl border border-stone-800 font-serif text-base sm:text-[17px] leading-relaxed text-stone-200">
              {visibleSections.map((sec) => (
                <article
                  key={sec.partNumber}
                  id={`ch7-beat-${sec.partNumber}`}
                  className="space-y-4 pt-6 first:pt-0 border-t first:border-t-0 border-stone-800/80"
                >
                  <div className="space-y-1 font-sans border-b border-stone-800/50 pb-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                      <div className="flex items-center gap-2">
                        <span
                          className={`px-1.5 py-0.5 rounded text-[10px] font-bold uppercase ${
                            sec.pass === 1
                              ? 'bg-sky-500/15 text-sky-300 border border-sky-500/30'
                              : 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                          }`}
                        >
                          Pass {sec.pass}
                        </span>
                        <span className="text-sky-400 font-bold uppercase tracking-wider">
                          {sec.title}
                        </span>
                      </div>
                      <span className="text-stone-500">
                        {sec.wordCount.toLocaleString()} words · {sec.eventAnchors}
                      </span>
                    </div>
                    <p className="text-xs text-stone-400">{sec.subtitle}</p>
                  </div>

                  <div className="space-y-4 pt-2">
                    {sec.text.split('\n\n').map((para, pIdx) =>
                      para.trim() === '***' ? (
                        <div
                          key={pIdx}
                          className="py-2 text-center font-mono text-xs tracking-[0.5em] text-stone-600 select-none"
                        >
                          * * *
                        </div>
                      ) : (
                        <p key={pIdx} className="leading-relaxed">
                          {para}
                        </p>
                      )
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: CONTINUITY LOCKS & PROSE AUDIT */}
        {activeTab === 'audit' && (
          <div className="space-y-6">
            <div className="p-6 rounded-2xl border border-stone-800 bg-[#0d0e13] space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-800 pb-3">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-400">
                  <AlertOctagon className="w-4 h-4" />
                  <span>Complete Chapter 7 Continuity &amp; Prose Verification</span>
                </div>
                <span className="text-xs font-mono text-emerald-400">
                  9:00 AM Language &rarr; 1:20 PM East Wing &rarr; ~5:35 PM Ch. 8 Seam
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {CONTINUITY_LOCKS.map((chk) => (
                  <div
                    key={chk.label}
                    className="p-4 rounded-xl bg-stone-950/70 border border-stone-800/80 space-y-1.5"
                  >
                    <div className="flex items-center gap-2 text-xs font-mono font-semibold text-sky-300">
                      <Eye className="w-3.5 h-3.5 flex-shrink-0" />
                      <span>{chk.label}</span>
                    </div>
                    <p className="text-xs text-stone-300 leading-relaxed font-sans">
                      {chk.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-5 rounded-2xl border border-emerald-500/30 bg-emerald-950/15 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-300">
                <Flame className="w-4 h-4" />
                <span>Chapter 8 Opening Handoff Checklist (4/4 Locked)</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono text-stone-300">
                <div className="px-3 py-2 rounded-lg bg-stone-950/70 border border-stone-800/80">
                  1. Pale kitchen counter light left ON
                </div>
                <div className="px-3 py-2 rounded-lg bg-stone-950/70 border border-stone-800/80">
                  2. Dented aluminum kettle heating over gas flame (not boiled)
                </div>
                <div className="px-3 py-2 rounded-lg bg-stone-950/70 border border-stone-800/80">
                  3. Blue &ldquo;1044&rdquo; placard directly on top of brown envelope
                </div>
                <div className="px-3 py-2 rounded-lg bg-stone-950/70 border border-stone-800/80">
                  4. Seated beside low table, ending on the quiet hum of the water
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-stone-950/70 border border-stone-800 flex items-center gap-2.5 text-xs font-mono text-stone-400">
              <Compass className="w-4 h-4 text-sky-400 flex-shrink-0" />
              <span>
                Synced directly into <strong>Chapter &amp; Draft Studio</strong> and <strong>Investigation &amp; Search</strong> via <code className="text-stone-300">data/ledger-chapters.json</code> (<code className="text-sky-300">soma07completev2</code>).
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Scribble Hub Publishing Modal */}
      <ScribbleHubCopyModal
        isOpen={isScribbleHubModalOpen}
        onClose={() => setIsScribbleHubModalOpen(false)}
        title={CHAPTER_7_METADATA.title}
        chapterNumber={7}
        content={CHAPTER_7_FULL_TEXT}
      />
    </div>
  );
}
