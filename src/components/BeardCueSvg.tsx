import React from 'react';
import type { LocaleData } from '../i18n/types';
import type {
  BeardStyleId,
  FaceShapeId,
  HairstyleId,
  HairTypeId,
  MustacheStyleId,
} from '../types/style';

interface BeardCueSvgProps {
  faceShape: FaceShapeId;
  hairType: HairTypeId;
  beardId: BeardStyleId;
  mustacheId: MustacheStyleId;
  hairstyleId: HairstyleId;
  showGuides: boolean;
  labels: LocaleData['svg'];
}

const FACE_PATHS: Record<
  FaceShapeId,
  {
    contour: string;
    foreheadY: number;
    foreheadHalfW: number;
    cheekY: number;
    cheekHalfW: number;
    jawY: number;
    jawHalfW: number;
    chinY: number;
    topY: number;
  }
> = {
  oval: {
    contour:
      'M 136 168 C 136 106, 284 106, 284 168 C 286 226, 274 282, 248 314 C 232 334, 218 342, 210 342 C 202 342, 188 334, 172 314 C 146 282, 134 226, 136 168 Z',
    foreheadY: 146,
    foreheadHalfW: 66,
    cheekY: 212,
    cheekHalfW: 74,
    jawY: 288,
    jawHalfW: 55,
    chinY: 342,
    topY: 106,
  },
  round: {
    contour:
      'M 130 182 C 130 118, 290 118, 290 182 C 296 238, 284 288, 256 314 C 238 330, 222 334, 210 334 C 198 334, 182 330, 164 314 C 136 288, 124 238, 130 182 Z',
    foreheadY: 152,
    foreheadHalfW: 70,
    cheekY: 218,
    cheekHalfW: 82,
    jawY: 286,
    jawHalfW: 64,
    chinY: 334,
    topY: 118,
  },
  square: {
    contour:
      'M 132 162 C 132 108, 288 108, 288 162 L 284 268 C 282 294, 270 314, 250 326 L 222 336 L 198 336 L 170 326 C 150 314, 138 294, 136 268 Z',
    foreheadY: 145,
    foreheadHalfW: 74,
    cheekY: 212,
    cheekHalfW: 76,
    jawY: 288,
    jawHalfW: 70,
    chinY: 336,
    topY: 108,
  },
  oblong: {
    contour:
      'M 144 162 C 144 96, 276 96, 276 162 L 274 274 C 272 308, 252 336, 228 348 L 210 354 L 192 348 C 168 336, 148 308, 146 274 Z',
    foreheadY: 142,
    foreheadHalfW: 62,
    cheekY: 214,
    cheekHalfW: 65,
    jawY: 296,
    jawHalfW: 54,
    chinY: 354,
    topY: 96,
  },
  diamond: {
    contour:
      'M 152 152 C 160 108, 260 108, 268 152 L 290 214 C 292 224, 286 244, 266 284 C 246 320, 224 342, 210 344 C 196 342, 174 320, 154 284 C 134 244, 128 224, 130 214 Z',
    foreheadY: 146,
    foreheadHalfW: 54,
    cheekY: 214,
    cheekHalfW: 80,
    jawY: 288,
    jawHalfW: 52,
    chinY: 344,
    topY: 108,
  },
  heart: {
    contour:
      'M 128 156 C 128 106, 292 106, 292 156 C 290 206, 278 256, 250 304 C 232 332, 220 342, 210 342 C 200 342, 188 332, 170 304 C 142 256, 130 206, 128 156 Z',
    foreheadY: 144,
    foreheadHalfW: 78,
    cheekY: 210,
    cheekHalfW: 71,
    jawY: 288,
    jawHalfW: 48,
    chinY: 342,
    topY: 106,
  },
};

export const BeardCueSvg: React.FC<BeardCueSvgProps> = ({
  faceShape,
  hairType,
  beardId,
  mustacheId,
  hairstyleId,
  showGuides,
  labels,
}) => {
  const geom = FACE_PATHS[faceShape];
  const topCrownY = geom.topY;

  const renderHair = () => {
    const sideWidth =
      hairstyleId === 'medium_wavy_flow'
        ? 14
        : hairstyleId === 'classic_side_part'
          ? 8
          : 4;
    const crownBoost =
      hairstyleId === 'volume_quiff_taper'
        ? 44
        : hairstyleId === 'textured_crop_fade'
          ? 24
          : hairstyleId === 'classic_side_part'
            ? 28
            : hairstyleId === 'brushed_crew_cut'
              ? 22
              : hairstyleId === 'medium_wavy_flow'
                ? 30
                : 10;

    const topPeakY = Math.max(44, topCrownY - crownBoost);
    const leftX = 210 - geom.foreheadHalfW - sideWidth;
    const rightX = 210 + geom.foreheadHalfW + sideWidth;
    const templeY = geom.foreheadY + 34;

    if (hairstyleId === 'sharp_buzz_lineup') {
      return (
        <g>
          <path
            d={`M ${210 - geom.foreheadHalfW - 2} ${templeY} C ${210 - geom.foreheadHalfW} ${topCrownY - 8}, ${210 + geom.foreheadHalfW} ${topCrownY - 8}, ${210 + geom.foreheadHalfW + 2} ${templeY} L ${210 + geom.foreheadHalfW - 4} ${geom.foreheadY - 8} L ${210 - geom.foreheadHalfW + 4} ${geom.foreheadY - 8} Z`}
            fill="#1E293B"
            opacity={0.86}
          />
        </g>
      );
    }

    if (hairstyleId === 'volume_quiff_taper') {
      return (
        <g>
          <path
            d={`M ${leftX + 4} ${templeY} L ${leftX + 8} ${topCrownY + 14} C ${leftX + 18} ${topPeakY + 10}, ${210 - 18} ${topPeakY - 8}, 218 ${topPeakY} C ${210 + 48} ${topPeakY + 4}, ${rightX - 10} ${topCrownY + 6}, ${rightX - 6} ${templeY} C ${rightX - 16} ${geom.foreheadY - 6}, ${210 + 20} ${geom.foreheadY - 18}, ${210 - 12} ${geom.foreheadY - 12} C ${leftX + 26} ${geom.foreheadY - 4}, ${leftX + 12} ${templeY - 8}, ${leftX + 4} ${templeY} Z`}
            fill="#0F172A"
          />
          <path
            d={`M ${210 - 30} ${topPeakY + 16} Q 210 ${topPeakY + 6} ${210 + 36} ${topPeakY + 20}`}
            fill="none"
            stroke="#64748B"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </g>
      );
    }

    if (hairstyleId === 'classic_side_part') {
      return (
        <g>
          <path
            d={`M ${leftX} ${templeY + 6} C ${leftX + 2} ${topCrownY - 6}, ${210 - 24} ${topPeakY}, 210 ${topPeakY} C ${210 + 44} ${topPeakY}, ${rightX - 2} ${topCrownY - 4}, ${rightX} ${templeY + 6} C ${rightX - 12} ${geom.foreheadY - 10}, ${210 + 18} ${geom.foreheadY - 22}, ${210 - 24} ${geom.foreheadY - 14} C ${leftX + 16} ${geom.foreheadY - 6}, ${leftX + 8} ${templeY}, ${leftX} ${templeY + 6} Z`}
            fill="#0F172A"
          />
          <line
            x1={210 - 34}
            y1={topPeakY + 12}
            x2={210 - 24}
            y2={geom.foreheadY - 14}
            stroke="#CBD5E1"
            strokeWidth="1.4"
            strokeDasharray="3 2"
          />
        </g>
      );
    }

    if (hairstyleId === 'medium_wavy_flow') {
      return (
        <g>
          <path
            d={`M ${leftX - 4} ${geom.cheekY - 12} C ${leftX - 6} ${topCrownY - 8}, ${210 - 36} ${topPeakY}, 210 ${topPeakY} C ${210 + 36} ${topPeakY}, ${rightX + 6} ${topCrownY - 8}, ${rightX + 4} ${geom.cheekY - 12} C ${rightX - 8} ${geom.foreheadY - 2}, ${210 + 26} ${geom.foreheadY - 18}, 210 ${geom.foreheadY - 10} C ${210 - 26} ${geom.foreheadY - 18}, ${leftX + 8} ${geom.foreheadY - 2}, ${leftX - 4} ${geom.cheekY - 12} Z`}
            fill="#0F172A"
          />
          <path
            d={`M ${210 - 46} ${topPeakY + 22} Q ${210 - 15} ${topPeakY + 10} ${210 + 10} ${topPeakY + 24} T ${210 + 48} ${topPeakY + 22}`}
            fill="none"
            stroke="#64748B"
            strokeWidth="1.4"
          />
        </g>
      );
    }

    if (hairstyleId === 'brushed_crew_cut') {
      return (
        <g>
          <path
            d={`M ${leftX + 4} ${templeY} C ${leftX + 6} ${topCrownY}, ${210 - 26} ${topPeakY}, 210 ${topPeakY} C ${210 + 26} ${topPeakY}, ${rightX - 6} ${topCrownY}, ${rightX - 4} ${templeY} L ${rightX - 12} ${geom.foreheadY - 8} Q 210 ${geom.foreheadY - 18} ${leftX + 12} ${geom.foreheadY - 8} Z`}
            fill="#0F172A"
          />
        </g>
      );
    }

    // textured_crop_fade
    return (
      <g>
        <path
          d={`M ${leftX + 4} ${templeY} C ${leftX + 6} ${topCrownY - 4}, ${210 - 32} ${topPeakY}, 210 ${topPeakY} C ${210 + 32} ${topPeakY}, ${rightX - 6} ${topCrownY - 4}, ${rightX - 4} ${templeY} L ${rightX - 10} ${geom.foreheadY - 2} L ${210 + 26} ${geom.foreheadY + 4} L 210 ${geom.foreheadY - 2} L ${210 - 26} ${geom.foreheadY + 4} L ${leftX + 10} ${geom.foreheadY - 2} Z`}
          fill="#0F172A"
        />
        {(hairType === 'wavy' || hairType === 'curly') && (
          <path
            d={`M ${210 - 38} ${topPeakY + 18} Q ${210 - 20} ${topPeakY + 10} ${210 - 4} ${topPeakY + 18} T ${210 + 36} ${topPeakY + 18}`}
            fill="none"
            stroke="#64748B"
            strokeWidth="1.5"
          />
        )}
      </g>
    );
  };

  const renderMustache = () => {
    if (mustacheId === 'clean_lip') return null;

    if (mustacheId === 'classic_chevron') {
      return (
        <path
          d="M 182 280 Q 210 269 238 280 L 236 289 Q 210 282 184 289 Z"
          fill="#1E293B"
        />
      );
    }
    if (mustacheId === 'subtle_handlebar') {
      return (
        <path
          d="M 176 282 C 184 288, 196 271, 210 274 C 224 271, 236 288, 244 282 C 242 290, 224 284, 210 282 C 196 284, 178 290, 176 282 Z"
          fill="#1E293B"
        />
      );
    }
    if (mustacheId === 'short_beardstache') {
      return (
        <path
          d="M 183 279 Q 210 270 237 279 L 235 288 Q 210 282 185 288 Z"
          fill="#0F172A"
        />
      );
    }
    // sculpted_natural
    return (
      <path
        d="M 186 281 Q 210 272 234 281 L 232 287 Q 210 281 188 287 Z"
        fill="#334155"
      />
    );
  };

  const renderBeard = () => {
    const jw = geom.jawHalfW;
    const cw = geom.cheekHalfW;
    const chin = geom.chinY;

    if (beardId === 'clean_jawline') return null;

    if (beardId === 'short_stubble') {
      return (
        <g opacity={0.34}>
          <path
            d={`M ${210 - cw + 5} 234 Q 210 264 210 264 M ${210 - cw + 5} 234 C ${210 - cw + 4} 274, ${210 - jw + 2} 312, 210 ${chin + 2} C ${210 + jw - 2} 312, ${210 + cw - 4} 274, ${210 + cw - 5} 234 L ${210 + jw - 14} 274 Q 210 288 ${210 - jw + 14} 274 Z`}
            fill="#1E293B"
          />
          <ellipse cx="210" cy={chin - 16} rx={jw - 18} ry="22" fill="#1E293B" />
        </g>
      );
    }

    if (beardId === 'extended_goatee') {
      return (
        <path
          d={`M 182 286 L 176 312 C 184 334, 198 346, 210 348 C 222 346, 236 334, 244 312 L 238 286 L 230 292 L 228 310 Q 210 318 192 310 L 190 292 Z`}
          fill="#1E293B"
          opacity={0.85}
        />
      );
    }

    if (beardId === 'anchor_beard') {
      return (
        <g fill="#1E293B" opacity={0.88}>
          <path
            d={`M 184 318 C 194 338, 204 348, 210 349 C 216 348, 226 338, 236 318 L 226 322 C 218 332, 202 332, 194 322 Z`}
          />
          <rect x="206" y="302" width="8" height="26" rx="3" />
        </g>
      );
    }

    if (beardId === 'corporate_tapered') {
      return (
        <path
          d={`M ${210 - cw + 5} 228 C ${210 - cw + 4} 272, ${210 - jw} 316, 210 ${chin + 5} C ${210 + jw} 316, ${210 + cw - 4} 272, ${210 + cw - 5} 228 L ${210 + cw - 12} 254 C ${210 + jw - 14} 282, 234 294, 224 296 Q 210 302 196 296 C 186 294, ${210 - jw + 14} 282, ${210 - cw + 12} 254 Z`}
          fill="#1E293B"
          opacity={0.78}
        />
      );
    }

    // boxed_beard
    return (
      <path
        d={`M ${210 - cw + 3} 222 C ${210 - cw + 2} 274, ${210 - jw - 2} 320, 210 ${chin + 8} C ${210 + jw + 2} 320, ${210 + cw - 2} 274, ${210 + cw - 3} 222 L ${210 + cw - 12} 252 C ${210 + jw - 12} 284, 236 294, 224 296 Q 210 304 196 296 C 184 294, ${210 - jw + 12} 284, ${210 - cw + 12} 252 Z`}
        fill="#0F172A"
        opacity={0.86}
      />
    );
  };

  return (
    <div className="w-full">
      <svg
        viewBox="0 0 420 440"
        className="w-full h-auto max-h-[420px] select-none"
        role="img"
        aria-label={labels.title}
      >
        <defs>
          <pattern id="sc-grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#E2E8F0" strokeWidth="0.7" />
          </pattern>
        </defs>

        <rect width="420" height="440" rx="12" fill="#F8FAFC" />
        {showGuides && <rect width="420" height="440" rx="12" fill="url(#sc-grid)" opacity="0.65" />}

        {/* Neck & Collar */}
        <path
          d="M 168 312 L 166 392 L 254 392 L 252 312 Z"
          fill="#F1F5F9"
          stroke="#CBD5E1"
          strokeWidth="1.5"
        />
        <path
          d="M 136 420 L 166 382 L 210 404 L 254 382 L 284 420"
          fill="none"
          stroke="#94A3B8"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Ears */}
        <path
          d={`M ${210 - geom.cheekHalfW + 2} 198 C ${210 - geom.cheekHalfW - 14} 198, ${210 - geom.cheekHalfW - 14} 242, ${210 - geom.cheekHalfW + 4} 244`}
          fill="#F1F5F9"
          stroke="#94A3B8"
          strokeWidth="1.5"
        />
        <path
          d={`M ${210 + geom.cheekHalfW - 2} 198 C ${210 + geom.cheekHalfW + 14} 198, ${210 + geom.cheekHalfW + 14} 242, ${210 + geom.cheekHalfW - 4} 244`}
          fill="#F1F5F9"
          stroke="#94A3B8"
          strokeWidth="1.5"
        />

        {/* Face Base Contour */}
        <path d={geom.contour} fill="#FFFFFF" stroke="#334155" strokeWidth="2.2" />

        {/* Eyebrows */}
        <path
          d="M 164 190 Q 179 183 196 189"
          fill="none"
          stroke="#1E293B"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M 224 189 Q 241 183 256 190"
          fill="none"
          stroke="#1E293B"
          strokeWidth="3.2"
          strokeLinecap="round"
        />

        {/* Minimalist Eyes */}
        <ellipse cx="180" cy="204" rx="8" ry="3.2" fill="#475569" opacity="0.55" />
        <ellipse cx="240" cy="204" rx="8" ry="3.2" fill="#475569" opacity="0.55" />

        {/* Nose */}
        <path
          d="M 210 202 L 210 250 M 201 253 Q 210 259 219 253"
          fill="none"
          stroke="#94A3B8"
          strokeWidth="1.6"
          strokeLinecap="round"
        />

        {/* Mouth */}
        <path
          d="M 192 293 Q 210 298 228 293"
          fill="none"
          stroke="#64748B"
          strokeWidth="1.8"
          strokeLinecap="round"
        />

        {/* Beard & Mustache Layers */}
        {renderBeard()}
        {renderMustache()}

        {/* Hair Layer */}
        {renderHair()}

        {/* Proportion & Grooming Guides */}
        {showGuides && (
          <g className="text-[10px] font-medium">
            {/* Vertical symmetry axis */}
            <line
              x1="210"
              y1="38"
              x2="210"
              y2="404"
              stroke="#1E40AF"
              strokeWidth="1"
              strokeDasharray="4 4"
              opacity="0.45"
            />

            {/* Forehead guide */}
            <line
              x1={210 - geom.foreheadHalfW - 8}
              y1={geom.foreheadY}
              x2={210 + geom.foreheadHalfW + 8}
              y2={geom.foreheadY}
              stroke="#1E40AF"
              strokeWidth="1"
              strokeDasharray="3 3"
              opacity="0.6"
            />
            <text
              x={210 + geom.foreheadHalfW + 14}
              y={geom.foreheadY + 3}
              fill="#1E40AF"
              fontSize="10"
            >
              {labels.forehead}
            </text>

            {/* Cheekbone guide */}
            <line
              x1={210 - geom.cheekHalfW - 10}
              y1={geom.cheekY}
              x2={210 + geom.cheekHalfW + 10}
              y2={geom.cheekY}
              stroke="#1E40AF"
              strokeWidth="1"
              strokeDasharray="3 3"
              opacity="0.6"
            />
            <text
              x={210 + geom.cheekHalfW + 14}
              y={geom.cheekY + 3}
              fill="#1E40AF"
              fontSize="10"
            >
              {labels.cheekbones}
            </text>

            {/* Jawline guide */}
            <line
              x1={210 - geom.jawHalfW - 10}
              y1={geom.jawY}
              x2={210 + geom.jawHalfW + 10}
              y2={geom.jawY}
              stroke="#1E40AF"
              strokeWidth="1"
              strokeDasharray="3 3"
              opacity="0.6"
            />
            <text
              x={210 + geom.jawHalfW + 14}
              y={geom.jawY + 3}
              fill="#1E40AF"
              fontSize="10"
            >
              {labels.jawline}
            </text>

            {/* Cheekline grooming guide */}
            <line
              x1={210 - geom.cheekHalfW + 4}
              y1="228"
              x2="188"
              y2="278"
              stroke="#059669"
              strokeWidth="1.6"
              strokeDasharray="4 2"
            />
            <text x="16" y="254" fill="#059669" fontSize="10">
              {labels.cheekline}
            </text>

            {/* 2-Finger Neckline guide */}
            <path
              d={`M 164 334 Q 210 ${geom.chinY + 28} 256 334`}
              fill="none"
              stroke="#059669"
              strokeWidth="1.8"
              strokeDasharray="5 3"
            />
            <text x="16" y="366" fill="#059669" fontSize="10">
              {labels.neckline}
            </text>

            {/* Top Volume marker */}
            <text x="16" y="70" fill="#1E40AF" fontSize="10">
              {labels.topVolume}
            </text>
            <line x1="88" y1="67" x2="154" y2="78" stroke="#1E40AF" strokeWidth="1" opacity="0.7" />

            {/* Side Taper marker */}
            <text x="16" y="170" fill="#1E40AF" fontSize="10">
              {labels.sideTaper}
            </text>
            <line
              x1="86"
              y1="167"
              x2={210 - geom.foreheadHalfW - 4}
              y2="176"
              stroke="#1E40AF"
              strokeWidth="1"
              opacity="0.7"
            />
          </g>
        )}
      </svg>
    </div>
  );
};
