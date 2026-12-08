import { useState } from 'react';
import { Package } from 'lucide-react';
import { ProductSvgType } from '../types/store';

interface ProductVisualProps {
  image?: string;
  svgType?: ProductSvgType;
  alt: string;
  className?: string;
}

const SHIRT_PALETTES: Record<
  'shirt-maroon' | 'shirt-blockprint' | 'shirt-sage',
  { body: string; shade: string; collar: string; button: string; pattern: 'solid' | 'dots' | 'weave' }
> = {
  'shirt-maroon': {
    body: '#6E2B2B',
    shade: '#541E1E',
    collar: '#7C3434',
    button: '#D8C9B4',
    pattern: 'weave',
  },
  'shirt-blockprint': {
    body: '#F4F1EA',
    shade: '#E1DDD3',
    collar: '#ECE8DF',
    button: '#52524E',
    pattern: 'dots',
  },
  'shirt-sage': {
    body: '#9CAF9C',
    shade: '#829682',
    collar: '#A9BCA9',
    button: '#EFECE5',
    pattern: 'solid',
  },
};

const PANT_PALETTES: Record<
  'pant-black-chino' | 'pant-stone-pleated' | 'pant-slate-jogger' | 'pant-espresso-corduroy',
  { body: string; shade: string; trim: string; style: 'chino' | 'pleated' | 'jogger' | 'corduroy' }
> = {
  'pant-black-chino': {
    body: '#252629',
    shade: '#18191B',
    trim: '#3D3E42',
    style: 'chino',
  },
  'pant-stone-pleated': {
    body: '#C8C2B6',
    shade: '#B2AC9F',
    trim: '#8A8478',
    style: 'pleated',
  },
  'pant-slate-jogger': {
    body: '#5D6670',
    shade: '#495159',
    trim: '#D9D5CC',
    style: 'jogger',
  },
  'pant-espresso-corduroy': {
    body: '#5C4033',
    shade: '#473025',
    trim: '#7C5846',
    style: 'corduroy',
  },
};

export function ProductVisual({
  image,
  svgType,
  alt,
  className = '',
}: ProductVisualProps) {
  const [hasError, setHasError] = useState(false);

  if (svgType === 'leather-tote') {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden bg-[#EAE7DF] ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg viewBox="0 0 400 300" className="h-full w-full" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="tote-stone-bg" x1="0" y1="0" x2="400" y2="300" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#EFECE5" />
              <stop offset="100%" stopColor="#DFDBD0" />
            </linearGradient>
            <linearGradient id="tote-body" x1="125" y1="95" x2="280" y2="250" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#8C532E" />
              <stop offset="100%" stopColor="#66381C" />
            </linearGradient>
            <linearGradient id="tote-pocket" x1="150" y1="150" x2="250" y2="230" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#7C4725" />
              <stop offset="100%" stopColor="#5C3116" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#tote-stone-bg)" />
          <path d="M0 232H400V300H0V232Z" fill="#D5D0C3" />
          <ellipse cx="200" cy="248" rx="88" ry="12" fill="#B9B3A3" fillOpacity="0.55" />
          <path d="M162 104V72C162 52 178 40 200 40C222 40 238 52 238 72V104" stroke="#532B13" strokeWidth="9" strokeLinecap="round" />
          <path d="M126 102H274L262 242C261 247 256 250 250 250H150C144 250 139 247 138 242L126 102Z" fill="url(#tote-body)" />
          <rect x="124" y="98" width="152" height="10" rx="2" fill="#9B5F36" />
          <path d="M134 114H266" stroke="#C58B5E" strokeWidth="1" strokeDasharray="3 3" />
          <rect x="155" y="148" width="90" height="72" rx="4" fill="url(#tote-pocket)" />
          <path d="M159 152H241V216H159V152Z" stroke="#B67A4E" strokeWidth="0.9" strokeDasharray="3 3" />
          <circle cx="158" cy="110" r="4" fill="#D4AF63" />
          <circle cx="242" cy="110" r="4" fill="#D4AF63" />
          <rect x="194" y="144" width="12" height="6" rx="2" fill="#D4AF63" />
          <path d="M158 106V78C158 58 176 46 200 46C224 46 242 58 242 78V106" stroke="#7B4523" strokeWidth="10" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  if (svgType === 'shirt-maroon' || svgType === 'shirt-blockprint' || svgType === 'shirt-sage') {
    const p = SHIRT_PALETTES[svgType];
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden bg-[#EAE7DF] ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg viewBox="0 0 400 300" className="h-full w-full" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="300" fill="#EAE7DF" />
          <path d="M0 240H400V300H0V240Z" fill="#DEDAD0" />
          {/* Oak Hanger */}
          <path d="M200 24C200 18 205 15 209 18C213 21 210 27 204 29L200 33" stroke="#4D4B45" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M148 58L200 33L252 58" stroke="#A68259" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          {/* Shirt Sleeves & Torso */}
          <path
            d="M148 56L106 84L86 184L114 190L132 104V250C132 254 136 258 142 258H258C264 258 268 254 268 250V104L286 190L314 184L294 84L252 56L222 46H178L148 56Z"
            fill={p.body}
          />
          {/* Subtle Shoulder & Side Shading */}
          <path d="M132 104V250C132 254 136 258 142 258H148V98L132 104Z" fill={p.shade} fillOpacity="0.45" />
          <path d="M268 104V250C268 254 264 258 258 258H252V98L268 104Z" fill={p.shade} fillOpacity="0.45" />

          {/* Fabric Pattern Details */}
          {p.pattern === 'dots' && (
            <g fill="#78756C" fillOpacity="0.55">
              {[155, 180, 220, 245].map((x) =>
                [95, 130, 165, 200, 235].map((y) => (
                  <circle key={`${x}-${y}`} cx={x} cy={y} r="2.2" />
                ))
              )}
            </g>
          )}
          {p.pattern === 'weave' && (
            <g stroke="#8A3E3E" strokeOpacity="0.4" strokeWidth="1">
              {[90, 120, 150, 180, 210, 240].map((y) => (
                <line key={y} x1="136" y1={y} x2="264" y2={y} />
              ))}
            </g>
          )}

          {/* Chest Pocket */}
          <path d="M214 106H248V138C248 142 245 145 241 145H221C217 145 214 142 214 138V106Z" fill={p.shade} fillOpacity="0.35" stroke={p.shade} strokeWidth="1" />
          {/* Placket */}
          <rect x="194" y="64" width="12" height="194" fill={p.shade} fillOpacity="0.28" />
          {/* Collar */}
          <path d="M174 44L200 72L226 44L216 38H184L174 44Z" fill={p.collar} stroke={p.shade} strokeWidth="1.2" />
          <path d="M174 44L188 76L200 66" fill={p.collar} stroke={p.shade} strokeWidth="1.2" />
          <path d="M226 44L212 76L200 66" fill={p.collar} stroke={p.shade} strokeWidth="1.2" />
          {/* Buttons */}
          {[76, 108, 140, 172, 204, 236].map((cy) => (
            <circle key={cy} cx="200" cy={cy} r="3" fill={p.button} />
          ))}
        </svg>
      </div>
    );
  }

  if (
    svgType === 'pant-black-chino' ||
    svgType === 'pant-stone-pleated' ||
    svgType === 'pant-slate-jogger' ||
    svgType === 'pant-espresso-corduroy'
  ) {
    const p = PANT_PALETTES[svgType];
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden bg-[#EAE7DF] ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg viewBox="0 0 400 300" className="h-full w-full" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="300" fill="#EAE7DF" />
          <path d="M0 246H400V300H0V246Z" fill="#DCD7CC" />
          <ellipse cx="200" cy="264" rx="76" ry="9" fill="#B9B3A3" fillOpacity="0.45" />

          {/* Trouser Silhouette */}
          <path
            d="M142 36H258L268 128L252 262H212L200 128L188 262H148L132 128L142 36Z"
            fill={p.body}
          />
          {/* Inner Leg Shadow */}
          <path d="M200 128L212 262H220L206 122L200 128Z" fill={p.shade} fillOpacity="0.55" />
          <path d="M200 128L188 262H180L194 122L200 128Z" fill={p.shade} fillOpacity="0.55" />

          {/* Waistband */}
          <rect x="141" y="36" width="118" height="16" rx="2" fill={p.shade} />
          {/* Belt Loops / Drawstring */}
          {p.style === 'jogger' ? (
            <path d="M192 48C188 66 184 74 180 78M208 48C212 66 216 74 220 78" stroke={p.trim} strokeWidth="2.5" strokeLinecap="round" />
          ) : (
            <>
              {[154, 182, 218, 246].map((x) => (
                <rect key={x} x={x - 2} y="35" width="5" height="18" rx="1" fill={p.trim} />
              ))}
              <circle cx="200" cy="44" r="3.5" fill={p.trim} />
            </>
          )}

          {/* Fly Stitching */}
          <path d="M200 52V88C200 94 195 98 190 98" stroke={p.trim} strokeWidth="1.2" />

          {/* Side Pockets */}
          <path d="M143 56C154 66 158 82 152 100" stroke={p.trim} strokeWidth="1.3" />
          <path d="M257 56C246 66 242 82 248 100" stroke={p.trim} strokeWidth="1.3" />

          {/* Pleats or Corduroy Ribs */}
          {p.style === 'pleated' && (
            <>
              <line x1="172" y1="54" x2="168" y2="256" stroke={p.shade} strokeWidth="1.4" />
              <line x1="228" y1="54" x2="232" y2="256" stroke={p.shade} strokeWidth="1.4" />
            </>
          )}
          {p.style === 'corduroy' && (
            <g stroke={p.trim} strokeOpacity="0.45" strokeWidth="1">
              {[158, 166, 174, 182, 218, 226, 234, 242].map((x) => (
                <line key={x} x1={x} y1="62" x2={x} y2="256" />
              ))}
            </g>
          )}
          {p.style === 'jogger' && (
            <>
              <rect x="148" y="250" width="40" height="12" rx="2" fill={p.shade} />
              <rect x="212" y="250" width="40" height="12" rx="2" fill={p.shade} />
            </>
          )}
        </svg>
      </div>
    );
  }

  if (!image || hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-[#EAE7DF] p-6 text-center text-[#52524E] ${className}`}
      >
        <Package className="h-7 w-7 text-[#1B4332]/70" strokeWidth={1.5} />
        <span className="max-w-[18ch] text-xs font-medium leading-snug">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={image}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`h-full w-full object-cover ${className}`}
    />
  );
}
