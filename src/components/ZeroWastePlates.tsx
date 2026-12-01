import { useState } from 'react';
import { Leaf } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function SafeImage({ src, alt, className = '', fallbackTitle }: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F4F1DE] to-[#E6E2CE] text-[#1B4332] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Leaf className="w-8 h-8 text-[#52B788] mb-2" aria-hidden="true" />
        <span className="text-sm font-medium text-[#1B4332]/80">{fallbackTitle || alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export function BambooCutleryPlate({ className = '' }: { className?: string }) {
  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-gradient-to-b from-[#ECEBE4] via-[#F2F0E8] to-[#E3DCC9] flex items-center justify-center ${className}`}
      role="img"
      aria-label="Ilustrasi studio Set Alat Makan Bambu dan Sedotan Stainless dengan kantong katun organik"
    >
      {/* Subtle travertine stone base plinth */}
      <svg
        viewBox="0 0 400 300"
        className="w-full h-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="travertineBase1" x1="0" y1="0" x2="400" y2="300" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ECE9DF" />
            <stop offset="65%" stopColor="#E7E2D4" />
            <stop offset="100%" stopColor="#D7CEB7" />
          </linearGradient>
          <linearGradient id="bambooWood" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#DFC08A" />
            <stop offset="55%" stopColor="#C89F5D" />
            <stop offset="100%" stopColor="#A97D3E" />
          </linearGradient>
          <linearGradient id="steelTube" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#B8C2BD" />
            <stop offset="40%" stopColor="#F1F4F2" />
            <stop offset="75%" stopColor="#8E9C95" />
            <stop offset="100%" stopColor="#CFD6D2" />
          </linearGradient>
          <linearGradient id="cottonPouch" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F7F4E8" />
            <stop offset="100%" stopColor="#E1DAC3" />
          </linearGradient>
        </defs>

        <rect width="400" height="300" fill="url(#travertineBase1)" />

        {/* Travertine plinth surface */}
        <path d="M24 226L74 198H352L382 226V268H24V226Z" fill="#DFD6C0" />
        <path d="M24 226H382V244H24V226Z" fill="#CFC4A9" opacity="0.55" />
        <ellipse cx="205" cy="214" rx="122" ry="18" fill="#1B4332" opacity="0.09" />

        {/* Folded organic cotton roll pouch */}
        <g transform="translate(68 118)">
          <rect x="0" y="18" width="118" height="82" rx="8" fill="url(#cottonPouch)" stroke="#C6BDA3" strokeWidth="1.5" />
          <path d="M0 44H118" stroke="#D3CBB2" strokeWidth="1.2" strokeDasharray="4 4" />
          <rect x="0" y="54" width="118" height="12" fill="#52B788" opacity="0.28" />
          {/* Cotton tie ribbon */}
          <path d="M58 54V74M58 64C46 58 38 72 48 76M58 64C70 58 78 72 68 76" stroke="#1B4332" strokeWidth="1.8" strokeLinecap="round" />
        </g>

        {/* Bamboo Spoon */}
        <g transform="translate(198 54) rotate(8)">
          <rect x="9" y="58" width="10" height="118" rx="5" fill="url(#bambooWood)" />
          <ellipse cx="14" cy="34" rx="16" ry="28" fill="url(#bambooWood)" />
          <ellipse cx="14" cy="34" rx="10" ry="19" fill="#B58A4A" opacity="0.4" />
          <path d="M9 112H19" stroke="#8C642B" strokeWidth="1" opacity="0.45" />
        </g>

        {/* Bamboo Fork */}
        <g transform="translate(238 58) rotate(8)">
          <rect x="8" y="54" width="9" height="118" rx="4.5" fill="url(#bambooWood)" />
          <path
            d="M3 12C3 10 5 10 5 12V38H9V12C9 10 11 10 11 12V38H15V12C15 10 17 10 17 12V38H21V12C21 10 23 10 23 12V42C23 51 18 57 12.5 57C7 57 3 51 3 42V12Z"
            fill="url(#bambooWood)"
          />
        </g>

        {/* Stainless Steel Bent Straw */}
        <g transform="translate(278 46) rotate(12)">
          <path
            d="M28 8L10 28V172"
            stroke="url(#steelTube)"
            strokeWidth="8.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M28 8L10 28V172"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.65"
          />
        </g>

        {/* Bamboo Chopsticks pair */}
        <g transform="translate(314 64) rotate(11)">
          <path d="M4 0L9 162H4L1 0H4Z" fill="#C9A060" />
          <path d="M16 2L21 162H16L13 2H16Z" fill="#B68B4B" />
        </g>

        {/* Botanical eucalyptus sprig accent */}
        <g transform="translate(80 68)" opacity="0.85">
          <path d="M0 44C14 34 32 16 48 0" stroke="#2D6A4F" strokeWidth="1.6" strokeLinecap="round" />
          <ellipse cx="15" cy="24" rx="9" ry="5" transform="rotate(-35 15 24)" fill="#52B788" />
          <ellipse cx="29" cy="13" rx="8" ry="4.5" transform="rotate(-32 29 13)" fill="#40916C" />
          <ellipse cx="26" cy="30" rx="8" ry="4.5" transform="rotate(20 26 30)" fill="#74C69D" />
          <ellipse cx="41" cy="18" rx="7" ry="4" transform="rotate(15 41 18)" fill="#52B788" />
        </g>
      </svg>
    </div>
  );
}

export function InsulatedBottleTotePlate({ className = '' }: { className?: string }) {
  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-gradient-to-b from-[#ECEBE4] via-[#F2F0E8] to-[#E3DCC9] flex items-center justify-center ${className}`}
      role="img"
      aria-label="Ilustrasi studio Botol Minum Insulated Forest Green dan Tas Belanja Lipat Katun Organik"
    >
      <svg
        viewBox="0 0 400 300"
        className="w-full h-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="travertineBase2" x1="0" y1="0" x2="400" y2="300" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ECE9DF" />
            <stop offset="65%" stopColor="#E7E2D4" />
            <stop offset="100%" stopColor="#D7CEB7" />
          </linearGradient>
          <linearGradient id="bottleBody" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#143326" />
            <stop offset="35%" stopColor="#265943" />
            <stop offset="72%" stopColor="#1B4332" />
            <stop offset="100%" stopColor="#10291E" />
          </linearGradient>
          <linearGradient id="bambooCap" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#C49A58" />
            <stop offset="45%" stopColor="#E1C38E" />
            <stop offset="100%" stopColor="#A97D3E" />
          </linearGradient>
          <linearGradient id="toteCanvas" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FAF7EE" />
            <stop offset="100%" stopColor="#E4DEC8" />
          </linearGradient>
        </defs>

        <rect width="400" height="300" fill="url(#travertineBase2)" />

        {/* Travertine plinth */}
        <path d="M24 226L74 198H352L382 226V268H24V226Z" fill="#DFD6C0" />
        <path d="M24 226H382V244H24V226Z" fill="#CFC4A9" opacity="0.55" />
        <ellipse cx="198" cy="216" rx="116" ry="17" fill="#1B4332" opacity="0.1" />

        {/* Organic Cotton Folded Tote Bag */}
        <g transform="translate(184 96)">
          {/* Tote handles */}
          <path
            d="M36 30C36 2 84 2 84 30"
            stroke="#D7CFBA"
            strokeWidth="9"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M36 30C36 2 84 2 84 30"
            stroke="#C2B89F"
            strokeWidth="1.5"
            strokeLinecap="round"
            fill="none"
          />
          {/* Tote body */}
          <rect x="8" y="28" width="106" height="94" rx="6" fill="url(#toteCanvas)" stroke="#C8C0A8" strokeWidth="1.5" />
          {/* Woven pocket & minimalist botanical print */}
          <path d="M8 46H114" stroke="#D5CDB7" strokeWidth="1.2" />
          <path d="M61 62V96" stroke="#52B788" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M61 72C51 67 47 76 55 81" stroke="#52B788" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M61 79C71 74 75 83 67 88" stroke="#1B4332" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="61" cy="60" r="3" fill="#FFB703" />
        </g>

        {/* Insulated Matte Forest-Green Stainless Bottle */}
        <g transform="translate(106 46)">
          {/* Carry loop */}
          <path d="M26 12C26 2 50 2 50 12" stroke="#8C9992" strokeWidth="3.5" strokeLinecap="round" />
          {/* Bamboo lid */}
          <rect x="20" y="10" width="36" height="18" rx="4" fill="url(#bambooCap)" />
          {/* Brushed steel collar */}
          <rect x="19" y="28" width="38" height="7" rx="1.5" fill="#CBD3CF" />
          {/* Bottle shoulder & body */}
          <path
            d="M19 35C11 43 8 52 8 64V162C8 170 14 176 22 176H54C62 176 68 170 68 162V64C68 52 65 43 57 35H19Z"
            fill="url(#bottleBody)"
          />
          {/* Vertical subtle studio specular highlight */}
          <rect x="19" y="54" width="6" height="106" rx="3" fill="#FFFFFF" opacity="0.14" />
          {/* Minimalist sun-leaf mark on bottle */}
          <circle cx="38" cy="108" r="9" stroke="#52B788" strokeWidth="1.4" opacity="0.7" />
          <path d="M38 103C41 106 41 111 38 114C35 111 35 106 38 103Z" fill="#FFB703" opacity="0.85" />
        </g>
      </svg>
    </div>
  );
}
