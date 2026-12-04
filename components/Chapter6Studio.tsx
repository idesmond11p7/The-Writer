'use client';

import React, { useState } from 'react';
import {
  BookOpen,
  ShieldCheck,
  Sparkles,
  Sunrise,
  Eye,
  Compass,
  Check,
  Copy,
  Send,
  Layers,
  CheckCircle2,
  AlertOctagon,
  Scissors,
  ArrowRight,
  Clock,
  UserCheck,
} from 'lucide-react';
import {
  CHAPTER_6_METADATA,
  CHAPTER_6_SURGICAL_BLOCKS,
  CHAPTER_6_FULL_TEXT,
  CHAPTER_6_SECTIONS,
} from '@/lib/chapter6Text';
import ScribbleHubCopyModal from './ScribbleHubCopyModal';

const UNIFORM_SPECS = [
  {
    id: 'general_soma',
    title: 'Locked General Soma Uniform (Approach Road)',
    badge: 'Boys & Girls · Motion-Driven Registration',
    accent: 'border-amber-500/35 bg-amber-950/15',
    badgeClass: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
    items: [
      'Blazers: Deep espresso-brown tailored wool (peak-lapel for boys; sculpted single-button with fine burnished-ochre lapel piping for girls).',
      'Mid-layer & Shirt: Dove-grey V-neck knit vests over crisp white collared shirts.',
      'Neckwear: Burnished-ochre and black striped ties (necktie for boys; structured cross-tie for girls).',
      'Bottoms & Footwear: Dark charcoal tapered trousers (boys) / asymmetric wrap skirt with side knife-pleats and twin dark hip buckle straps (girls); dark socks/knee-socks and polished black leather loafers.',
      'Legacy Purge: Zero crimson/frilled uniforms, zero capes on general students, zero all-girls-to-co-ed transition history.',
    ],
  },
  {
    id: 'unnamed_official',
    title: 'Locked Unnamed Official (Corridor — Vera Octavia Cytry)',
    badge: 'Role-Specific Tier · Strictly Unnamed in POV',
    accent: 'border-teal-500/35 bg-teal-950/15',
    badgeClass: 'bg-teal-500/20 text-teal-300 border-teal-500/30',
    items: [
      'Jacket & Waistcoat: Deep charcoal-navy tailored jacket with fine silver botanical lapel embroidery over a deep teal-emerald brocade waistcoat.',
      'Half-Cape: Single-shoulder half-cape lined in dark teal, revealing the brocade edge strictly through stride motion.',
      'Hair & Features: Jaw-length dark slate-teal bob with a pale silver-white inner underlayer catching clerestory light; pale, composed features with cool eyes.',
      'Monocle Lock: Silver mechanical dual-lens monocle resting untouched beside her right eye—never adjusted or touched.',
      'Authority Lock: Never named, given zero office title, never takes the faculty member\u2019s slim leather folder, and never breaks stride.',
    ],
  },
];

const CRAFT_LOCK_CHECKS = [
  {
    label: 'Zero Filter Verbs in Rewritten Blocks',
    detail:
      'Purged \u201cI saw / I noticed / I felt / my eyes caught\u201d across FIX 1, FIX 2, ZONE 1, ZONE 2, and FIX 3; light, wood grain, and physical motion occupy the subject position.',
  },
  {
    label: 'Variation C Dialogue Lock (Unbuffered)',
    detail:
      'Exact low-paced exchange on the eastern rail link, eight-forty-five registry cutoff, and north stairwell latch rattle—zero tonal announcements, no \u201cwithout being raised.\u201d',
  },
  {
    label: '5\u20136 Inch Shadow Occlusion Anomaly',
    detail:
      'Rendered as direct geometry across bright honey oak boards past the window-mullion line; snaps back to ordinary pale grey shadow after a single blink.',
  },
  {
    label: 'Monocle Glint & Zero Stare-Down',
    detail:
      'Clerestory glare flashes a flat white shard across twin lenses, erasing the eye behind the glass for under a second before her gaze moves straight ahead.',
  },
  {
    label: '2005 Pre-Enrollment Chronology Lock',
    detail:
      'Ira is strictly an un-enrolled applicant (#1044) with zero classmates and zero internal or supernatural knowledge of Soma Academy.',
  },
  {
    label: 'Accepted Variant Sync (Soma Revision v2)',
    detail:
      'Matches the exact supplied variant: black-to-forest-green hair gathered over one shoulder, faint nose/cheek freckles, 21,000 yen, angled window-bars, east-wall Room 301 sun, and central tower ironwork groan.',
  },
];

export default function Chapter6Studio() {
  const [activeTab, setActiveTab] = useState<'blocks' | 'manuscript' | 'locks'>('manuscript');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isScribbleHubModalOpen, setIsScribbleHubModalOpen] = useState<boolean>(false);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const allSurgicalBlocksBundle = CHAPTER_6_SURGICAL_BLOCKS.map(
    (b) =>
      `=== ${b.code}: ${b.title} (${b.lineRange}) ===\n[ENTRY SEAM]: ${b.entrySeam}\n[EXIT SEAM]: ${b.exitSeam}\n\n${b.text}`
  ).join('\n\n------------------------------------------------------------\n\n');

  return (
    <div className="flex-1 overflow-y-auto bg-[#09090b] text-stone-200">
      <div className="max-w-7xl mx-auto p-6 lg:p-10 space-y-8">
        {/* Master Header Card */}
        <div className="border border-teal-500/35 bg-gradient-to-br from-[#0b161a] via-[#0e1116] to-[#0a0a0f] rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 text-xs font-mono uppercase tracking-widest text-teal-400">
              <Sunrise className="w-4 h-4" />
              <span>Chapter 6 · Soma Revision v2 (Accepted Variant)</span>
            </div>
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              <span className="px-2.5 py-1 rounded-md bg-teal-950/60 border border-teal-800/60 text-teal-300 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>2005 Exam Day · Pre-Enrollment</span>
              </span>
              <span className="px-2.5 py-1 rounded-md bg-emerald-950/60 border border-emerald-800/60 text-emerald-300 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Accepted Variant Synced</span>
              </span>
              <button
                onClick={() => handleCopy('ch6_all_blocks', allSurgicalBlocksBundle)}
                className="px-3 py-1.5 rounded-md bg-stone-900 hover:bg-stone-800 border border-stone-700 text-stone-200 flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                {copiedId === 'ch6_all_blocks' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Copied 6 Blocks</span>
                  </>
                ) : (
                  <>
                    <Scissors className="w-3.5 h-3.5 text-teal-400" />
                    <span>Copy Key Passages</span>
                  </>
                )}
              </button>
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
              Chapter 6: The Mechanics of Morning (Soma Revision v2)
            </h1>
            <p className="text-sm text-stone-300 leading-relaxed font-sans">
              Accepted canonical variant synced to UI and storage: black-to-forest-green hair gathered low over one shoulder, faint freckles, 21,000 yen wallet cash, Soma Rapid near-miss, General Soma espresso-and-charcoal uniforms, corridor angled window-bars with the unnamed official, east-wall Room 301 light, and central tower bell.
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
                Full Accepted Manuscript ({CHAPTER_6_METADATA.wordCount.toLocaleString()} words · Soma v2)
              </span>
            </button>
            <button
              onClick={() => setActiveTab('blocks')}
              className={`px-3.5 py-1.5 rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'blocks'
                  ? 'bg-teal-400 text-stone-950 font-bold shadow-md shadow-teal-500/20'
                  : 'bg-stone-900 hover:bg-stone-800 text-stone-300 border border-stone-800'
              }`}
            >
              <Scissors className="w-3.5 h-3.5" />
              <span>6 Synced Passages &amp; Seams</span>
            </button>
            <button
              onClick={() => setActiveTab('locks')}
              className={`px-3.5 py-1.5 rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'locks'
                  ? 'bg-sky-400 text-stone-950 font-bold shadow-md shadow-sky-500/20'
                  : 'bg-stone-900 hover:bg-stone-800 text-stone-300 border border-stone-800'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Uniform Specs &amp; Continuity Locks</span>
            </button>
          </div>
        </div>

        {/* TAB 1: 6 TARGETED REPLACEMENT BLOCKS */}
        {activeTab === 'blocks' && (
          <div className="space-y-6">
            <div className="p-4 rounded-xl bg-teal-950/25 border border-teal-800/50 flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-teal-200">
              <div className="flex items-center gap-2.5">
                <Sparkles className="w-4 h-4 text-teal-400 flex-shrink-0" />
                <span>
                  Each block splices cleanly between its locked entry and exit seams. Copy individual blocks below or switch to <strong>Full Spliced Manuscript</strong> to copy the entire Chapter 6 for Scribble Hub.
                </span>
              </div>
              <button
                onClick={() => setActiveTab('manuscript')}
                className="px-3 py-1 rounded bg-teal-500/20 hover:bg-teal-500/30 border border-teal-500/40 text-teal-200 flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>View Full Spliced Chapter</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-5">
              {CHAPTER_6_SURGICAL_BLOCKS.map((block) => {
                const isRewrite = block.kind.includes('Scene Rewrite');
                return (
                  <article
                    key={block.id}
                    className="rounded-2xl border border-stone-800 bg-[#0d0e13] overflow-hidden shadow-lg"
                  >
                    {/* Block Header */}
                    <div className="p-4 sm:p-5 border-b border-stone-800/80 bg-[#11131a] flex flex-wrap items-center justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                          <span
                            className={`px-2 py-0.5 rounded font-bold border ${
                              isRewrite
                                ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                                : 'bg-teal-500/20 text-teal-300 border-teal-500/40'
                            }`}
                          >
                            {block.code}
                          </span>
                          <span className="px-2 py-0.5 rounded bg-stone-900 text-stone-400 border border-stone-800 text-[11px]">
                            {block.kind}
                          </span>
                          <span className="text-stone-500 text-[11px]">{block.lineRange}</span>
                        </div>
                        <h2 className="text-lg font-serif font-semibold text-stone-100">
                          {block.title}
                        </h2>
                        <p className="text-xs text-stone-400 font-sans max-w-3xl">
                          {block.summary}
                        </p>
                      </div>

                      <button
                        onClick={() => handleCopy(block.id, block.text)}
                        className="px-3.5 py-2 rounded-lg bg-stone-900 hover:bg-stone-800 border border-stone-700 text-stone-200 text-xs font-mono flex items-center gap-2 transition-colors cursor-pointer"
                      >
                        {copiedId === block.id ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            <span className="text-emerald-400">Copied {block.code}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 text-teal-400" />
                            <span>Copy {block.code}</span>
                          </>
                        )}
                      </button>
                    </div>

                    {/* Seam Anchors */}
                    <div className="px-5 py-3 bg-[#0a0b0f] border-b border-stone-800/60 grid grid-cols-1 md:grid-cols-2 gap-3 text-[11px] font-mono">
                      <div className="space-y-0.5">
                        <span className="text-emerald-400 uppercase tracking-wider font-semibold">
                          Entry Seam (Follows):
                        </span>
                        <p className="text-stone-400 font-serif italic line-clamp-2">
                          &ldquo;{block.entrySeam}&rdquo;
                        </p>
                      </div>
                      <div className="space-y-0.5">
                        <span className="text-sky-400 uppercase tracking-wider font-semibold">
                          Exit Seam (Leads Into):
                        </span>
                        <p className="text-stone-400 font-serif italic line-clamp-2">
                          &ldquo;{block.exitSeam}&rdquo;
                        </p>
                      </div>
                    </div>

                    {/* Replacement Prose Body */}
                    <div className="p-5 sm:p-7 space-y-4 font-serif text-base leading-relaxed text-stone-200 bg-[#0c0d11]">
                      {block.text.split('\n\n').map((para, pIdx) => (
                        <p key={pIdx} className="whitespace-pre-line">
                          {para}
                        </p>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 2: FULL SPLICED CHAPTER 6 MANUSCRIPT */}
        {activeTab === 'manuscript' && (
          <div className="space-y-6">
            <div className="p-6 rounded-2xl border border-amber-500/35 bg-gradient-to-br from-[#17130b] via-[#101015] to-[#0a0a0f] space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-800/80 pb-4">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="px-2.5 py-0.5 rounded text-xs font-mono font-semibold bg-teal-500/20 text-teal-300 border border-teal-500/30 flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Accepted Canon · Soma Revision v2</span>
                    </span>
                    <span className="px-2 py-0.5 rounded text-[11px] font-mono font-semibold bg-stone-900 text-stone-300 border border-stone-800">
                      Author: {CHAPTER_6_METADATA.author}
                    </span>
                    <h2 className="text-xl sm:text-2xl font-serif text-stone-100">
                      {CHAPTER_6_METADATA.title}
                    </h2>
                  </div>
                  <p className="text-xs text-stone-400 font-mono">
                    {CHAPTER_6_METADATA.wordCount.toLocaleString()} words · {CHAPTER_6_METADATA.readingTime} · {CHAPTER_6_METADATA.pov}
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
                    onClick={() => handleCopy('ch6_full_text', CHAPTER_6_FULL_TEXT)}
                    className="px-3.5 py-2 rounded-lg bg-stone-900 hover:bg-stone-800 border border-stone-800 text-stone-300 text-xs font-mono transition-colors flex items-center gap-2 cursor-pointer"
                  >
                    {copiedId === 'ch6_full_text' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400">Copied Full Chapter</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Full Chapter</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Jump Links */}
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                <span className="text-stone-500 text-[11px] uppercase mr-1">Jump to Scene:</span>
                {CHAPTER_6_SECTIONS.map((sec) => (
                  <a
                    key={sec.partNumber}
                    href={`#ch6-part-${sec.partNumber}`}
                    className="px-2.5 py-1 rounded bg-stone-900/80 hover:bg-stone-800 border border-stone-800 text-stone-300 text-[11px] transition-colors"
                  >
                    Part {sec.partNumber}: {sec.title.split(':')[1]?.trim() || `Scene ${sec.partNumber}`}
                  </a>
                ))}
              </div>
            </div>

            {/* Prose Container */}
            <div className="space-y-8 bg-[#0c0d11] p-6 sm:p-10 rounded-2xl border border-stone-800 font-serif text-base sm:text-[17px] leading-relaxed text-stone-200">
              {CHAPTER_6_SECTIONS.map((sec) => (
                <article
                  key={sec.partNumber}
                  id={`ch6-part-${sec.partNumber}`}
                  className="space-y-4 pt-6 first:pt-0 border-t first:border-t-0 border-stone-800/80"
                >
                  <div className="space-y-1 font-sans border-b border-stone-800/50 pb-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                      <span className="text-teal-400 font-bold uppercase tracking-wider">
                        {sec.title}
                      </span>
                      <span className="text-stone-500">
                        {sec.wordCount.toLocaleString()} words · {sec.eventAnchors}
                      </span>
                    </div>
                    <p className="text-xs text-stone-400">{sec.subtitle}</p>
                  </div>

                  <div className="space-y-4 pt-2">
                    {sec.text.split('\n\n').map((para, pIdx) => (
                      <p key={pIdx} className="leading-relaxed">
                        {para}
                      </p>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: UNIFORM SPECS & CONTINUITY LOCKS */}
        {activeTab === 'locks' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {UNIFORM_SPECS.map((spec) => (
                <div
                  key={spec.id}
                  className={`p-5 rounded-2xl border space-y-3 ${spec.accent}`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-mono font-bold text-stone-100 flex items-center gap-2">
                      <UserCheck className="w-4 h-4 text-teal-300" />
                      <span>{spec.title}</span>
                    </h3>
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-mono border ${spec.badgeClass}`}
                    >
                      {spec.badge}
                    </span>
                  </div>
                  <ul className="space-y-2 text-xs text-stone-300 font-sans leading-relaxed">
                    {spec.items.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-teal-400 font-mono mt-0.5">&bull;</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="p-6 rounded-2xl border border-stone-800 bg-[#0d0e13] space-y-4">
              <div className="flex items-center justify-between gap-2 border-b border-stone-800 pb-3">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-400">
                  <AlertOctagon className="w-4 h-4" />
                  <span>Craft Discipline &amp; Chronology Verification</span>
                </div>
                <span className="text-xs font-mono text-emerald-400 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Morning Corridor &rarr; 8:41 Clock &rarr; 9:00 Gong</span>
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {CRAFT_LOCK_CHECKS.map((chk) => (
                  <div
                    key={chk.label}
                    className="p-4 rounded-xl bg-stone-950/70 border border-stone-800/80 space-y-1.5"
                  >
                    <div className="flex items-center gap-2 text-xs font-mono font-semibold text-teal-300">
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

            <div className="p-4 rounded-xl bg-stone-950/70 border border-stone-800 flex items-center gap-2.5 text-xs font-mono text-stone-400">
              <Compass className="w-4 h-4 text-teal-400 flex-shrink-0" />
              <span>
                Also synced automatically into <strong>Chapter &amp; Draft Studio</strong> and <strong>Investigation &amp; Search</strong> via <code className="text-stone-300">data/ledger-chapters.json</code> (<code className="text-teal-300">soma06rev2005v2</code>).
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Scribble Hub Publishing Modal */}
      <ScribbleHubCopyModal
        isOpen={isScribbleHubModalOpen}
        onClose={() => setIsScribbleHubModalOpen(false)}
        title={CHAPTER_6_METADATA.title}
        chapterNumber={6}
        content={CHAPTER_6_FULL_TEXT}
      />
    </div>
  );
}
