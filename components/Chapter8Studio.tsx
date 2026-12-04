'use client';

import React, { useState } from 'react';
import {
  BookOpen,
  ShieldCheck,
  Sparkles,
  Coffee,
  Clock,
  Check,
  Copy,
  Send,
  Layers,
  CheckCircle2,
  Compass,
  Eye,
  AlertOctagon,
  Lamp,
} from 'lucide-react';
import {
  CHAPTER_8_METADATA,
  CHAPTER_8_FULL_TEXT,
  CHAPTER_8_PASS2_TEXT,
  CHAPTER_8_SECTIONS,
} from '@/lib/chapter8Text';
import ScribbleHubCopyModal from './ScribbleHubCopyModal';

const CONTINUITY_LOCKS = [
  {
    label: 'Ch. 7 Pickup & Behavioral Contradictions (Scene 1)',
    detail:
      'Opens on the dented kettle boiling under harsh kitchen white beside 1044 and the Overseas Transfer dossier. Ira pours steaming tea then leaves it untouched, pockets his dead silver Panasonic, skips gloves/toggles, and leaves the fluorescent tube burning.',
  },
  {
    label: 'Optical Cut & Sodium Bitumen Physics (Scene 2)',
    detail:
      'Cuts directly from flat kitchen white to amber-orange sodium light with zero footstep/door choreography. Dark foliage and compacts collapse into matte charcoal; damp bitumen turns from dry stone underfoot into bruised amber-and-crimson mirror bands ahead.',
  },
  {
    label: 'Tungsten Pendants, Light-Carved Locals & False Win (Scene 3)',
    detail:
      'Siphon-lit Counter Woman, sconce-rimmed Silent Regular behind his broadsheet, 40-second menu stall, steady water-glass hands vs. racing threat script, and clipped house blend + thick toast order before the brass bell rattles.',
  },
  {
    label: 'Lighting-Carved Youths & Predictive Crash (Scene 4)',
    detail:
      'Youth 1 (ash-brown waxed hair, dark roots, open blouson, wallet chain, Mild Seven, flip phone) & Youth 2 (glossy dark track jacket, sleeve stripes, ball-chain, low mesh cap). Flat \u201cNo.\u201d surrenders isolation; Ira\u2019s unblinking stall is misread as cool nerve.',
  },
  {
    label: '4-Step Zero-Threat Micro-Concession Trap (Scene 4)',
    detail:
      'Uninvited elbow & aisle-narrowing mass \u2192 \u201csteady head\u201d ego-hook \u2192 casual two-block station walk pull \u2192 Ira settles his own plastic bill slip at the register while Youth 2 holds the frosted glass door open half a beat early without a single threat.',
  },
  {
    label: 'Exact Same-Night Chapter 9 Handoff (~8:05 PM)',
    detail:
      'Optical cut back into 4\u00b0C orange sodium glare: Youth 1\u2019s bleached hair collapses instantly into dull burnt-orange straw half a step ahead, Youth 2 falls half a pace off Ira\u2019s right shoulder, closing cleanly on \u201cTwo blocks. Keep it quiet. Peel off at the main intersection.\u201d',
  },
];

export default function Chapter8Studio() {
  const [activeTab, setActiveTab] = useState<'manuscript' | 'audit'>('manuscript');
  const [passFilter, setPassFilter] = useState<'all' | 'pass1' | 'pass2'>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isScribbleHubModalOpen, setIsScribbleHubModalOpen] = useState<boolean>(false);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const visibleSections = CHAPTER_8_SECTIONS.filter((sec) => {
    if (passFilter === 'pass1') return sec.pass === 1;
    if (passFilter === 'pass2') return sec.pass === 2;
    return true;
  });

  return (
    <div className="flex-1 overflow-y-auto bg-[#09090b] text-stone-200">
      <div className="max-w-7xl mx-auto p-6 lg:p-10 space-y-8">
        {/* Master Header Card */}
        <div className="border border-amber-500/35 bg-gradient-to-br from-[#19120a] via-[#121012] to-[#0a0a0f] rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 text-xs font-mono uppercase tracking-widest text-amber-400">
              <Coffee className="w-4 h-4" />
              <span>Chapter 8 · The Architecture of Waiting (Complete · Scenes 1–4)</span>
            </div>
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              <span className="px-2.5 py-1 rounded-md bg-amber-950/60 border border-amber-800/60 text-amber-300 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                <span>Early March 2005 · 5:35 PM – 8:05 PM</span>
              </span>
              <span className="px-2.5 py-1 rounded-md bg-emerald-950/60 border border-emerald-800/60 text-emerald-300 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Ch. 7 &amp; Ch. 9 Seams Locked</span>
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
              Chapter 8 — The Architecture of Waiting (Live Draft)
            </h1>
            <p className="text-sm text-stone-300 leading-relaxed font-sans">
              Rewritten from the ear first under the Five Core Laws of Living Prose: bare nouns, selective perception, zero self-narration, live real-time booth friction without time-skips, and quiet 2005 canon gravity leading straight onto the cold street toward the crossing.
            </p>
          </div>

          {/* Subtabs */}
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-stone-800/80 font-mono text-xs">
            <button
              onClick={() => setActiveTab('manuscript')}
              className={`px-3.5 py-1.5 rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'manuscript'
                  ? 'bg-amber-400 text-stone-950 font-bold shadow-md shadow-amber-500/20'
                  : 'bg-stone-900 hover:bg-stone-800 text-stone-300 border border-stone-800'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>
                Complete Manuscript ({CHAPTER_8_METADATA.wordCount.toLocaleString()} words · Scenes 1–4)
              </span>
            </button>
            <button
              onClick={() => setActiveTab('audit')}
              className={`px-3.5 py-1.5 rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'audit'
                  ? 'bg-sky-400 text-stone-950 font-bold shadow-md shadow-sky-500/20'
                  : 'bg-stone-900 hover:bg-stone-800 text-stone-300 border border-stone-800'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Light Zones &amp; Ch. 9 Handoff Audit</span>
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
                      <span>Complete · Scenes 1–4</span>
                    </span>
                    <span className="px-2 py-0.5 rounded text-[11px] font-mono font-semibold bg-stone-900 text-stone-300 border border-stone-800">
                      Author: {CHAPTER_8_METADATA.author}
                    </span>
                    <h2 className="text-xl sm:text-2xl font-serif text-stone-100">
                      {CHAPTER_8_METADATA.title}
                    </h2>
                  </div>
                  <p className="text-xs text-stone-400 font-mono">
                    {CHAPTER_8_METADATA.wordCount.toLocaleString()} words total (Pass 1: {CHAPTER_8_METADATA.pass1WordCount.toLocaleString()} · Pass 2: {CHAPTER_8_METADATA.pass2WordCount.toLocaleString()}) · {CHAPTER_8_METADATA.readingTime}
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
                    onClick={() => handleCopy('ch8_pass2_text', CHAPTER_8_PASS2_TEXT)}
                    className="px-3.5 py-2 rounded-lg bg-amber-950/70 hover:bg-amber-900/70 border border-amber-800/70 text-amber-200 text-xs font-mono transition-colors flex items-center gap-2 cursor-pointer"
                  >
                    {copiedId === 'ch8_pass2_text' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400">Copied Pass 2</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Pass 2 (Scene 4)</span>
                      </>
                    )}
                  </button>
                  <button
                    onClick={() => handleCopy('ch8_full_text', CHAPTER_8_FULL_TEXT)}
                    className="px-3.5 py-2 rounded-lg bg-stone-900 hover:bg-stone-800 border border-stone-800 text-stone-300 text-xs font-mono transition-colors flex items-center gap-2 cursor-pointer"
                  >
                    {copiedId === 'ch8_full_text' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400">Copied Full Ch. 8</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Full Chapter 8</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-amber-950/30 border border-amber-800/50 flex items-center gap-2.5 text-xs font-mono text-amber-200">
                <Sparkles className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>
                  <strong>Ear-First Live Draft Synced:</strong> 2,912 words in unbroken real time — bare nouns, selective attention, zero psychological self-narration, authentic kissaten bill-slip checkout, and direct handoff to Chapter 9.
                </span>
              </div>

              {/* Pass Filter + Jump Links */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono">
                  <span className="text-stone-500 text-[11px] uppercase mr-1">View:</span>
                  {(
                    [
                      { id: 'all', label: 'All Scenes (1–4)' },
                      { id: 'pass1', label: 'Pass 1 (Scenes 1–3)' },
                      { id: 'pass2', label: 'Pass 2 (Scene 4)' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => setPassFilter(opt.id)}
                      className={`px-2.5 py-1 rounded text-[11px] transition-colors cursor-pointer ${
                        passFilter === opt.id
                          ? 'bg-amber-500/25 border border-amber-400/60 text-amber-200 font-semibold'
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
                      href={`#ch8-scene-${sec.partNumber}`}
                      className="px-2 py-1 rounded bg-stone-900/80 hover:bg-stone-800 border border-stone-800 text-stone-300 text-[11px] transition-colors"
                    >
                      S{sec.partNumber}: {sec.title.split(':')[1]?.split('(')[0]?.trim() || `Scene ${sec.partNumber}`}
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
                  id={`ch8-scene-${sec.partNumber}`}
                  className="space-y-4 pt-6 first:pt-0 border-t first:border-t-0 border-stone-800/80"
                >
                  <div className="space-y-1 font-sans border-b border-stone-800/50 pb-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                      <div className="flex items-center gap-2">
                        <span
                          className={`px-1.5 py-0.5 rounded text-[10px] font-bold uppercase ${
                            sec.pass === 1
                              ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                              : 'bg-sky-500/15 text-sky-300 border border-sky-500/30'
                          }`}
                        >
                          Pass {sec.pass}
                        </span>
                        <span className="text-amber-400 font-bold uppercase tracking-wider">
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

        {/* TAB 2: LIGHT ZONES & CH. 9 HANDOFF AUDIT */}
        {activeTab === 'audit' && (
          <div className="space-y-6">
            <div className="p-6 rounded-2xl border border-stone-800 bg-[#0d0e13] space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-800 pb-3">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-400">
                  <AlertOctagon className="w-4 h-4" />
                  <span>Complete Chapter 8 Optical &amp; Behavioral Trap Audit</span>
                </div>
                <span className="text-xs font-mono text-emerald-400">
                  Kitchen White &rarr; Sodium &rarr; Tungsten &rarr; 8:05 PM Sodium Street
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {CONTINUITY_LOCKS.map((chk) => (
                  <div
                    key={chk.label}
                    className="p-4 rounded-xl bg-stone-950/70 border border-stone-800/80 space-y-1.5"
                  >
                    <div className="flex items-center gap-2 text-xs font-mono font-semibold text-amber-300">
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
                <Lamp className="w-4 h-4" />
                <span>Same-Night Chapter 9 Opening Handoff (~8:05 PM · 4/4 Locked)</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono text-stone-300">
                <div className="px-3 py-2 rounded-lg bg-stone-950/70 border border-stone-800/80">
                  1. Cold 4&deg;C orange sodium glare over damp bitumen
                </div>
                <div className="px-3 py-2 rounded-lg bg-stone-950/70 border border-stone-800/80">
                  2. Youth 1&apos;s bleached hair collapsed to burnt-orange straw ahead
                </div>
                <div className="px-3 py-2 rounded-lg bg-stone-950/70 border border-stone-800/80">
                  3. Youth 2 half a pace off Ira&apos;s right shoulder, dead Panasonic in pocket
                </div>
                <div className="px-3 py-2 rounded-lg bg-stone-950/70 border border-stone-800/80">
                  4. Internal bargain: &ldquo;Two blocks. Keep it quiet. Peel off at the main intersection.&rdquo;
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-stone-950/70 border border-stone-800 flex items-center gap-2.5 text-xs font-mono text-stone-400">
              <Compass className="w-4 h-4 text-amber-400 flex-shrink-0" />
              <span>
                Synced directly into <strong>Chapter &amp; Draft Studio</strong> and <strong>Investigation &amp; Search</strong> via <code className="text-stone-300">data/ledger-chapters.json</code> (<code className="text-amber-300">soma08livedraftv1</code>).
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Scribble Hub Publishing Modal */}
      <ScribbleHubCopyModal
        isOpen={isScribbleHubModalOpen}
        onClose={() => setIsScribbleHubModalOpen(false)}
        title={CHAPTER_8_METADATA.title}
        chapterNumber={8}
        content={CHAPTER_8_FULL_TEXT}
      />
    </div>
  );
}
