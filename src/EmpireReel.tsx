import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Img,
  OffthreadVideo,
  staticFile,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Easing,
} from 'remotion';
import {loadFont as loadAnton} from '@remotion/google-fonts/Anton';
import {loadFont as loadRobotoCondensed} from '@remotion/google-fonts/RobotoCondensed';

const {fontFamily: ANTON} = loadAnton();
const {fontFamily: ROBOTO_CONDENSED} = loadRobotoCondensed();

const HEAD = ANTON;
const BODY = `'Helvetica Now Display Condensed','Helvetica Now Display','${ROBOTO_CONDENSED}','Arial Narrow',sans-serif`;

// ---------------------------------------------------------------------------
export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;

const HAS_VOICEOVER = true;

const C = {
  bg: '#0A0A0A',
  ink: '#F4F4F4',
  sub: '#9A9A9A',
  muted: '#585858',
  red: '#FF2E2E',
  track: '#1B1B1B',
  line: 'rgba(255,255,255,0.05)',
};

const SH = '1px 2px 5px rgba(0,0,0,0.55), 2px 4px 16px rgba(0,0,0,0.34)';

// ---------------------------------------------------------------------------
type MediaCfg = {
  src: string;
  type: 'img' | 'video';
  from?: number;
  effect?: 'in' | 'out' | 'panL' | 'panR';
  scrim?: number;
};
type StatCfg = {
  pre?: string;
  prefix?: string;
  value: number;
  decimals?: number;
  suffix?: string;
  post?: string;
  bar?: number;
};
type SceneDef = {
  dur: number;
  kind: 'hook' | 'lines' | 'text' | 'stat' | 'impact' | 'outro';
  text?: string;
  kicker?: string;
  highlights?: string[];
  reveal?: number[];
  size?: number;
  stat?: StatCfg;
  redBg?: boolean;
  media?: MediaCfg;
  enter?: 'slideL' | 'slideR' | 'slideUp' | 'zoom';
  pos?: 'center' | 'upper' | 'lower' | 'left' | 'right' | 'upperLeft' | 'upperRight' | 'lowerLeft' | 'lowerRight';
};

// ---------------------------------------------------------------------------
// "The empire" reel (EmpireReel) -- fast TECHNOLOGY / BUSINESS / M&A news reel, Hard Ledger house VISUAL format.
// TOPIC: ELON MUSK reportedly racing to merge TESLA and SPACEX (all-stock) before Christmas into one ~$3.5 TRILLION giant.
// CONTEXT: intense negotiations over an all-stock merger would bring EVs, rockets, satellites, robotics and AI under one roof.
// EVIDENCE: both formed special committees of independent directors; a key issue is how Tesla & SpaceX shares are exchanged.
// ESCALATION: it could connect Tesla's vehicles/batteries/robotics with SpaceX's Starlink/launch/AI infrastructure.
// CONSEQUENCES: one of the largest corporate combinations in history, with big implications for investors/tech/competition.
// CONTROVERSY: serious obstacles -- SpaceX's US defense contracts, Tesla's China operations, regulator/shareholder scrutiny,
// and Musk's control of both raising conflict-of-interest questions. DEBATE close: the ultimate tech empire, or too many
// businesses under one roof -- would you invest in a company that owns both?
// NOTE ON VOICE: written VERBATIM in the influencer "curiosity-gap" format (NOT the faceless house voice) -- EARLY
// "follow for more" CTA, CLOSES on a debate question.
// Musk/SpaceX/Tesla-adjacent family (BattleReel/LeverageReel/SpacexReel/StarlinkReel/StarshipReel/TeslaReel) -- NEW, DISTINCT
// hook: the actual TESLA-SPACEX MERGER into a ~$3.5T giant + the conflict-of-interest angle. Flagged as a near-dup before
// building; the client chose a new standalone reel. Own footage under public/empire/, ledger-checked.
// Per the saved house preference, captions are <=5-6 words/beat with LARGER on-screen type (Anton 42-52). 53 beats. 1 stat
// card: ESTIMATED $3.5T (the script's only hard figure). 1 red impact at the CONTROVERSY pivot ("There are / serious
// obstacles."), no black beat. Debate question lands over footage.
// FOOTAGE -- TOPICAL but STRICTLY BRAND-FREE, because the reel names Musk / Tesla / SpaceX / Starlink, so NONE appear: NO
// Elon Musk or any real face; NO Tesla / SpaceX / Starlink logo, wordmark, badged car (no Cybertruck) or branded rocket; NO
// US / China or any flag; NO readable brand / ticker / screen text; NO identifiable landmark. Metaphor-led tech/business/
// space b-roll: an executive silhouette, merging roads / meshing gears / a handshake, a generic rocket launch, satellites in
// orbit, a robot arm, EV charging & battery cells (unbranded), AI servers & data centers, stacks of cash / a vault / a $
// motif for the valuation, a boardroom & contract, corporate towers & a colossus for the giant/empire, a gavel & scales &
// magnifier for regulators/scrutiny/conflicts, a radar/shield for defense, a factory & an (unbranded, flag-free) megacity
// skyline for China ops, a chessboard for the close. Mix of short videos + photos. OWN footage under public/empire/, NO reuse.
// **UNVERIFIED -- the reel names a real person (Elon Musk) and companies (Tesla, SpaceX, Starlink) and attributes a specific
// reported deal and figure to them (an all-stock Tesla-SpaceX merger before Christmas; an estimated $3.5 trillion value;
// special committees; US defense contracts; China operations; conflict-of-interest questions). These are post-cutoff reported
// claims (Jan 2026 knowledge cutoff) supplied by the client. Rendered as written. Every figure AND the reported-deal claims
// MUST be fact-checked against primary reporting before publishing -- it attributes a major unconfirmed deal to named
// companies/person. General business/M&A news, NOT investment advice; the closing line is the client's engagement prompt.**
// ---------------------------------------------------------------------------
const SCENES: SceneDef[] = [
  // 0 HOOK
  {dur: 62, kind: 'hook', reveal: [3, 40], text: 'Elon Musk could|be preparing', kicker: 'The empire', highlights: ['Musk'], size: 52, media: {src: 'empire/em00_musk.mp4', type: 'video', effect: 'in'}},
  // 1
  {dur: 64, kind: 'text', reveal: [2, 28], text: 'his biggest|business move yet.', highlights: ['biggest'], size: 48, pos: 'upperRight', media: {src: 'empire/em01_biggest.jpg', type: 'img', effect: 'in'}},
  // 2
  {dur: 97, kind: 'text', reveal: [2, 28], text: 'Tesla and SpaceX|are reportedly racing', highlights: ['SpaceX'], size: 44, pos: 'left', media: {src: 'empire/em02_merge1.mp4', type: 'video', effect: 'in'}},
  // 3
  {dur: 44, kind: 'text', reveal: [2, 28], text: 'to reach a|merger agreement', highlights: ['merger'], size: 48, pos: 'lowerRight', media: {src: 'empire/em03_agreement.mp4', type: 'video', effect: 'in'}},
  // 4
  {dur: 31, kind: 'text', reveal: [2], text: 'before Christmas.', highlights: ['Christmas.'], size: 52, pos: 'upperLeft', media: {src: 'empire/em04_christmas.mp4', type: 'video', effect: 'in'}},
  // 5
  {dur: 27, kind: 'text', reveal: [2], text: 'If it happens,', highlights: ['happens,'], size: 52, pos: 'right', media: {src: 'empire/em05_happens.mp4', type: 'video', effect: 'in'}},
  // 6
  {dur: 52, kind: 'text', reveal: [2, 28], text: 'two of the world’s|most ambitious', highlights: ['ambitious'], size: 44, pos: 'lower', media: {src: 'empire/em06_ambitious.mp4', type: 'video', effect: 'in'}},
  // 7
  {dur: 32, kind: 'text', reveal: [2], text: 'technology companies', highlights: ['technology'], size: 52, pos: 'lowerLeft', media: {src: 'empire/em07_tech.mp4', type: 'video', effect: 'in'}},
  // 8
  {dur: 67, kind: 'text', reveal: [2, 28], text: 'could become|one corporate giant', highlights: ['giant'], size: 48, pos: 'upperRight', media: {src: 'empire/em08_giant.mp4', type: 'video', effect: 'in'}},
  // 9
  {dur: 42, kind: 'text', reveal: [2], text: 'worth an estimated', highlights: ['worth'], size: 52, pos: 'left', media: {src: 'empire/em09_worth.mp4', type: 'video', effect: 'in'}},
  // 10 CARD
  {dur: 77, kind: 'stat', stat: {pre: 'ESTIMATED', prefix: '$', value: 3.5, decimals: 1, suffix: 'T'}, media: {src: 'empire/em10_card35t.mp4', type: 'video', effect: 'in'}},
  // 11 FOLLOW
  {dur: 38, kind: 'text', reveal: [2], text: 'Follow for more stories', highlights: ['Follow'], size: 50, pos: 'right', media: {src: 'empire/em11_follow.mp4', type: 'video', effect: 'in'}},
  // 12
  {dur: 44, kind: 'text', reveal: [2], text: 'about the biggest moves', highlights: ['biggest'], size: 50, pos: 'upperLeft', media: {src: 'empire/em12_moves.mp4', type: 'video', effect: 'in'}},
  // 13
  {dur: 69, kind: 'text', reveal: [2, 28], text: 'in technology|and business.', highlights: ['technology'], size: 50, pos: 'lowerRight', media: {src: 'empire/em13_techbiz.mp4', type: 'video', effect: 'in'}},
  // 14
  {dur: 39, kind: 'text', reveal: [2], text: 'According to reports,', highlights: ['reports,'], size: 52, pos: 'upper', media: {src: 'empire/em14_reports.jpg', type: 'img', effect: 'in'}},
  // 15
  {dur: 67, kind: 'text', reveal: [2, 28], text: 'Tesla and SpaceX|are in', highlights: ['Tesla'], size: 48, pos: 'left', media: {src: 'empire/em15_tesla_spacex.mp4', type: 'video', effect: 'in'}},
  // 16
  {dur: 107, kind: 'text', reveal: [2, 28], text: 'intense negotiations|over an all-stock merger,', highlights: ['negotiations'], size: 44, pos: 'right', media: {src: 'empire/em16_negotiations.mp4', type: 'video', effect: 'in'}},
  // 17
  {dur: 69, kind: 'text', reveal: [2, 28], text: 'potentially bringing|electric vehicles,', highlights: ['electric'], size: 50, pos: 'lowerLeft', media: {src: 'empire/em17_ev.mp4', type: 'video', effect: 'in'}},
  // 18
  {dur: 46, kind: 'text', reveal: [2], text: 'rockets, satellites,', highlights: ['rockets,'], size: 52, pos: 'upperRight', media: {src: 'empire/em18_rockets.mp4', type: 'video', effect: 'in'}},
  // 19
  {dur: 80, kind: 'text', reveal: [2, 28], text: 'robotics, and|artificial intelligence', highlights: ['intelligence'], size: 50, pos: 'left', media: {src: 'empire/em19_ai.mp4', type: 'video', effect: 'in'}},
  // 20
  {dur: 54, kind: 'text', reveal: [2, 28], text: 'under one|corporate roof.', highlights: ['roof.'], size: 50, pos: 'lowerRight', media: {src: 'empire/em20_roof.mp4', type: 'video', effect: 'in'}},
  // 21
  {dur: 42, kind: 'text', reveal: [2], text: 'Both companies have formed', highlights: ['Both'], size: 50, pos: 'upperLeft', media: {src: 'empire/em21_committees.mp4', type: 'video', effect: 'in'}},
  // 22
  {dur: 73, kind: 'text', reveal: [2, 28], text: 'special committees|of independent directors', highlights: ['independent'], size: 48, pos: 'right', media: {src: 'empire/em22_directors.mp4', type: 'video', effect: 'in'}},
  // 23
  {dur: 44, kind: 'text', reveal: [2], text: 'to negotiate the deal.', highlights: ['negotiate'], size: 50, pos: 'lower', media: {src: 'empire/em23_deal.mp4', type: 'video', effect: 'in'}},
  // 24
  {dur: 39, kind: 'text', reveal: [2, 28], text: 'One of the|biggest issues', highlights: ['issues'], size: 48, pos: 'upperRight', media: {src: 'empire/em24_issues.mp4', type: 'video', effect: 'in'}},
  // 25
  {dur: 65, kind: 'text', reveal: [2], text: 'is how Tesla and SpaceX', highlights: ['SpaceX'], size: 46, pos: 'lowerLeft', media: {src: 'empire/em25_shares.mp4', type: 'video', effect: 'in'}},
  // 26
  {dur: 60, kind: 'text', reveal: [2, 28], text: 'shares would|be exchanged.', highlights: ['exchanged.'], size: 50, pos: 'left', media: {src: 'empire/em26_exchanged.mp4', type: 'video', effect: 'in'}},
  // 27
  {dur: 35, kind: 'text', reveal: [2], text: 'The potential combination', highlights: ['combination'], size: 52, pos: 'right', media: {src: 'empire/em27_combination.mp4', type: 'video', effect: 'in'}},
  // 28
  {dur: 61, kind: 'text', reveal: [2, 28], text: 'could connect|Tesla’s vehicles,', highlights: ['vehicles,'], size: 50, pos: 'lowerRight', media: {src: 'empire/em28_vehicles.mp4', type: 'video', effect: 'in'}},
  // 29
  {dur: 80, kind: 'text', reveal: [2], text: 'batteries, and robotics', highlights: ['robotics'], size: 52, pos: 'upperLeft', media: {src: 'empire/em29_batteries.mp4', type: 'video', effect: 'in'}},
  // 30
  {dur: 34, kind: 'text', reveal: [2, 28], text: 'with SpaceX’s|Starlink network,', highlights: ['Starlink'], size: 50, pos: 'right', media: {src: 'empire/em30_starlink.mp4', type: 'video', effect: 'in'}},
  // 31
  {dur: 30, kind: 'text', reveal: [2], text: 'launch systems,', highlights: ['launch'], size: 52, pos: 'upperRight', media: {src: 'empire/em31_launch.mp4', type: 'video', effect: 'in'}},
  // 32
  {dur: 86, kind: 'text', reveal: [2, 28], text: 'and growing|AI infrastructure ambitions.', highlights: ['AI'], size: 48, pos: 'left', media: {src: 'empire/em32_aiinfra.mp4', type: 'video', effect: 'in'}},
  // 33
  {dur: 69, kind: 'text', reveal: [2, 28], text: 'But this wouldn’t|simply be', highlights: ['simply'], size: 48, pos: 'lowerLeft', media: {src: 'empire/em33_notsimple.mp4', type: 'video', effect: 'in'}},
  // 34
  {dur: 27, kind: 'text', reveal: [2], text: 'a business merger.', highlights: ['merger.'], size: 52, pos: 'upper', media: {src: 'empire/em34_merger2.mp4', type: 'video', effect: 'in'}},
  // 35
  {dur: 54, kind: 'text', reveal: [2, 28], text: 'It could create|one of the largest', highlights: ['largest'], size: 44, pos: 'right', media: {src: 'empire/em35_largest.mp4', type: 'video', effect: 'in'}},
  // 36
  {dur: 67, kind: 'text', reveal: [2, 28], text: 'corporate combinations|in history,', highlights: ['history,'], size: 50, pos: 'lowerRight', media: {src: 'empire/em36_history.mp4', type: 'video', effect: 'in'}},
  // 37
  {dur: 87, kind: 'text', reveal: [2, 28], text: 'with major implications|for investors,', highlights: ['implications'], size: 48, pos: 'upperLeft', media: {src: 'empire/em37_investors.mp4', type: 'video', effect: 'in'}},
  // 38
  {dur: 73, kind: 'text', reveal: [2, 28], text: 'technology, and|global competition.', highlights: ['competition.'], size: 50, pos: 'left', media: {src: 'empire/em38_competition.mp4', type: 'video', effect: 'in'}},
  // 39 RED
  {dur: 72, kind: 'impact', redBg: true, text: 'There are|serious obstacles.'},
  // 40
  {dur: 86, kind: 'text', reveal: [2, 28], text: 'SpaceX has|U.S. defense contracts,', highlights: ['defense'], size: 48, pos: 'lowerRight', media: {src: 'empire/em39_defense.mp4', type: 'video', effect: 'in'}},
  // 41
  {dur: 71, kind: 'text', reveal: [2, 28], text: 'while Tesla has|major operations', highlights: ['Tesla'], size: 48, pos: 'upperRight', media: {src: 'empire/em40_china_ops.mp4', type: 'video', effect: 'in'}},
  // 42
  {dur: 26, kind: 'text', reveal: [2], text: 'in China.', highlights: ['China.'], size: 52, pos: 'right', media: {src: 'empire/em41_china.mp4', type: 'video', effect: 'in'}},
  // 43
  {dur: 42, kind: 'text', reveal: [2], text: 'Regulators and shareholders', highlights: ['Regulators'], size: 52, pos: 'lowerLeft', media: {src: 'empire/em42_regulators.mp4', type: 'video', effect: 'in'}},
  // 44
  {dur: 83, kind: 'text', reveal: [2, 28], text: 'would need to|scrutinize the deal.', highlights: ['scrutinize'], size: 44, pos: 'left', media: {src: 'empire/em43_scrutinize.mp4', type: 'video', effect: 'in'}},
  // 45
  {dur: 58, kind: 'text', reveal: [2, 28], text: 'And Musk’s control|over both companies', highlights: ['control'], size: 44, pos: 'upperRight', media: {src: 'empire/em44_control.mp4', type: 'video', effect: 'in'}},
  // 46
  {dur: 83, kind: 'text', reveal: [2, 28], text: 'raises questions about|conflicts of interest.', highlights: ['conflicts'], size: 44, pos: 'lower', media: {src: 'empire/em45_conflicts.mp4', type: 'video', effect: 'in'}},
  // 47
  {dur: 46, kind: 'text', reveal: [2], text: 'So is Musk building', highlights: ['Musk'], size: 50, pos: 'right', media: {src: 'empire/em46_empire1.jpg', type: 'img', effect: 'in'}},
  // 48
  {dur: 59, kind: 'text', reveal: [2, 28], text: 'the ultimate|technology empire,', highlights: ['empire,'], size: 50, pos: 'upperLeft', media: {src: 'empire/em47_empire2.mp4', type: 'video', effect: 'in'}},
  // 49
  {dur: 61, kind: 'text', reveal: [2, 28], text: 'or combining|too many businesses', highlights: ['combining'], size: 48, pos: 'lowerRight', media: {src: 'empire/em48_toomany.mp4', type: 'video', effect: 'in'}},
  // 50
  {dur: 30, kind: 'text', reveal: [2], text: 'under one roof?', highlights: ['roof?'], size: 52, pos: 'left', media: {src: 'empire/em49_roof2.mp4', type: 'video', effect: 'in'}},
  // 51
  {dur: 53, kind: 'text', reveal: [2, 28], text: 'Would you invest|in a company', highlights: ['invest'], size: 44, pos: 'right', media: {src: 'empire/em50_invest.mp4', type: 'video', effect: 'in'}},
  // 52 CTA
  {dur: 64, kind: 'text', reveal: [2, 28], enter: 'zoom', text: 'that owns both|Tesla and SpaceX?', highlights: ['SpaceX?'], size: 46, media: {src: 'empire/em51_cta.mp4', type: 'video', effect: 'in'}},
];


type SfxCue = {at: number; src: string; vol: number};
const SFX: SfxCue[] = [
  {at: 0, src: 'media/sfx_impact.mp3', vol: 0.5},
  {at: 518, src: 'media/sfx_impact.mp3', vol: 0.46},
  {at: 2234, src: 'media/sfx_impact.mp3', vol: 0.55},
  {at: 3004, src: 'media/sfx_whoosh.mp3', vol: 0.4},
];

const STARTS: number[] = (() => {
  const arr: number[] = [];
  let acc = 0;
  for (const s of SCENES) {
    arr.push(acc);
    acc += s.dur;
  }
  return arr;
})();
export const DURATION_IN_FRAMES = STARTS[STARTS.length - 1] + SCENES[SCENES.length - 1].dur;

const easeInOut = Easing.bezier(0.22, 1, 0.36, 1);
const useLocal = () => useCurrentFrame();

const enterTransform = (frame: number, enter?: string) => {
  if (!enter) return {tx: 0, ty: 0, sc: 1, op: 1};
  const t = interpolate(frame, [0, 9], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: easeInOut});
  let tx = 0;
  let ty = 0;
  let sc = 1;
  if (enter === 'slideL') tx = (1 - t) * 100;
  if (enter === 'slideR') tx = -(1 - t) * 100;
  if (enter === 'slideUp') ty = (1 - t) * 100;
  if (enter === 'zoom') sc = 1 + (1 - t) * 0.5;
  const op = interpolate(frame, [0, 6], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return {tx, ty, sc, op};
};

// ---------------------------------------------------------------------------
const MediaBackground: React.FC<{cfg: MediaCfg; enter?: string}> = ({cfg, enter}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const p = interpolate(frame, [0, durationInFrames], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const isImg = cfg.type === 'img';
  const range = isImg ? 0.26 : 0.15;
  const effect = cfg.effect ?? 'in';
  const scale = effect === 'out' ? interpolate(p, [0, 1], [1 + range, 1]) : interpolate(p, [0, 1], [1, 1 + range]);
  let tx = 0;
  if (effect === 'panL') tx = interpolate(p, [0, 1], [3.5, -3.5]);
  if (effect === 'panR') tx = interpolate(p, [0, 1], [-3.5, 3.5]);
  const e = enterTransform(frame, enter);
  const opacity = interpolate(frame, [0, 5, durationInFrames - 5, durationInFrames], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) * e.op;
  const src = staticFile(cfg.src);
  const mediaStyle: React.CSSProperties = {width: '100%', height: '100%', objectFit: 'cover'};
  return (
    <AbsoluteFill style={{opacity}}>
      <AbsoluteFill style={{transform: `scale(${scale * e.sc}) translate(${tx + e.tx}%, ${e.ty}%)`, transformOrigin: 'center'}}>
        {isImg ? <Img src={src} style={mediaStyle} /> : <OffthreadVideo src={src} startFrom={cfg.from ?? 0} muted style={mediaStyle} />}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Grain: React.FC = () => {
  const frame = useCurrentFrame();
  const shift = (frame * 7) % 200;
  return (
    <AbsoluteFill style={{opacity: 0.045, mixBlendMode: 'overlay', backgroundImage: 'radial-gradient(rgba(255,255,255,0.9) 0.5px, transparent 0.6px)', backgroundSize: '3px 3px', backgroundPosition: `${shift}px ${shift}px`, pointerEvents: 'none'}} />
  );
};

const Treatment: React.FC = () => (
  <AbsoluteFill style={{pointerEvents: 'none'}}>
    <AbsoluteFill style={{backgroundImage: `linear-gradient(${C.line} 1px, transparent 1px), linear-gradient(90deg, ${C.line} 1px, transparent 1px)`, backgroundSize: '90px 90px', maskImage: 'radial-gradient(85% 65% at 50% 45%, black 20%, transparent 100%)', opacity: 0.6}} />
    <Grain />
  </AbsoluteFill>
);

// ---------------------------------------------------------------------------
const Caption: React.FC<{text: string; highlights?: string[]; size?: number; align?: 'center' | 'flex-start' | 'flex-end'; typewriter?: boolean; lineSync?: boolean; lineReveal?: number[]}> = ({text, highlights = [], size = 112, align = 'center', typewriter = false, lineSync = false, lineReveal}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const lines = text.split('|');
  const hset = highlights.map((h) => h.toLowerCase());
  const isHi = (w: string) => hset.includes(w.replace(/[.,—…-]/g, '').toLowerCase()) || hset.includes(w.toLowerCase());
  const lineOp: number[] = (() => {
    if (typewriter) return lines.map(() => 1);
    if (lineReveal && lineReveal.length === lines.length) {
      return lineReveal.map((rf) => interpolate(frame, [rf, rf + 8], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
    }
    if (!lineSync || lines.length < 2) return lines.map(() => 1);
    const lens = lines.map((l) => Math.max(1, l.length));
    const total = lens.reduce((a, b) => a + b, 0);
    let cum = 0;
    return lines.map((l, i) => {
      const start = (cum / total) * durationInFrames;
      cum += lens[i];
      return i === 0 ? 1 : interpolate(frame, [start - 2, start + 8], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
    });
  })();
  let wordIndex = 0;
  return (
    <div style={{display: 'flex', flexDirection: 'column', gap: 2, alignItems: align, width: '100%'}}>
      {lines.map((line, li) => (
        <div key={li} style={{display: 'flex', flexWrap: 'wrap', justifyContent: align === 'center' ? 'center' : align === 'flex-end' ? 'flex-end' : 'flex-start', gap: '0 18px', opacity: lineOp[li]}}>
          {line.split(' ').map((word, wi) => {
            const gi = wordIndex++;
            const op = typewriter ? interpolate(frame, [3 + gi * 2, 6 + gi * 2], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : 1;
            const hi = isHi(word);
            return (
              <span key={wi} style={{display: 'inline-block', fontFamily: HEAD, fontSize: size, lineHeight: 0.98, letterSpacing: 0.5, textTransform: 'uppercase', color: hi ? C.red : C.ink, opacity: op, textShadow: SH}}>
                {word}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};

const Kicker: React.FC<{children: React.ReactNode; delay?: number}> = ({children, delay = 4}) => {
  const frame = useLocal();
  const {fps} = useVideoConfig();
  const p = spring({frame: frame - delay, fps, config: {damping: 200}});
  return (
    <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 26, letterSpacing: 7, textTransform: 'uppercase', color: C.ink, opacity: p, transform: `translateY(${interpolate(p, [0, 1], [-12, 0])}px)`}}>
      {children}
    </div>
  );
};

// ---------------------------------------------------------------------------
const SceneHook: React.FC<{text: string; kicker?: string; highlights?: string[]; size?: number; reveal?: number[]}> = ({text, kicker, highlights, size = 92, reveal}) => (
  <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', padding: 84}}>
    {kicker ? <div style={{marginBottom: 44}}><Kicker>{kicker}</Kicker></div> : null}
    <Caption text={text} highlights={highlights} size={size} typewriter={false} lineReveal={reveal} />
  </AbsoluteFill>
);

const POS: Record<string, {jc: 'center' | 'flex-start' | 'flex-end'; ai: 'center' | 'flex-start' | 'flex-end'; al: 'center' | 'flex-start' | 'flex-end'; pt: number; pb: number}> = {
  center:     {jc: 'center',     ai: 'center',     al: 'center',     pt: 84,  pb: 84},
  upper:      {jc: 'flex-start', ai: 'center',     al: 'center',     pt: 300, pb: 84},
  lower:      {jc: 'flex-end',   ai: 'center',     al: 'center',     pt: 84,  pb: 360},
  left:       {jc: 'center',     ai: 'flex-start', al: 'flex-start', pt: 84,  pb: 84},
  right:      {jc: 'center',     ai: 'flex-end',   al: 'flex-end',   pt: 84,  pb: 84},
  upperLeft:  {jc: 'flex-start', ai: 'flex-start', al: 'flex-start', pt: 300, pb: 84},
  upperRight: {jc: 'flex-start', ai: 'flex-end',   al: 'flex-end',   pt: 190, pb: 84},
  lowerLeft:  {jc: 'flex-end',   ai: 'flex-start', al: 'flex-start', pt: 84,  pb: 320},
  lowerRight: {jc: 'flex-end',   ai: 'flex-end',   al: 'flex-end',   pt: 84,  pb: 320},
};
const SceneText: React.FC<{text: string; highlights?: string[]; size?: number; reveal?: number[]; pos?: string}> = ({text, highlights, size = 100, reveal, pos = 'center'}) => {
  const p = POS[pos] || POS.center;
  const sidey = pos !== 'center' && pos !== 'upper' && pos !== 'lower';
  return (
    <AbsoluteFill style={{justifyContent: p.jc, alignItems: p.ai, paddingLeft: 80, paddingRight: 80, paddingTop: p.pt, paddingBottom: p.pb}}>
      <div style={{maxWidth: sidey ? 740 : '100%'}}>
        <Caption text={text} highlights={highlights} size={size} align={p.al} typewriter={false} lineSync lineReveal={reveal} />
      </div>
    </AbsoluteFill>
  );
};

const SceneLines: React.FC<{text: string; highlights?: string[]; reveal?: number[]; mode?: string}> = ({text, highlights = [], reveal, mode}) => {
  const frame = useLocal();
  const lines = text.split('|');
  const hset = highlights.map((h) => h.toLowerCase());
  const useReveal = reveal && reveal.length === lines.length;
  const typewriter = mode === 'type' && !useReveal;
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'flex-start', padding: '0 96px'}}>
      <div style={{display: 'flex', flexDirection: 'column', gap: 20}}>
        {lines.map((l, i) => {
          const op = useReveal
            ? interpolate(frame, [reveal![i], reveal![i] + 8], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})
            : typewriter
            ? interpolate(frame, [3 + i * 8, 9 + i * 8], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})
            : 1;
          return (
            <div key={i} style={{opacity: op, fontFamily: HEAD, fontSize: 92, lineHeight: 0.98, letterSpacing: 0.5, textTransform: 'uppercase'}}>
              {l.split(' ').map((w, wi) => {
                const cw = w.replace(/[.,—…-]/g, '').toLowerCase();
                const hi = hset.includes(cw) || hset.includes(w.toLowerCase());
                return (
                  <span key={wi} style={{color: hi ? C.red : C.ink, textShadow: SH}}>
                    {w}
                    {wi < l.split(' ').length - 1 ? ' ' : ''}
                  </span>
                );
              })}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const SceneStat: React.FC<{stat: StatCfg}> = ({stat}) => {
  const frame = useLocal();
  const t = interpolate(frame, [4, 38], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: easeInOut});
  const shown = stat.value * t;
  const num = stat.decimals ? shown.toFixed(stat.decimals) : Math.round(shown).toLocaleString('en-US');
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', padding: 80}}>
      <div style={{textAlign: 'center'}}>
        {stat.pre ? <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 30, letterSpacing: 6, color: C.ink, textTransform: 'uppercase', marginBottom: 8}}>{stat.pre}</div> : null}
        <div style={{display: 'flex', alignItems: 'baseline', justifyContent: 'center'}}>
          {stat.prefix ? <span style={{fontFamily: HEAD, fontSize: 120, color: C.red, lineHeight: 1}}>{stat.prefix}</span> : null}
          <span style={{fontFamily: HEAD, fontSize: 150, color: C.red, lineHeight: 0.9, letterSpacing: 2, textShadow: SH}}>{num}</span>
          {stat.suffix ? <span style={{fontFamily: HEAD, fontSize: 120, color: C.red, lineHeight: 1, marginLeft: stat.suffix && stat.suffix.trim().length > 1 ? 18 : 3}}>{stat.suffix.trim()}</span> : null}
        </div>
        {stat.post ? <div style={{fontFamily: BODY, fontWeight: 600, fontSize: 46, color: C.ink, marginTop: 6, textTransform: 'uppercase', letterSpacing: 1}}>{stat.post}</div> : null}
      </div>
    </AbsoluteFill>
  );
};

const SceneImpact: React.FC<{text: string; redBg?: boolean}> = ({text, redBg}) => {
  const lines = text.split('|');
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', background: redBg ? 'radial-gradient(125% 90% at 50% 42%, #FF2E2E 0%, #E31E1E 62%, #C21414 100%)' : undefined}}>
      <div style={{position: 'relative', zIndex: 1, textAlign: 'center', fontFamily: HEAD, fontSize: 140, lineHeight: 0.92, letterSpacing: 1, textTransform: 'uppercase'}}>
        {lines.map((l, i) => (
          <div key={i} style={{color: redBg ? (i === 0 ? '#0A0A0A' : C.ink) : (i === lines.length - 1 ? C.red : C.ink), textShadow: redBg ? 'none' : SH}}>
            {l}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
const Hud: React.FC = () => {
  const frame = useCurrentFrame();
  const progress = frame / DURATION_IN_FRAMES;
  return (
    <>
      <div style={{position: 'absolute', top: 70, left: 80, display: 'flex', alignItems: 'center', gap: 14}}>
        <div style={{width: 11, height: 11, borderRadius: 11, background: C.sub}} />
        <span style={{fontFamily: BODY, fontWeight: 700, fontSize: 22, letterSpacing: 5, color: C.ink, textTransform: 'uppercase', textShadow: SH}}>The empire</span>
      </div>
      <div style={{position: 'absolute', bottom: 90, left: 80, right: 80, height: 3, borderRadius: 3, background: 'rgba(255,255,255,0.08)'}}>
        <div style={{height: '100%', width: `${progress * 100}%`, borderRadius: 3, background: C.sub}} />
      </div>
    </>
  );
};

const ANIMS = ['pop', 'slide', 'type', 'blur'];

const TextAnim: React.FC<{mode: string; children: React.ReactNode}> = ({mode, children}) => {
  const frame = useCurrentFrame();
  const {durationInFrames, fps} = useVideoConfig();
  const E = 11;
  const X = 9;
  const ein = interpolate(frame, [0, E], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: easeInOut});
  const eout = interpolate(frame, [durationInFrames - X, durationInFrames], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: easeInOut});
  let opacity = 1;
  let ty = 0;
  let sc = 1;
  let blur = 0;
  if (mode === 'pop') {
    const s = spring({frame, fps, config: {damping: 12, mass: 0.7, stiffness: 170}});
    sc = interpolate(s, [0, 1], [0.55, 1]) * interpolate(eout, [0, 1], [1, 1.3]);
    opacity = Math.min(ein * 1.6, 1) * (1 - eout);
  } else if (mode === 'slide') {
    ty = interpolate(ein, [0, 1], [170, 0]) + interpolate(eout, [0, 1], [0, -170]);
    opacity = ein * (1 - eout);
  } else if (mode === 'type') {
    opacity = Math.min(ein * 3, 1) * (1 - Math.min(eout * 2.2, 1));
  } else if (mode === 'blur') {
    blur = interpolate(ein, [0, 1], [28, 0]) + interpolate(eout, [0, 1], [0, 28]);
    sc = interpolate(ein, [0, 1], [1.1, 1]);
    opacity = ein * (1 - eout);
  }
  return (
    <AbsoluteFill style={{opacity, transform: `translateY(${ty}px) scale(${sc})`, filter: blur > 0.1 ? `blur(${blur}px)` : undefined, transformOrigin: 'center'}}>
      {children}
    </AbsoluteFill>
  );
};

const renderScene = (s: SceneDef, mode: string) => {
  switch (s.kind) {
    case 'hook':
      return <SceneHook text={s.text!} kicker={s.kicker} highlights={s.highlights} size={s.size} reveal={s.reveal} />;
    case 'lines':
      return <SceneLines text={s.text!} highlights={s.highlights} reveal={s.reveal} mode={mode} />;
    case 'text':
      return <SceneText text={s.text!} highlights={s.highlights} size={s.size} reveal={s.reveal} pos={s.pos} />;
    case 'stat':
      return <SceneStat stat={s.stat!} />;
    case 'impact':
      return <SceneImpact text={s.text!} redBg={s.redBg} />;
    default:
      return null;
  }
};

// ---------------------------------------------------------------------------
export const EmpireReel: React.FC = () => {
  const frame = useCurrentFrame();
  const globalOpacity = interpolate(frame, [0, 12, DURATION_IN_FRAMES - 16, DURATION_IN_FRAMES], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{backgroundColor: C.bg}}>
      {HAS_VOICEOVER ? <Audio src={staticFile('empire/voiceover.mp3')} /> : null}
      <Audio
        src={staticFile('empire/music.mp3')}
        volume={(f) => interpolate(f, [0, 20, DURATION_IN_FRAMES - 55, DURATION_IN_FRAMES], [0, 0.2, 0.2, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}
      />
      {SFX.map((s, i) => (
        <Sequence key={`sfx${i}`} from={s.at} durationInFrames={60} name={`sfx-${i}`}>
          <Audio src={staticFile(s.src)} volume={s.vol} />
        </Sequence>
      ))}
      <AbsoluteFill style={{opacity: globalOpacity}}>
        {SCENES.map((s, i) =>
          s.media ? (
            <Sequence key={`m${i}`} from={STARTS[i]} durationInFrames={s.dur} name={`bg-${i}-${s.kind}`}>
              <MediaBackground cfg={s.media} enter={s.enter} />
            </Sequence>
          ) : null,
        )}
        <Treatment />
        {SCENES.map((s, i) => {
          const TLEAD = 3;
          const tf = Math.max(0, STARTS[i] - TLEAD);
          const mode = ANIMS[i % ANIMS.length];
          return (
            <Sequence key={i} from={tf} durationInFrames={STARTS[i] + s.dur - tf} name={`${i}-${s.kind}-${mode}`}>
              <TextAnim mode={mode}>{renderScene(s, mode)}</TextAnim>
            </Sequence>
          );
        })}
        <Hud />
        <LogoWatermark />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const LogoWatermark: React.FC = () => (
  <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', pointerEvents: 'none'}}>
    <Img
      src={staticFile('media/logo.png')}
      style={{width: 330, height: 'auto', opacity: 0.45, marginBottom: 130, borderRadius: 0}}
    />
  </AbsoluteFill>
);
