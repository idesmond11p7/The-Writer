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
  CHAPTER_8_PASS1_TEXT,
  CHAPTER_8_PASS2_TEXT,
  CHAPTER_8_SECTIONS,
} from '@/lib/chapter8Text';
import ScribbleHubCopyModal from './ScribbleHubCopyModal';

const CONTINUITY_LOCKS = [
  {
    label: 'Ch. 7 Kettle Pickup & Exact Pocket State (Scene 1)',
    detail:
      'Opens as the kettle lid chatters under the kitchen tube. Ira leaves steaming tea untouched beside the chipped mug, grabs his brass key, and checks his duffel coat pockets (black wallet + scratched, dead-silent silver Panasonic flip phone—zero paper map, zero dead-battery line).',
  },
  {
    label: 'Soma-Belt Night Walk & POV Optics (Scene 2)',
    detail:
      'Leather lace-ups down the iron stairs past the locked dry cleaner shutter. Wet asphalt ribbons, stray hair strand catching forest-green and pale gold only in a vending machine\u2019s white-blue pool, bike chain & distant *kan-kan-kan* over dark roofs.',
  },
  {
    label: 'Noguchi-san\u2019s Kissaten & Deadpan False Win (Scene 3)',
    detail:
      'Strict 2\u20133 living anchors each for the owner and window regular. Ira jumps the gun half a beat early with a dead-flat order; she pauses over brass half-frames with a single \u201cHai.\u201d before toast and coffee arrive.',
  },
  {
    label: 'Ryoji & Kenta: Organic POV & Key Errand (Scene 4)',
    detail:
      'Ryoji orders aloud (\u201cNoguchi-san, two hot coffees\u201d), snapping his flip phone (*Clack.*) with an unlit Seven Stars while Kenta\u2019s heavy charcoal canvas parka fills the aisle. Heavy metal clinks inside the vinyl pouch before Ryoji names the shutter key, scribbles the napkin, and drops a \u00a5500 coin.',
  },
  {
    label: 'Stepping Out & Quiet Anomalies (Scene 5)',
    detail:
      'One glance back across fogged glass as the room rolls on without him. Still air biting sharper around neck and wrists, a streetlight shadow off-angle on a rolled steel shutter, double-take suppressed without self-diagnosis.',
  },
  {
    label: 'Typography & Chapter 9 Overpass Handoff',
    detail:
      'Italics reserved strictly for *1044*, *kan-kan-kan*, and *clack*; plain roman text for Jonah\u2019s dry internal pivots; four *** breaks across Scenes 1\u20135; ends walking alone toward the elevated overpass.',
  },
];

function renderInlineItalics(text: string): React.ReactNode[] {
  const parts = text.split(/(\*[^*]+\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return (
        <em key={idx} className="italic text-stone-100">
          {part.slice(1, -1)}
        </em>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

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
              <span>Chapter 8 · The Architecture of Waiting (Locked · Scenes 1–5)</span>
            </div>
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              <span className="px-2.5 py-1 rounded-md bg-amber-950/60 border border-amber-800/60 text-amber-300 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                <span>Early March 2005 · ~5:45 PM – 7:15 PM</span>
              </span>
              <span className="px-2.5 py-1 rounded-md bg-emerald-950/60 border border-emerald-800/60 text-emerald-300 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Ledger Locked · Redraft v1</span>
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
              Chapter 8 — The Architecture of Waiting (Locked Ledger Redraft)
            </h1>
            <p className="text-sm text-stone-300 leading-relaxed font-sans">
              Audited Pass 1 + Pass 2 (Scenes 1–5) archived in The-Ledger: apartment vacuum &amp; untouched tea (Scene 1), Soma-belt night walk (Scene 2), Noguchi-san&apos;s kissaten &amp; deadpan &ldquo;Hai.&rdquo; (Scene 3), Ryoji &amp; Kenta&apos;s shutter-key errand &amp; &yen;500 coin (Scene 4), and stepping out toward the elevated overpass straight into Chapter 9 (Scene 5).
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
                Locked Manuscript ({CHAPTER_8_METADATA.wordCount.toLocaleString()} words · Scenes 1–5)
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
              <span>Continuity &amp; Ch. 9 Overpass Audit</span>
            </button>
          </div>
        </div>

        {/* TAB 1: LOCKED MANUSCRIPT */}
        {activeTab === 'manuscript' && (
          <div className="space-y-6">
            <div className="p-6 rounded-2xl border border-amber-500/35 bg-gradient-to-br from-[#17130b] via-[#101015] to-[#0a0a0f] space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-800/80 pb-4">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="px-2.5 py-0.5 rounded text-xs font-mono font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Locked · Scenes 1–5</span>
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
                    onClick={() => handleCopy('ch8_pass1_text', CHAPTER_8_PASS1_TEXT)}
                    className="px-3 py-2 rounded-lg bg-stone-900 hover:bg-stone-800 border border-stone-800 text-stone-300 text-xs font-mono transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    {copiedId === 'ch8_pass1_text' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400">Copied Pass 1</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Pass 1</span>
                      </>
                    )}
                  </button>
                  <button
                    onClick={() => handleCopy('ch8_pass2_text', CHAPTER_8_PASS2_TEXT)}
                    className="px-3 py-2 rounded-lg bg-amber-950/70 hover:bg-amber-900/70 border border-amber-800/70 text-amber-200 text-xs font-mono transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    {copiedId === 'ch8_pass2_text' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400">Copied Pass 2</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Pass 2</span>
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
                  <strong>Ledger Redraft v1 Synced Verbatim:</strong> {CHAPTER_8_METADATA.wordCount.toLocaleString()} words across Scenes 1–5 — italics locked on <em>1044</em>, <em>kan-kan-kan</em>, and <em>clack</em>, plain roman internal pivots, four <code>***</code> dividers, and direct overpass handoff into Chapter 9.
                </span>
              </div>

              {/* Pass Filter + Jump Links */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono">
                  <span className="text-stone-500 text-[11px] uppercase mr-1">View:</span>
                  {(
                    [
                      { id: 'all', label: 'All Scenes (1–5)' },
                      { id: 'pass1', label: 'Pass 1 (Scenes 1–3)' },
                      { id: 'pass2', label: 'Pass 2 (Scenes 4–5)' },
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
                    <p className="text-xs text-stone-400">{renderInlineItalics(sec.subtitle)}</p>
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
                          {renderInlineItalics(para)}
                        </p>
                      )
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: CONTINUITY & CH. 9 HANDOFF AUDIT */}
        {activeTab === 'audit' && (
          <div className="space-y-6">
            <div className="p-6 rounded-2xl border border-stone-800 bg-[#0d0e13] space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-800 pb-3">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-400">
                  <AlertOctagon className="w-4 h-4" />
                  <span>Locked Ledger Redraft v1 Continuity &amp; POV Audit</span>
                </div>
                <span className="text-xs font-mono text-emerald-400">
                  5:45 PM Kettle &rarr; Noguchi-san&apos;s Kissaten &rarr; 7:15 PM Overpass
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
                      {renderInlineItalics(chk.detail)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-5 rounded-2xl border border-emerald-500/30 bg-emerald-950/15 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-300">
                <Lamp className="w-4 h-4" />
                <span>Chapter 9 Opening Handoff (~7:15 PM · 4/4 Locked)</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono text-stone-300">
                <div className="px-3 py-2 rounded-lg bg-stone-950/70 border border-stone-800/80">
                  1. Right pocket: zippered shutter-key pouch, brass key &amp; silent flip phone
                </div>
                <div className="px-3 py-2 rounded-lg bg-stone-950/70 border border-stone-800/80">
                  2. Left pocket: black leather wallet &amp; folded caf&eacute; napkin directions
                </div>
                <div className="px-3 py-2 rounded-lg bg-stone-950/70 border border-stone-800/80">
                  3. Subtle seam anomalies: sharp still-air chill &amp; off-angle shutter shadow
                </div>
                <div className="px-3 py-2 rounded-lg bg-stone-950/70 border border-stone-800/80">
                  4. Walking alone toward the elevated overpass (&ldquo;Drop the key, turn around.&rdquo;)
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-stone-950/70 border border-stone-800 flex items-center gap-2.5 text-xs font-mono text-stone-400">
              <Compass className="w-4 h-4 text-amber-400 flex-shrink-0" />
              <span>
                Synced directly into <strong>Chapter &amp; Draft Studio</strong> and <strong>Investigation &amp; Search</strong> via <code className="text-stone-300">data/ledger-chapters.json</code> (<code className="text-amber-300">soma08redraft20261204v1</code>).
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
