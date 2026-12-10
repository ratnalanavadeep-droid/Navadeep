import { useState } from 'react';
import { Package } from 'lucide-react';
import { Product } from '../data/catalog';

interface ProductVisualProps {
  product: Product;
  selectedColorHex?: string;
  className?: string;
}

export function ProductVisual({
  product,
  selectedColorHex,
  className = '',
}: ProductVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const activeHex = selectedColorHex || product.variants[0]?.swatchHex || '#1d4ed8';

  if (product.image && !imgFailed) {
    return (
      <div className={`relative w-full h-full overflow-hidden bg-stone-100 ${className}`}>
        <img
          src={product.image}
          alt={product.title}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-0 inset-x-0 h-1.5 transition-colors duration-200"
          style={{ backgroundColor: activeHex }}
        />
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-full overflow-hidden flex items-center justify-center transition-colors duration-300 ${className}`}
      style={{
        background: `radial-gradient(circle at 50% 42%, ${activeHex}24 0%, ${activeHex}10 55%, #f8fafc 100%)`,
      }}
    >
      <StudioVectorIllustration
        kind={product.svgKind}
        title={product.title}
        colorHex={activeHex}
      />
    </div>
  );
}

function StudioVectorIllustration({
  kind,
  title,
  colorHex,
}: {
  kind?: Product['svgKind'];
  title: string;
  colorHex: string;
}) {
  switch (kind) {
    case 'smartphone':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" role="img" aria-label={title}>
          <ellipse cx="200" cy="252" rx="90" ry="12" fill={colorHex} opacity="0.22" />
          {/* Phone Back & Camera Module */}
          <rect x="114" y="34" width="124" height="218" rx="22" fill={colorHex} />
          <rect x="120" y="40" width="112" height="206" rx="18" fill="#ffffff" opacity="0.14" />
          {/* Triple Camera Island */}
          <rect x="128" y="48" width="52" height="58" rx="12" fill="#0f172a" opacity="0.88" />
          <circle cx="144" cy="64" r="9" fill="#334155" stroke="#94a3b8" strokeWidth="1.5" />
          <circle cx="144" cy="90" r="9" fill="#334155" stroke="#94a3b8" strokeWidth="1.5" />
          <circle cx="166" cy="77" r="7" fill="#334155" stroke="#94a3b8" strokeWidth="1.5" />
          <circle cx="166" cy="58" r="3" fill="#fde68a" />
          {/* Front Screen Overlapping */}
          <rect x="172" y="44" width="118" height="214" rx="20" fill="#0f172a" stroke="#e2e8f0" strokeWidth="2" />
          <rect x="178" y="50" width="106" height="202" rx="15" fill={colorHex} />
          <circle cx="231" cy="118" r="34" fill="#ffffff" opacity="0.22" />
          <path d="M178 182 Q225 140 284 176 L284 252 L178 252 Z" fill="#0f172a" opacity="0.35" />
          <circle cx="231" cy="59" r="3" fill="#0f172a" />
        </svg>
      );

    case 'flagship-phone':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" role="img" aria-label={title}>
          <ellipse cx="200" cy="252" rx="95" ry="12" fill={colorHex} opacity="0.24" />
          <rect x="130" y="34" width="140" height="222" rx="24" fill={colorHex} />
          <rect x="136" y="40" width="128" height="210" rx="20" fill="#ffffff" opacity="0.1" />
          {/* Horizontal Camera Bar */}
          <rect x="130" y="68" width="140" height="44" fill="#0f172a" />
          <circle cx="164" cy="90" r="14" fill="#1e293b" stroke="#cbd5e1" strokeWidth="2" />
          <circle cx="164" cy="90" r="6" fill="#38bdf8" opacity="0.7" />
          <circle cx="202" cy="90" r="12" fill="#1e293b" stroke="#cbd5e1" strokeWidth="2" />
          <rect x="226" y="80" width="22" height="20" rx="5" fill="#1e293b" stroke="#94a3b8" strokeWidth="1.5" />
          {/* Metallic Emblem Accent */}
          <rect x="184" y="168" width="32" height="5" rx="2.5" fill="#ffffff" opacity="0.55" />
        </svg>
      );

    case 'wrap-dress':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" role="img" aria-label={title}>
          <ellipse cx="200" cy="256" rx="108" ry="12" fill={colorHex} opacity="0.2" />
          {/* Hanger */}
          <path d="M200 22 C200 14 210 14 210 21 C210 27 200 30 200 36" fill="none" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
          <path d="M150 56 L200 36 L250 56" fill="none" stroke="#94a3b8" strokeWidth="3.5" strokeLinecap="round" />
          {/* Flutter Sleeves */}
          <path d="M164 52 L118 82 L134 114 L166 96 Z" fill={colorHex} opacity="0.88" />
          <path d="M236 52 L282 82 L266 114 L234 96 Z" fill={colorHex} opacity="0.88" />
          {/* Bodice & Wrap V-Neck */}
          <path d="M164 52 L182 52 L200 94 L218 52 L236 52 L228 122 L172 122 Z" fill={colorHex} />
          {/* Waist Tie Sash */}
          <rect x="170" y="118" width="60" height="10" rx="3" fill="#0f172a" opacity="0.22" />
          {/* Flowing Pleated Skirt */}
          <path d="M172 128 L228 128 L286 248 Q200 264 114 248 Z" fill={colorHex} />
          {/* Pleat Highlights */}
          <path d="M186 128 L152 250 M200 128 L200 254 M214 128 L248 250" stroke="#ffffff" strokeWidth="2" opacity="0.22" />
        </svg>
      );

    case 'party-dress':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" role="img" aria-label={title}>
          <ellipse cx="200" cy="258" rx="116" ry="12" fill={colorHex} opacity="0.22" />
          {/* Shoulder Straps & Smocked Bodice */}
          <rect x="168" y="38" width="8" height="32" rx="4" fill={colorHex} />
          <rect x="224" y="38" width="8" height="32" rx="4" fill={colorHex} />
          <rect x="164" y="66" width="72" height="48" rx="6" fill={colorHex} />
          <path d="M166 78 H234 M166 90 H234 M166 102 H234" stroke="#ffffff" strokeWidth="1.5" opacity="0.3" />
          {/* Tier 1 */}
          <path d="M164 114 L236 114 L264 166 Q200 176 136 166 Z" fill={colorHex} />
          {/* Tier 2 */}
          <path d="M142 164 L258 164 L292 214 Q200 226 108 214 Z" fill={colorHex} opacity="0.92" />
          {/* Tier 3 */}
          <path d="M116 212 L284 212 L310 252 Q200 266 90 252 Z" fill={colorHex} opacity="0.86" />
          <path d="M142 164 Q200 174 258 164 M116 212 Q200 222 284 212" fill="none" stroke="#ffffff" strokeWidth="2" opacity="0.25" />
        </svg>
      );

    case 'analog-watch':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" role="img" aria-label={title}>
          <ellipse cx="200" cy="264" rx="70" ry="10" fill={colorHex} opacity="0.22" />
          {/* Leather Strap Top & Bottom */}
          <rect x="168" y="24" width="64" height="72" rx="10" fill={colorHex} />
          <rect x="168" y="204" width="64" height="72" rx="10" fill={colorHex} />
          <line x1="176" y1="32" x2="176" y2="84" stroke="#ffffff" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.45" />
          <line x1="224" y1="32" x2="224" y2="84" stroke="#ffffff" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.45" />
          {/* Steel Case & Crown */}
          <rect x="260" y="142" width="12" height="16" rx="3" fill="#94a3b8" />
          <circle cx="200" cy="150" r="64" fill="#cbd5e1" stroke="#64748b" strokeWidth="3" />
          {/* Sunburst Dial colored dynamically */}
          <circle cx="200" cy="150" r="54" fill={colorHex} />
          <circle cx="200" cy="150" r="48" fill="#ffffff" opacity="0.1" />
          {/* Hour Markers & Hands */}
          <rect x="198" y="102" width="4" height="10" rx="1" fill="#ffffff" />
          <rect x="198" y="188" width="4" height="10" rx="1" fill="#ffffff" />
          <rect x="152" y="148" width="10" height="4" rx="1" fill="#ffffff" />
          <rect x="238" y="148" width="10" height="4" rx="1" fill="#ffffff" />
          <line x1="200" y1="150" x2="200" y2="114" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="200" y1="150" x2="228" y2="164" stroke="#fbbf24" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="200" cy="150" r="4.5" fill="#ffffff" />
        </svg>
      );

    case 'smartwatch':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" role="img" aria-label={title}>
          <ellipse cx="200" cy="264" rx="70" ry="10" fill={colorHex} opacity="0.22" />
          {/* Sport Straps */}
          <rect x="164" y="24" width="72" height="66" rx="14" fill={colorHex} />
          <rect x="164" y="210" width="72" height="66" rx="14" fill={colorHex} />
          {/* Case & Digital Crown */}
          <rect x="256" y="122" width="10" height="22" rx="4" fill={colorHex} />
          <rect x="142" y="76" width="116" height="148" rx="28" fill="#334155" />
          <rect x="150" y="84" width="100" height="132" rx="22" fill="#0f172a" />
          {/* Fitness Rings & Time */}
          <circle cx="200" cy="144" r="34" fill="none" stroke={colorHex} strokeWidth="6" strokeDasharray="170 50" strokeLinecap="round" />
          <circle cx="200" cy="144" r="24" fill="none" stroke="#38bdf8" strokeWidth="5" strokeDasharray="115 40" strokeLinecap="round" />
          <text x="200" y="150" textAnchor="middle" fill="#ffffff" fontSize="14" fontFamily="monospace" fontWeight="700">
            10:09
          </text>
          <text x="200" y="198" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="sans-serif" fontWeight="600">
            8,420 STEPS
          </text>
        </svg>
      );

    case 'hightop-shoes':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" role="img" aria-label={title}>
          <ellipse cx="200" cy="242" rx="134" ry="13" fill={colorHex} opacity="0.22" />
          {/* Cupsole */}
          <path d="M74 206 L328 206 L324 232 Q200 242 78 230 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
          <path d="M76 220 L326 220" stroke={colorHex} strokeWidth="4" />
          {/* High-Top Upper */}
          <path
            d="M84 206 L94 78 L154 78 L178 134 L268 152 Q324 166 324 206 Z"
            fill={colorHex}
          />
          {/* Crisp White Court Quarter Panel */}
          <path d="M122 142 L182 142 L226 196 L104 196 Z" fill="#ffffff" opacity="0.92" />
          {/* Swoosh / Stripe Accent */}
          <path d="M114 176 Q178 186 248 156" fill="none" stroke={colorHex} strokeWidth="9" strokeLinecap="round" />
          {/* Laces */}
          <path d="M158 96 L186 104 M166 114 L194 122 M176 132 L206 140" stroke="#ffffff" strokeWidth="4.5" strokeLinecap="round" />
        </svg>
      );

    case 'casual-shoes':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" role="img" aria-label={title}>
          <ellipse cx="200" cy="238" rx="132" ry="12" fill={colorHex} opacity="0.22" />
          {/* Driver Sole */}
          <path d="M76 206 Q200 220 330 206 L326 222 Q200 234 80 220 Z" fill="#1e293b" />
          {/* Loafer Suede Body */}
          <path
            d="M86 206 Q86 144 128 134 Q158 158 198 142 Q264 152 324 182 Q334 194 328 206 Z"
            fill={colorHex}
          />
          {/* Penny Strap & Moccasin Stitch */}
          <path d="M174 146 L216 154 L208 178 L164 168 Z" fill="#0f172a" opacity="0.22" />
          <path
            d="M214 166 Q268 172 308 190"
            fill="none"
            stroke="#fef3c7"
            strokeWidth="2"
            strokeDasharray="4 4"
            opacity="0.7"
          />
        </svg>
      );

    case 'smart-tv':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" role="img" aria-label={title}>
          <ellipse cx="200" cy="248" rx="135" ry="12" fill={colorHex} opacity="0.2" />
          <rect x="64" y="48" width="272" height="156" rx="6" fill={colorHex} />
          <rect x="70" y="54" width="260" height="144" rx="3" fill="#0f172a" />
          <rect x="70" y="54" width="260" height="144" rx="3" fill={colorHex} opacity="0.45" />
          <circle cx="255" cy="96" r="24" fill="#fbbf24" opacity="0.9" />
          <path d="M70 154 Q145 122 215 148 T330 140 L330 198 L70 198 Z" fill="#0f172a" opacity="0.55" />
          <rect x="192" y="204" width="16" height="14" fill="#334155" />
          <rect x="150" y="216" width="100" height="4" rx="2" fill="#1e293b" />
          <rect x="96" y="229" width="208" height="16" rx="4" fill="#1e293b" />
          <rect x="104" y="233" width="192" height="8" rx="2" fill="#334155" />
          <circle cx="290" cy="237" r="2" fill="#60a5fa" />
        </svg>
      );

    case 'linen-kurta':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" role="img" aria-label={title}>
          <ellipse cx="200" cy="238" rx="98" ry="10" fill={colorHex} opacity="0.22" />
          <path d="M200 32 C200 22 212 22 212 31 C212 38 200 41 200 48" fill="none" stroke="#78716c" strokeWidth="3" strokeLinecap="round" />
          <path d="M132 72 L200 48 L268 72" fill="none" stroke="#a8a29e" strokeWidth="4" strokeLinecap="round" />
          <path
            d="M156 64 L106 88 L88 158 L122 166 L136 116 L136 232 L264 232 L264 116 L278 166 L312 158 L294 88 L244 64 L222 56 Q200 66 178 56 Z"
            fill={colorHex}
          />
          <path d="M136 130 H264 M136 168 H264 M136 206 H264" stroke="#ffffff" strokeWidth="1" opacity="0.18" />
          <path d="M178 56 Q200 68 222 56 L220 72 Q200 82 180 72 Z" fill="#0f172a" opacity="0.28" />
          <rect x="195" y="72" width="10" height="72" rx="2" fill="#0f172a" opacity="0.18" />
          <circle cx="200" cy="88" r="2.2" fill="#f5f5f4" />
          <circle cx="200" cy="108" r="2.2" fill="#f5f5f4" />
          <circle cx="200" cy="128" r="2.2" fill="#f5f5f4" />
        </svg>
      );

    case 'leather-tote':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" role="img" aria-label={title}>
          <ellipse cx="200" cy="248" rx="92" ry="10" fill={colorHex} opacity="0.22" />
          <path d="M152 114 C152 54 248 54 248 114" fill="none" stroke={colorHex} strokeWidth="9" strokeLinecap="round" opacity="0.85" />
          <path d="M114 112 L286 112 L272 240 Q270 246 262 246 L138 246 Q130 246 128 240 Z" fill={colorHex} />
          <path d="M126 112 L274 112 L264 238 L136 238 Z" fill="#ffffff" opacity="0.08" />
          <line x1="126" y1="126" x2="274" y2="126" stroke="#fde68a" strokeWidth="1" strokeDasharray="4 4" opacity="0.65" />
          <rect x="150" y="114" width="12" height="16" rx="2" fill="#d97706" />
          <rect x="238" y="114" width="12" height="16" rx="2" fill="#d97706" />
          <path d="M156 122 C156 64 244 64 244 122" fill="none" stroke={colorHex} strokeWidth="10" strokeLinecap="round" />
        </svg>
      );

    case 'knit-sneakers':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" role="img" aria-label={title}>
          <ellipse cx="200" cy="236" rx="130" ry="13" fill={colorHex} opacity="0.22" />
          <path d="M74 202 Q200 218 330 202 L326 226 Q200 240 78 224 Z" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" />
          <path
            d="M84 202 Q82 140 128 118 Q154 148 188 122 L214 96 Q244 134 314 166 Q332 180 328 202 Q200 214 84 202 Z"
            fill={colorHex}
          />
          <path d="M174 132 L210 144 M186 120 L220 132 M198 108 L230 120" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
          <path d="M110 184 Q180 172 280 186" fill="none" stroke="#ffffff" strokeWidth="2.5" opacity="0.35" />
        </svg>
      );

    case 'anc-earbuds':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" role="img" aria-label={title}>
          <ellipse cx="200" cy="240" rx="108" ry="12" fill={colorHex} opacity="0.22" />
          <rect x="128" y="106" width="144" height="128" rx="44" fill={colorHex} />
          <rect x="136" y="114" width="128" height="44" rx="22" fill="#ffffff" opacity="0.14" />
          <line x1="128" y1="158" x2="272" y2="158" stroke="#0f172a" strokeWidth="2.5" opacity="0.35" />
          <circle cx="200" cy="182" r="4" fill="#a7f3d0" />
          <circle cx="294" cy="188" r="24" fill={colorHex} stroke="#ffffff" strokeWidth="2" />
          <rect x="284" y="198" width="12" height="36" rx="6" fill={colorHex} stroke="#ffffff" strokeWidth="1.5" />
        </svg>
      );

    case 'lip-fragrance':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" role="img" aria-label={title}>
          <ellipse cx="200" cy="226" rx="115" ry="12" fill={colorHex} opacity="0.2" />
          <rect x="118" y="106" width="92" height="110" rx="8" fill="#fef3c7" stroke="#d97706" strokeWidth="1.5" />
          <rect x="128" y="122" width="72" height="84" rx="4" fill={colorHex} opacity="0.24" />
          <rect x="135" y="138" width="58" height="44" rx="2" fill="#fffbeb" />
          <rect x="148" y="152" width="32" height="4" rx="1" fill="#78350f" />
          <rect x="154" y="162" width="20" height="3" rx="1" fill="#a8a29e" />
          <rect x="150" y="88" width="28" height="18" fill="#b45309" />
          <rect x="142" y="54" width="44" height="34" rx="4" fill="#292524" />
          <rect x="242" y="152" width="38" height="64" rx="3" fill="#292524" />
          <rect x="246" y="132" width="30" height="20" fill="#d97706" />
          <path d="M250 132 L250 106 Q261 92 272 108 L272 132 Z" fill={colorHex} />
          <path d="M250 106 Q261 95 272 108 Q261 114 250 106 Z" fill="#ffffff" opacity="0.2" />
        </svg>
      );

    case 'night-cream':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" role="img" aria-label={title}>
          <ellipse cx="200" cy="228" rx="95" ry="10" fill={colorHex} opacity="0.2" />
          <rect x="148" y="96" width="104" height="122" rx="10" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
          <rect x="164" y="128" width="72" height="58" rx="3" fill="#f8fafc" />
          <rect x="174" y="142" width="52" height="5" rx="2" fill={colorHex} />
          <rect x="180" y="154" width="40" height="3" rx="1.5" fill="#64748b" />
          <rect x="186" y="164" width="28" height="3" rx="1.5" fill="#94a3b8" />
          <rect x="156" y="80" width="88" height="16" rx="3" fill="#94a3b8" />
          <path d="M174 80 L174 56 Q174 48 184 48 L226 48 Q232 48 232 54 L232 62 L218 62 L218 80 Z" fill={colorHex} />
        </svg>
      );

    case 'sunscreen-guasha':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" role="img" aria-label={title}>
          <ellipse cx="200" cy="226" rx="115" ry="11" fill={colorHex} opacity="0.2" />
          <path d="M116 74 L192 74 L182 198 L126 198 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
          <rect x="132" y="108" width="44" height="56" rx="3" fill={colorHex} opacity="0.16" />
          <rect x="138" y="122" width="32" height="5" rx="2" fill={colorHex} />
          <rect x="142" y="134" width="24" height="3" rx="1.5" fill="#64748b" />
          <rect x="136" y="198" width="36" height="20" rx="3" fill={colorHex} />
          <path
            d="M228 192 Q216 146 254 114 Q288 106 300 134 Q306 164 282 194 Q256 218 228 192 Z"
            fill={colorHex}
            opacity="0.86"
          />
          <path
            d="M242 178 Q242 146 266 128"
            fill="none"
            stroke="#ffffff"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.4"
          />
        </svg>
      );

    case 'air-purifier':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" role="img" aria-label={title}>
          <ellipse cx="200" cy="246" rx="76" ry="12" fill={colorHex} opacity="0.2" />
          <rect x="144" y="54" width="112" height="190" rx="20" fill={colorHex === '#e2e8f0' ? '#ffffff' : colorHex} stroke="#cbd5e1" strokeWidth="1.5" />
          <ellipse cx="200" cy="60" rx="48" ry="10" fill="#cbd5e1" opacity="0.65" />
          <circle cx="200" cy="100" r="22" fill="#0f172a" />
          <circle cx="200" cy="100" r="17" fill="none" stroke="#38bdf8" strokeWidth="2.5" />
          <text x="200" y="104" textAnchor="middle" fill="#ffffff" fontSize="11" fontFamily="monospace" fontWeight="600">
            018
          </text>
          <g fill={colorHex === '#e2e8f0' ? '#94a3b8' : '#ffffff'} opacity="0.45">
            <rect x="160" y="142" width="80" height="3" rx="1.5" />
            <rect x="160" y="152" width="80" height="3" rx="1.5" />
            <rect x="160" y="162" width="80" height="3" rx="1.5" />
            <rect x="160" y="172" width="80" height="3" rx="1.5" />
            <rect x="160" y="182" width="80" height="3" rx="1.5" />
            <rect x="160" y="192" width="80" height="3" rx="1.5" />
            <rect x="160" y="202" width="80" height="3" rx="1.5" />
            <rect x="160" y="212" width="80" height="3" rx="1.5" />
          </g>
        </svg>
      );

    case 'dutch-oven':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" role="img" aria-label={title}>
          <ellipse cx="200" cy="232" rx="108" ry="12" fill={colorHex} opacity="0.22" />
          <path d="M104 148 Q78 148 78 164 Q78 178 106 178" fill="none" stroke={colorHex} strokeWidth="10" strokeLinecap="round" />
          <path d="M296 148 Q322 148 322 164 Q322 178 294 178" fill="none" stroke={colorHex} strokeWidth="10" strokeLinecap="round" />
          <path d="M104 134 L296 134 L286 212 Q284 228 200 228 Q116 228 114 212 Z" fill={colorHex} />
          <ellipse cx="200" cy="134" rx="96" ry="16" fill="#ffffff" opacity="0.14" />
          <path d="M102 132 Q200 84 298 132 Q200 148 102 132 Z" fill={colorHex} />
          <path d="M102 132 Q200 148 298 132" fill="none" stroke="#0f172a" strokeWidth="2" opacity="0.22" />
          <rect x="193" y="96" width="14" height="12" fill="#b45309" />
          <ellipse cx="200" cy="94" rx="16" ry="6" fill="#d97706" />
        </svg>
      );

    case 'brass-lamp':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" role="img" aria-label={title}>
          <ellipse cx="200" cy="236" rx="76" ry="10" fill={colorHex} opacity="0.22" />
          <path d="M162 232 L176 168 L224 168 L238 232 Z" fill={colorHex} />
          <rect x="192" y="142" width="16" height="28" fill={colorHex} />
          <ellipse cx="200" cy="112" rx="78" ry="52" fill="#fef3c7" opacity="0.55" />
          <path d="M134 146 Q134 68 200 68 Q266 68 266 146 Z" fill="#fffbeb" stroke="#e5e0d5" strokeWidth="1.5" />
          <ellipse cx="200" cy="146" rx="66" ry="10" fill="#fde68a" opacity="0.6" />
        </svg>
      );

    default:
      return (
        <div className="flex flex-col items-center justify-center gap-2 text-slate-400 p-6 text-center">
          <Package className="w-10 h-10" />
          <span className="text-xs font-medium text-slate-600">{title}</span>
        </div>
      );
  }
}
