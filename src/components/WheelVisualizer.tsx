import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import {
  VISUALIZER_COLORS,
  VISUALIZER_WHEELS,
  VisualizerCarColor,
  VisualizerWheelDesign,
} from '../data/catalog';
import { EASE_LUXURY, formatUAH, MagneticButton, RevealBlock } from './MotionPrimitives';

interface WheelVisualizerProps {
  onSelectWheelInCatalog: (brand: string) => void;
}

type BodyTypeId = 'sedan' | 'hatchback' | 'suv';

const BODY_TYPES: {
  id: BodyTypeId;
  label: string;
  subtitle: string;
  wheelRadius: number;
  rearX: number;
  frontX: number;
  wheelY: number;
}[] = [
  {
    id: 'sedan',
    label: 'Седан',
    subtitle: 'Сучасний 4-дверний седан · R18 – R21',
    wheelRadius: 59,
    rearX: 252,
    frontX: 708,
    wheelY: 244,
  },
  {
    id: 'hatchback',
    label: 'Хетчбек',
    subtitle: 'Динамічний 5-дверний хетчбек · R17 – R20',
    wheelRadius: 59,
    rearX: 266,
    frontX: 698,
    wheelY: 244,
  },
  {
    id: 'suv',
    label: 'Джип / SUV',
    subtitle: 'Повнорозмірний позашляховик · R19 – R22',
    wheelRadius: 65,
    rearX: 250,
    frontX: 710,
    wheelY: 240,
  },
];

function WheelSpokesSvg({
  wheel,
  cx,
  cy,
  radius,
}: {
  wheel: VisualizerWheelDesign;
  cx: number;
  cy: number;
  radius: number;
}) {
  const innerR = radius * 0.24;
  const outerRimR = radius * 0.87;
  const tireR = radius;

  const renderSpokes = () => {
    switch (wheel.spokeStyle) {
      case 'y-spoke': {
        return Array.from({ length: 5 }).map((_, i) => {
          const angle = (i * 72 - 90) * (Math.PI / 180);
          const aLeft = angle - 0.24;
          const aRight = angle + 0.24;
          const midR = radius * 0.45;
          const xMid = cx + Math.cos(angle) * midR;
          const yMid = cy + Math.sin(angle) * midR;
          const x1 = cx + Math.cos(aLeft) * outerRimR;
          const y1 = cy + Math.sin(aLeft) * outerRimR;
          const x2 = cx + Math.cos(aRight) * outerRimR;
          const y2 = cy + Math.sin(aRight) * outerRimR;
          return (
            <g key={i} stroke={wheel.finishHex} strokeWidth={3.2} strokeLinecap="round">
              <line x1={cx} y1={cy} x2={xMid} y2={yMid} />
              <line x1={xMid} y1={yMid} x2={x1} y2={y1} />
              <line x1={xMid} y1={yMid} x2={x2} y2={y2} />
            </g>
          );
        });
      }
      case 'monoblock-10': {
        return Array.from({ length: 10 }).map((_, i) => {
          const angle = (i * 36 - 90) * (Math.PI / 180);
          const x2 = cx + Math.cos(angle) * outerRimR;
          const y2 = cy + Math.sin(angle) * outerRimR;
          return (
            <line
              key={i}
              x1={cx}
              y1={cy}
              x2={x2}
              y2={y2}
              stroke={wheel.finishHex}
              strokeWidth={2.5}
              strokeLinecap="round"
            />
          );
        });
      }
      case 'mesh': {
        return Array.from({ length: 7 }).map((_, i) => {
          const angle = (i * (360 / 7) - 90) * (Math.PI / 180);
          const xM = cx + Math.cos(angle) * (radius * 0.38);
          const yM = cy + Math.sin(angle) * (radius * 0.38);
          const xL = cx + Math.cos(angle - 0.19) * outerRimR;
          const yL = cy + Math.sin(angle - 0.19) * outerRimR;
          const xR = cx + Math.cos(angle + 0.19) * outerRimR;
          const yR = cy + Math.sin(angle + 0.19) * outerRimR;
          return (
            <g key={i} stroke={wheel.finishHex} strokeWidth={2.4} strokeLinecap="round">
              <line x1={cx} y1={cy} x2={xM} y2={yM} />
              <line x1={xM} y1={yM} x2={xL} y2={yL} />
              <line x1={xM} y1={yM} x2={xR} y2={yR} />
            </g>
          );
        });
      }
      case 'turbine': {
        return Array.from({ length: 10 }).map((_, i) => {
          const angle = (i * 36 - 90) * (Math.PI / 180);
          const xCtrl = cx + Math.cos(angle + 0.35) * (radius * 0.56);
          const yCtrl = cy + Math.sin(angle + 0.35) * (radius * 0.56);
          const xEnd = cx + Math.cos(angle + 0.14) * outerRimR;
          const yEnd = cy + Math.sin(angle + 0.14) * outerRimR;
          return (
            <path
              key={i}
              d={`M ${cx} ${cy} Q ${xCtrl} ${yCtrl} ${xEnd} ${yEnd}`}
              fill="none"
              stroke={wheel.finishHex}
              strokeWidth={2.8}
              strokeLinecap="round"
            />
          );
        });
      }
      case 'five-split': {
        return Array.from({ length: 5 }).map((_, i) => {
          const angle = (i * 72 - 90) * (Math.PI / 180);
          const offset = 0.12;
          const x1a = cx + Math.cos(angle - offset) * innerR;
          const y1a = cy + Math.sin(angle - offset) * innerR;
          const x2a = cx + Math.cos(angle - offset * 0.9) * outerRimR;
          const y2a = cy + Math.sin(angle - offset * 0.9) * outerRimR;
          const x1b = cx + Math.cos(angle + offset) * innerR;
          const y1b = cy + Math.sin(angle + offset) * innerR;
          const x2b = cx + Math.cos(angle + offset * 0.9) * outerRimR;
          const y2b = cy + Math.sin(angle + offset * 0.9) * outerRimR;
          return (
            <g key={i} stroke={wheel.finishHex} strokeWidth={3} strokeLinecap="round">
              <line x1={x1a} y1={y1a} x2={x2a} y2={y2a} />
              <line x1={x1b} y1={y1b} x2={x2b} y2={y2b} />
            </g>
          );
        });
      }
      case 'aero': {
        return (
          <g>
            <circle cx={cx} cy={cy} r={radius * 0.65} fill={wheel.finishHex} opacity={0.9} />
            {Array.from({ length: 12 }).map((_, i) => {
              const angle = (i * 30 - 90) * (Math.PI / 180);
              const x1 = cx + Math.cos(angle) * (radius * 0.65);
              const y1 = cy + Math.sin(angle) * (radius * 0.65);
              const x2 = cx + Math.cos(angle) * outerRimR;
              const y2 = cy + Math.sin(angle) * outerRimR;
              return (
                <line
                  key={i}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={wheel.rimHex}
                  strokeWidth={2.5}
                />
              );
            })}
          </g>
        );
      }
    }
  };

  return (
    <g>
      {/* Low-profile tire tread & sidewall */}
      <circle cx={cx} cy={cy} r={tireR} fill="#0D0D10" stroke="#26262B" strokeWidth={1.6} />
      <circle cx={cx} cy={cy} r={tireR - 4} fill="none" stroke="#1B1B20" strokeWidth={1} />
      {/* Ventilated brake disc */}
      <circle cx={cx} cy={cy} r={radius * 0.74} fill="#141418" />
      <circle cx={cx} cy={cy} r={radius * 0.61} fill="#2A2A31" stroke="#44444E" strokeWidth={1.2} />
      <circle
        cx={cx}
        cy={cy}
        r={radius * 0.48}
        fill="none"
        stroke="#1C1C22"
        strokeWidth={1.2}
        strokeDasharray="2 5"
      />
      {/* Amber brake caliper */}
      <path
        d={`M ${cx + radius * 0.34} ${cy - radius * 0.42} A ${radius * 0.54} ${radius * 0.54} 0 0 1 ${cx + radius * 0.52} ${cy + radius * 0.16}`}
        fill="none"
        stroke="#F5A524"
        strokeWidth={7.5}
        strokeLinecap="round"
      />
      {/* Outer alloy rim lip */}
      <circle cx={cx} cy={cy} r={outerRimR} fill="none" stroke={wheel.rimHex} strokeWidth={3.5} />
      <circle cx={cx} cy={cy} r={outerRimR - 2} fill="none" stroke={wheel.finishHex} strokeWidth={1.5} />
      {/* Spokes */}
      {renderSpokes()}
      {/* Center cap & 5 lug bolts */}
      <circle cx={cx} cy={cy} r={innerR} fill="#121214" stroke={wheel.finishHex} strokeWidth={2} />
      {Array.from({ length: 5 }).map((_, i) => {
        const a = (i * 72 - 90) * (Math.PI / 180);
        return (
          <circle
            key={i}
            cx={cx + Math.cos(a) * (innerR * 0.62)}
            cy={cy + Math.sin(a) * (innerR * 0.62)}
            r={1.3}
            fill="#A1A1AA"
          />
        );
      })}
      <circle cx={cx} cy={cy} r={3.5} fill="#F5A524" />
    </g>
  );
}

/* 1. Modern Executive / Sport Sedan Silhouette */
function ModernSedanBody({ color }: { color: VisualizerCarColor }) {
  return (
    <g>
      {/* Rear diffuser, side aero skirt, front splitter */}
      <path
        d="M 96 232 L 176 242 L 176 250 L 94 242 Z"
        fill="#141417"
        stroke="rgba(255,255,255,0.08)"
        strokeWidth="1"
      />
      <path
        d="M 326 244 L 636 244 L 634 254 L 328 254 Z"
        fill="#121215"
        stroke="rgba(255,255,255,0.1)"
        strokeWidth="1"
      />
      <path
        d="M 782 244 L 886 242 L 892 250 L 782 252 Z"
        fill="#141417"
        stroke="rgba(255,255,255,0.1)"
        strokeWidth="1"
      />

      {/* Main Modern 4-Door Sedan Body */}
      <path
        d="M 104 234
           L 96 196
           L 110 158
           L 136 146
           L 234 128
           C 308 78, 404 64, 526 68
           C 586 70, 628 96, 668 130
           C 748 137, 816 148, 868 166
           C 886 172, 892 192, 888 216
           L 882 240
           L 784 247
           A 76 76 0 0 0 632 247
           L 328 247
           A 76 76 0 0 0 176 247
           L 114 242 Z"
        fill="url(#carBodyGrad)"
        stroke="rgba(255,255,255,0.18)"
        strokeWidth="1.5"
      />

      {/* Specular hood & shoulder reflections */}
      <path
        d="M 136 148 C 210 138, 286 135, 344 139 C 280 154, 198 158, 126 158 Z"
        fill="rgba(255,255,255,0.08)"
      />
      <path
        d="M 664 132 C 740 139, 808 149, 858 164 C 804 156, 732 148, 660 142 Z"
        fill="rgba(255,255,255,0.12)"
      />

      {/* 4-Door Sedan Greenhouse */}
      <path
        d="M 254 128
           C 316 82, 406 74, 520 77
           C 574 79, 616 101, 650 132
           L 462 135
           L 254 128 Z"
        fill="url(#glassGrad)"
        stroke="rgba(255,255,255,0.14)"
        strokeWidth="1.2"
      />
      {/* B-pillar + C-pillar window frame */}
      <path d="M 454 76 L 467 76 L 462 135 L 448 135 Z" fill="#0B0B0E" />
      <path d="M 338 92 L 332 130" stroke="rgba(255,255,255,0.1)" strokeWidth="1.2" />

      {/* Beltline crease & door shut-line */}
      <path
        d="M 132 162 C 296 156, 560 154, 838 168"
        fill="none"
        stroke="rgba(255,255,255,0.2)"
        strokeWidth="1.2"
      />
      <path
        d="M 458 138 L 454 236"
        fill="none"
        stroke="rgba(0,0,0,0.35)"
        strokeWidth="1.2"
      />
      <path
        d="M 346 206 L 604 202 L 614 218 L 352 220 Z"
        fill="rgba(0,0,0,0.2)"
      />

      {/* Flush Door Handles & Aero Mirror */}
      <rect x="364" y="156" width="26" height="4.5" rx="2.2" fill="rgba(255,255,255,0.28)" />
      <rect x="524" y="155" width="26" height="4.5" rx="2.2" fill="rgba(255,255,255,0.28)" />
      <path
        d="M 596 130 L 620 121 C 628 121, 632 126, 628 133 L 602 137 Z"
        fill={color.bodyHex}
        stroke="rgba(255,255,255,0.22)"
        strokeWidth="1"
      />

      {/* Sharp Matrix LED Headlight */}
      <path
        d="M 812 160 L 874 168 L 866 180 L 804 172 Z"
        fill="#0D0D10"
        stroke="rgba(255,255,255,0.16)"
        strokeWidth="1"
      />
      <path
        d="M 818 166 L 866 172"
        stroke="#F5F5F4"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M 848 175 L 865 177"
        stroke="#F5A524"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Sleek LED Taillight Bar */}
      <path
        d="M 102 158 L 146 160 L 140 174 L 98 172 Z"
        fill="#101014"
      />
      <path
        d="M 103 165 L 141 167"
        stroke="#EF4444"
        strokeWidth="3.5"
        strokeLinecap="round"
      />

      {/* Wheel Well Arches */}
      <circle cx="252" cy="244" r="69" fill="#070708" />
      <circle cx="708" cy="244" r="69" fill="#070708" />
    </g>
  );
}

/* 2. Modern Sport / City 5-Door Hatchback Silhouette */
function ModernHatchbackBody({ color }: { color: VisualizerCarColor }) {
  return (
    <g>
      {/* Gloss-black rear diffuser, side skirts & front splitter */}
      <path
        d="M 164 236 L 204 244 L 204 252 L 158 244 Z"
        fill="#121215"
        stroke="rgba(255,255,255,0.08)"
        strokeWidth="1"
      />
      <path
        d="M 336 244 L 626 244 L 624 254 L 338 254 Z"
        fill="#121215"
        stroke="rgba(255,255,255,0.1)"
        strokeWidth="1"
      />
      <path
        d="M 772 244 L 848 242 L 854 250 L 772 252 Z"
        fill="#121215"
        stroke="rgba(255,255,255,0.1)"
        strokeWidth="1"
      />

      {/* Integrated Roof Spoiler */}
      <path
        d="M 184 82 L 228 74 L 236 86 L 188 94 Z"
        fill="#111114"
        stroke="rgba(255,255,255,0.14)"
        strokeWidth="1"
      />

      {/* Main Modern 5-Door Hatchback Body */}
      <path
        d="M 172 234
           L 164 188
           C 164 156, 178 122, 206 86
           C 242 74, 344 68, 492 70
           C 554 71, 598 96, 636 132
           C 708 137, 774 148, 826 168
           C 844 176, 850 198, 846 222
           L 838 242
           L 774 246
           A 76 76 0 0 0 622 246
           L 342 246
           A 76 76 0 0 0 190 246
           L 172 242 Z"
        fill="url(#carBodyGrad)"
        stroke="rgba(255,255,255,0.18)"
        strokeWidth="1.5"
      />

      {/* Hatchback Greenhouse */}
      <path
        d="M 222 134
           C 234 106, 256 84, 304 81
           L 486 80
           C 540 82, 582 104, 616 134
           L 452 137
           L 222 134 Z"
        fill="url(#glassGrad)"
        stroke="rgba(255,255,255,0.14)"
        strokeWidth="1.2"
      />
      {/* Gloss-black B-pillar */}
      <path d="M 442 80 L 455 80 L 450 137 L 436 137 Z" fill="#0B0B0E" />
      <path d="M 326 83 L 318 134" stroke="rgba(255,255,255,0.09)" strokeWidth="1.2" />

      {/* Dynamic rising hatchback side crease */}
      <path
        d="M 192 162 C 330 156, 540 154, 796 172"
        fill="none"
        stroke="rgba(255,255,255,0.22)"
        strokeWidth="1.3"
      />
      <path
        d="M 446 140 L 442 238"
        fill="none"
        stroke="rgba(0,0,0,0.35)"
        strokeWidth="1.2"
      />
      <path
        d="M 358 206 L 592 200 L 604 218 L 364 220 Z"
        fill="rgba(0,0,0,0.2)"
      />

      {/* Door Handles & Side Mirror */}
      <rect x="358" y="156" width="24" height="4.5" rx="2.2" fill="rgba(255,255,255,0.28)" />
      <rect x="508" y="156" width="24" height="4.5" rx="2.2" fill="rgba(255,255,255,0.28)" />
      <path
        d="M 566 131 L 590 122 C 598 122, 602 127, 598 134 L 572 138 Z"
        fill={color.bodyHex}
        stroke="rgba(255,255,255,0.22)"
        strokeWidth="1"
      />

      {/* Sharp Hatchback LED Headlight */}
      <path
        d="M 768 162 L 832 172 L 824 184 L 760 174 Z"
        fill="#0D0D10"
        stroke="rgba(255,255,255,0.16)"
        strokeWidth="1"
      />
      <path d="M 774 168 L 824 176" stroke="#F5F5F4" strokeWidth="2.8" strokeLinecap="round" />

      {/* Compact LED Taillight */}
      <path d="M 168 152 L 210 156 L 204 174 L 166 170 Z" fill="#101014" />
      <path d="M 170 161 L 204 164" stroke="#EF4444" strokeWidth="3.8" strokeLinecap="round" />

      {/* Wheel Well Arches */}
      <circle cx="266" cy="244" r="69" fill="#070708" />
      <circle cx="698" cy="244" r="69" fill="#070708" />
    </g>
  );
}

/* 3. Modern SUV / Jeep Silhouette */
function ModernSuvBody({ color }: { color: VisualizerCarColor }) {
  return (
    <g>
      {/* Roof Rails */}
      <path
        d="M 218 52 C 300 45, 450 45, 534 52"
        fill="none"
        stroke="#3F3F46"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <line x1="254" y1="50" x2="254" y2="57" stroke="#3F3F46" strokeWidth="3" />
      <line x1="502" y1="50" x2="502" y2="57" stroke="#3F3F46" strokeWidth="3" />

      {/* Rear skid-plate bumper & rugged side step/rocker */}
      <path
        d="M 98 214 L 170 226 L 170 238 L 106 232 Z"
        fill="#141418"
        stroke="rgba(255,255,255,0.1)"
        strokeWidth="1"
      />
      <path
        d="M 330 228 L 630 228 L 628 242 L 332 242 Z"
        fill="#151519"
        stroke="rgba(255,255,255,0.12)"
        strokeWidth="1"
      />
      <path
        d="M 790 228 L 882 224 L 876 238 L 790 240 Z"
        fill="#141418"
        stroke="rgba(255,255,255,0.1)"
        strokeWidth="1"
      />

      {/* Main Commanding Full-Size SUV Body */}
      <path
        d="M 104 216
           L 104 148
           L 132 76
           C 172 56, 300 50, 524 54
           C 584 56, 622 86, 658 118
           C 736 120, 816 128, 868 142
           C 884 148, 890 174, 886 206
           L 878 228
           L 794 234
           A 84 84 0 0 0 626 234
           L 334 234
           A 84 84 0 0 0 166 234
           L 114 226 Z"
        fill="url(#carBodyGrad)"
        stroke="rgba(255,255,255,0.18)"
        strokeWidth="1.5"
      />

      {/* SUV 3-Window Tall Greenhouse */}
      <path
        d="M 164 114
           L 182 72
           C 232 64, 380 62, 514 66
           C 566 68, 606 90, 640 118
           L 440 120
           L 164 114 Z"
        fill="url(#glassGrad)"
        stroke="rgba(255,255,255,0.14)"
        strokeWidth="1.2"
      />
      {/* Pillars */}
      <path d="M 434 64 L 448 64 L 442 120 L 428 120 Z" fill="#0B0B0E" />
      <path d="M 276 66 L 288 66 L 280 116 L 268 116 Z" fill="#0B0B0E" />

      {/* Strong SUV Horizontal Shoulder Line & Fender Creases */}
      <path
        d="M 122 134 C 310 128, 610 128, 858 144"
        fill="none"
        stroke="rgba(255,255,255,0.22)"
        strokeWidth="1.4"
      />
      <path
        d="M 438 124 L 434 224"
        fill="none"
        stroke="rgba(0,0,0,0.35)"
        strokeWidth="1.2"
      />

      {/* Handles & Large SUV Mirror */}
      <rect x="346" y="142" width="28" height="5" rx="2.5" fill="rgba(255,255,255,0.3)" />
      <rect x="524" y="142" width="28" height="5" rx="2.5" fill="rgba(255,255,255,0.3)" />
      <path
        d="M 594 116 L 622 106 C 632 106, 636 113, 632 121 L 602 125 Z"
        fill={color.bodyHex}
        stroke="rgba(255,255,255,0.24)"
        strokeWidth="1"
      />

      {/* Muscular LED Headlight Signature */}
      <path
        d="M 818 142 L 878 148 L 872 168 L 812 162 Z"
        fill="#0D0D10"
        stroke="rgba(255,255,255,0.16)"
        strokeWidth="1"
      />
      <path d="M 824 150 L 872 154" stroke="#F5F5F4" strokeWidth="3" strokeLinecap="round" />
      <path d="M 824 158 L 866 161" stroke="#F5A524" strokeWidth="2.2" strokeLinecap="round" />

      {/* Rear Vertical/Horizontal SUV LED Taillight */}
      <path d="M 105 130 L 144 134 L 138 156 L 105 152 Z" fill="#101014" />
      <path d="M 108 139 L 138 142" stroke="#EF4444" strokeWidth="4" strokeLinecap="round" />

      {/* Protective Dark Wheel Arch Cladding */}
      <path
        d="M 164 236 A 86 86 0 0 1 336 236"
        fill="none"
        stroke="#16161B"
        strokeWidth="10"
      />
      <path
        d="M 624 236 A 86 86 0 0 1 796 236"
        fill="none"
        stroke="#16161B"
        strokeWidth="10"
      />

      {/* Wheel Well Arches */}
      <circle cx="250" cy="240" r="76" fill="#070708" />
      <circle cx="710" cy="240" r="76" fill="#070708" />
    </g>
  );
}

export function WheelVisualizer({ onSelectWheelInCatalog }: WheelVisualizerProps) {
  const prefersReduced = useReducedMotion();
  const [selectedBodyId, setSelectedBodyId] = useState<BodyTypeId>('sedan');
  const [selectedColor, setSelectedColor] = useState(VISUALIZER_COLORS[1]);
  const [selectedWheel, setSelectedWheel] = useState(VISUALIZER_WHEELS[0]);

  const activeBody =
    BODY_TYPES.find((b) => b.id === selectedBodyId) ?? BODY_TYPES[0];

  return (
    <section className="relative py-16 lg:py-24 border-t border-white/[0.08]">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <RevealBlock>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#F5A524]">
                Конфігуратор примірки
              </p>
              <h2
                style={{ textWrap: 'balance' }}
                className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#F5F5F4]"
              >
                Примірте диски за типом кузова
              </h2>
            </div>
            <p className="text-sm text-[#A1A1AA] max-w-md">
              Перемикайтеся між седаном, хетчбеком та джипом, обирайте відтінок кузова та
              дизайн дисків, щоб візуально оцінити посадку на авто.
            </p>
          </div>
        </RevealBlock>

        <RevealBlock delay={0.1}>
          <div className="rounded-2xl bg-[#121214] border border-white/[0.08] p-5 sm:p-8 lg:p-10 overflow-hidden">
            {/* Body Type & Color Picker Bar */}
            <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-5 pb-6 border-b border-white/[0.08]">
              {/* Body Type Switcher */}
              <div
                role="tablist"
                aria-label="Тип кузова автомобіля"
                className="inline-flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#0A0A0B] border border-white/[0.08] w-fit"
              >
                {BODY_TYPES.map((body) => {
                  const active = body.id === selectedBodyId;
                  return (
                    <button
                      key={body.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedBodyId(body.id)}
                      className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-[#F5A524] text-[#0A0A0B] font-semibold'
                          : 'text-[#A1A1AA] hover:text-[#F5F5F4]'
                      }`}
                    >
                      {body.label}
                    </button>
                  );
                })}
              </div>

              {/* Car Body Color Picker */}
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs uppercase tracking-wider text-[#A1A1AA]">
                  Колір:
                </span>
                {VISUALIZER_COLORS.map((color) => {
                  const active = color.id === selectedColor.id;
                  return (
                    <button
                      key={color.id}
                      type="button"
                      onClick={() => setSelectedColor(color)}
                      aria-label={`Колір кузова: ${color.name}`}
                      title={color.name}
                      className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full border transition-transform cursor-pointer ${
                        active
                          ? 'scale-110 ring-2 ring-[#F5A524] ring-offset-2 ring-offset-[#121214] border-white'
                          : 'border-white/20 hover:scale-105'
                      }`}
                      style={{
                        background: `linear-gradient(135deg, ${color.highlightHex}, ${color.bodyHex})`,
                      }}
                    />
                  );
                })}
                <span className="text-xs font-medium text-[#F5F5F4] ml-1">
                  {selectedColor.name}
                </span>
              </div>
            </div>

            {/* Sub-bar: Selected Body & Wheel Info */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-4 text-xs text-[#A1A1AA]">
              <span className="font-mono">{activeBody.subtitle}</span>
              <span className="font-mono tabular-nums">
                Обраний диск:{' '}
                <strong className="text-[#F5A524] font-medium">
                  {selectedWheel.brand} {selectedWheel.name}
                </strong>
              </span>
            </div>

            {/* Interactive SVG Stage */}
            <div className="relative py-6 sm:py-10 flex items-center justify-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 bottom-8 h-24 rounded-full bg-[#F5A524]/[0.06] blur-3xl"
              />
              <svg
                viewBox="0 0 960 355"
                className="w-full max-w-[900px] h-auto select-none"
                role="img"
                aria-label={`${activeBody.label} кольору ${selectedColor.name} з дисками ${selectedWheel.brand} ${selectedWheel.name}`}
              >
                <defs>
                  <linearGradient id="carBodyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor={selectedColor.highlightHex} />
                    <stop offset="52%" stopColor={selectedColor.bodyHex} />
                    <stop offset="100%" stopColor={selectedColor.shadowHex} />
                  </linearGradient>
                  <linearGradient id="glassGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#262830" />
                    <stop offset="100%" stopColor="#070709" />
                  </linearGradient>
                  <radialGradient id="groundShadow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#000000" stopOpacity="0.92" />
                    <stop offset="100%" stopColor="#000000" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Floor horizon line & shadow */}
                <ellipse cx="485" cy="306" rx="420" ry="22" fill="url(#groundShadow)" />
                <line
                  x1="30"
                  y1="305"
                  x2="930"
                  y2="305"
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="1"
                />

                {/* Composite Body Silhouette */}
                <AnimatePresence mode="wait">
                  <motion.g
                    key={selectedBodyId}
                    initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.25, ease: EASE_LUXURY }}
                  >
                    {selectedBodyId === 'sedan' && (
                      <ModernSedanBody color={selectedColor} />
                    )}
                    {selectedBodyId === 'hatchback' && (
                      <ModernHatchbackBody color={selectedColor} />
                    )}
                    {selectedBodyId === 'suv' && (
                      <ModernSuvBody color={selectedColor} />
                    )}
                  </motion.g>
                </AnimatePresence>

                {/* Animated Swappable Front & Rear Wheels */}
                <AnimatePresence mode="wait">
                  <motion.g
                    key={`${selectedBodyId}-${selectedWheel.id}`}
                    initial={prefersReduced ? false : { opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.92 }}
                    transition={{ duration: 0.25, ease: EASE_LUXURY }}
                  >
                    <WheelSpokesSvg
                      wheel={selectedWheel}
                      cx={activeBody.rearX}
                      cy={activeBody.wheelY}
                      radius={activeBody.wheelRadius}
                    />
                    <WheelSpokesSvg
                      wheel={selectedWheel}
                      cx={activeBody.frontX}
                      cy={activeBody.wheelY}
                      radius={activeBody.wheelRadius}
                    />
                  </motion.g>
                </AnimatePresence>
              </svg>
            </div>

            {/* Wheel Options Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-4 border-t border-white/[0.08]">
              {VISUALIZER_WHEELS.map((wheel) => {
                const active = wheel.id === selectedWheel.id;
                return (
                  <button
                    key={wheel.id}
                    type="button"
                    onClick={() => setSelectedWheel(wheel)}
                    className={`flex flex-col items-start gap-2 rounded-xl p-3 text-left border transition-all cursor-pointer ${
                      active
                        ? 'bg-[#1A1A1D] border-[#F5A524]/70 shadow-[0_0_24px_rgba(245,165,36,0.12)]'
                        : 'bg-[#0A0A0B] border-white/[0.06] hover:border-white/20'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <svg viewBox="0 0 80 80" className="w-11 h-11">
                        <WheelSpokesSvg wheel={wheel} cx={40} cy={40} radius={34} />
                      </svg>
                      <span className="text-[11px] font-mono text-[#A1A1AA]">
                        {wheel.diameterLabel}
                      </span>
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                        {wheel.brand}
                      </p>
                      <p className="text-xs font-semibold text-[#F5F5F4] truncate max-w-[140px]">
                        {wheel.name}
                      </p>
                      <p className="text-xs font-mono tabular-nums text-[#F5A524] mt-0.5">
                        від {formatUAH(wheel.priceFrom)}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs text-[#A1A1AA]">
                * Доступна точна підгонка вильоту (ET), розболтування (PCD) та
                центрувальних кілець під параметри вашого автомобіля.
              </p>
              <MagneticButton
                variant="secondary"
                onClick={() => onSelectWheelInCatalog(selectedWheel.brand)}
              >
                <span>Знайти {selectedWheel.brand} у каталозі</span>
                <ArrowRight className="w-4 h-4 text-[#F5A524]" />
              </MagneticButton>
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
