"use client";

const PATHS = {
  grid:       "M3 3h8v8H3V3zm10 0h8v8h-8V3zM3 13h8v8H3v-8zm10 0h8v8h-8v-8z",
  globe:      "M12 22C6.48 22 2 17.52 2 12S6.48 2 12 2s10 4.48 10 10-4.48 10-10 10zm-2-4.17V19.9a9.98 9.98 0 0 1-3.97-2.83L8 14.91l2 3.9zm2 4.17v-5l-2-4-3-1-2.44.98A10.02 10.02 0 0 0 12 22zm0-20v4l2 1 3.5-1.66A9.98 9.98 0 0 0 12 2zm2 18.17l2-3.9L18.44 14A10.02 10.02 0 0 1 12 20.17zM4.53 14A10 10 0 0 1 4 12c0-.71.08-1.4.22-2.07L6 11l-1.47 3zm14.94 0L18 11l1.78-1.07A10 10 0 0 1 20 12a9.97 9.97 0 0 1-.53 2zM8.5 8l-3 1.5L7 12l3 1 2-3.5L8.5 8zm7 0L14 9.5 16 13l3-1 1.5-2.5L15.5 8z",
  camera:     "M9 3h6l2 2h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h4L9 3zm3 16a6 6 0 1 0 0-12 6 6 0 0 0 0 12zm0-2a4 4 0 1 1 0-8 4 4 0 0 1 0 8z",
  music:      "M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z",
  share:      "M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92 1.61 0 2.92-1.31 2.92-2.92s-1.31-2.92-2.92-2.92z",
  play:       "M8 5v14l11-7z",
  bag:        "M18 6h-2c0-2.21-1.79-4-4-4S8 3.79 8 6H6c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-4-2c1.1 0 2 .9 2 2h-4c0-1.1.9-2 2-2zm2 10h-2v2h-2v-2H8v-2h2v-2h2v2h2v2z",
  star:       "M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z",
  code:       "M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z",
  megaphone:  "M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z",
  palette:    "M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9c.83 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-.99 0-.83.67-1.5 1.5-1.5H16c2.76 0 5-2.24 5-5 0-4.42-4.03-8-9-8zm-5.5 9c-.83 0-1.5-.67-1.5-1.5S5.67 9 6.5 9 8 9.67 8 10.5 7.33 12 6.5 12zm3-4C8.67 8 8 7.33 8 6.5S8.67 5 9.5 5s1.5.67 1.5 1.5S10.33 8 9.5 8zm5 0c-.83 0-1.5-.67-1.5-1.5S13.67 5 14.5 5s1.5.67 1.5 1.5S15.33 8 14.5 8zm3 4c-.83 0-1.5-.67-1.5-1.5S16.67 9 17.5 9s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z",
  cart:       "M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96C5 16.1 6.1 17 7 17h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63H19c.75 0 1.41-.41 1.75-1.03l3.58-6.49A1 1 0 0 0 23.45 4H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2S15.9 22 17 22s2-.9 2-2-.9-2-2-2z",
  headphones: "M12 1c-4.97 0-9 4.03-9 9v7c0 1.66 1.34 3 3 3h3v-8H5v-2c0-3.87 3.13-7 7-7s7 3.13 7 7v2h-4v8h3c1.66 0 3-1.34 3-3v-7c0-4.97-4.03-9-9-9z",
  briefcase:  "M20 6h-4V4c0-1.11-.89-2-2-2h-4c-1.11 0-2 .89-2 2v2H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-6 0h-4V4h4v2z",
  pen:        "M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z",
  terminal:   "M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 14H4V8h16v10zm-2-1l-4-3.5 4-3.5v2.2l-2.3 1.3 2.3 1.3V17zm-8 0l-4-3.5 4-3.5v2.2l-2.3 1.3 2.3 1.3V17zm4-3H9v-2h5v2z",
  photo:      "M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z",
  waveform:   "M17 12h2V8h-2v4zm-4 8h2V4h-2v16zm-4-6h2v-4H9v4zM5 16h2v-4H5v4zM1 18h2v-4H1v4zm16 2h2V8h-2v12zM13 4h2v16h-2V4z",
  layers:     "M11.99 18.54l-7.37-5.73L3 14.07l9 7 9-7-1.63-1.27-7.38 5.74zM12 16l7.36-5.73L21 9l-9-7-9 7 1.63 1.27L12 16z",
};

export const PRODUCT_ICONS = {
  "Pro UI Kit Bundle":        { gradients: ["linear-gradient(135deg,#7c3aed,#6d28d9)","linear-gradient(135deg,#8b5cf6,#7c3aed)","linear-gradient(135deg,#5b21b6,#4c1d95)"], shadow:"rgba(109,40,217,0.6)", icon:"grid",       bgs:["#1a0533","#120029","#0d001e"] },
  "Agency Website Theme":     { gradients: ["linear-gradient(135deg,#2563eb,#1d4ed8)","linear-gradient(135deg,#3b82f6,#2563eb)","linear-gradient(135deg,#1e40af,#1e3a8a)"], shadow:"rgba(29,78,216,0.6)",  icon:"globe",       bgs:["#0c1940","#071229","#040c1a"] },
  "Lightroom Preset Pack":    { gradients: ["linear-gradient(135deg,#f59e0b,#d97706)","linear-gradient(135deg,#fbbf24,#f59e0b)","linear-gradient(135deg,#b45309,#92400e)"], shadow:"rgba(217,119,6,0.6)",  icon:"camera",      bgs:["#3d2400","#2a1800","#1a0f00"] },
  "Royalty-Free Music Bundle":{ gradients: ["linear-gradient(135deg,#0d9488,#0f766e)","linear-gradient(135deg,#14b8a6,#0d9488)","linear-gradient(135deg,#0f766e,#115e59)"], shadow:"rgba(13,148,136,0.6)", icon:"music",       bgs:["#001a18","#001210","#000c0b"] },
  "Social Media Template Kit":{ gradients: ["linear-gradient(135deg,#ec4899,#db2777)","linear-gradient(135deg,#f472b6,#ec4899)","linear-gradient(135deg,#be185d,#9d174d)"], shadow:"rgba(219,39,119,0.6)", icon:"share",       bgs:["#2a0019","#1a0010","#0f0009"] },
  "After Effects Video Pack": { gradients: ["linear-gradient(135deg,#1e40af,#1e3a8a)","linear-gradient(135deg,#2563eb,#1e40af)","linear-gradient(135deg,#172554,#0f172a)"], shadow:"rgba(30,58,138,0.6)",  icon:"play",        bgs:["#04091f","#020611","#010307"] },
  "E-commerce Starter Theme": { gradients: ["linear-gradient(135deg,#059669,#047857)","linear-gradient(135deg,#10b981,#059669)","linear-gradient(135deg,#065f46,#064e3b)"], shadow:"rgba(5,150,105,0.6)",  icon:"bag",         bgs:["#001a0e","#001109","#000a05"] },
  "Logo & Branding Kit":      { gradients: ["linear-gradient(135deg,#f43f5e,#ec4899 40%,#a855f7 70%,#8b5cf6)","linear-gradient(135deg,#fb7185,#f472b6 50%,#c084fc)","linear-gradient(135deg,#be123c,#9d174d 50%,#7e22ce)"], shadow:"rgba(168,85,247,0.5)", icon:"star", bgs:["#1a0015","#12000f","#0a0008"] },
  "UI Components Library":    { gradients: ["linear-gradient(135deg,#7c3aed,#5b21b6)","linear-gradient(135deg,#8b5cf6,#7c3aed)","linear-gradient(135deg,#4c1d95,#3b0764)"], shadow:"rgba(91,33,182,0.6)",  icon:"code",        bgs:["#100029","#0a0019","#05000f"] },
  "Digital Marketing Toolkit":{ gradients: ["linear-gradient(135deg,#dc2626,#b91c1c)","linear-gradient(135deg,#ef4444,#dc2626)","linear-gradient(135deg,#991b1b,#7f1d1d)"], shadow:"rgba(185,28,28,0.6)",  icon:"megaphone",   bgs:["#1f0000","#130000","#0a0000"] },
  "Creative Design Bundle":   { gradients: ["linear-gradient(135deg,#e11d48,#be123c)","linear-gradient(135deg,#fb7185,#e11d48)","linear-gradient(135deg,#9f1239,#881337)"], shadow:"rgba(225,29,72,0.6)",  icon:"palette",     bgs:["#1f0014","#13000d","#0a0007"] },
  "E-commerce Theme Pack":    { gradients: ["linear-gradient(135deg,#0891b2,#0e7490)","linear-gradient(135deg,#22d3ee,#0891b2)","linear-gradient(135deg,#0e7490,#155e75)"], shadow:"rgba(8,145,178,0.6)",  icon:"cart",        bgs:["#00131a","#000d12","#00070a"] },
  "Photography Presets Vol.1":{ gradients: ["linear-gradient(135deg,#d97706,#b45309)","linear-gradient(135deg,#f59e0b,#d97706)","linear-gradient(135deg,#92400e,#78350f)"], shadow:"rgba(180,83,9,0.6)",   icon:"camera",      bgs:["#1f0f00","#130900","#0a0500"] },
  "UI Design Essentials":     { gradients: ["linear-gradient(135deg,#4338ca,#3730a3)","linear-gradient(135deg,#6366f1,#4338ca)","linear-gradient(135deg,#312e81,#1e1b4b)"], shadow:"rgba(67,56,202,0.6)",  icon:"pen",         bgs:["#070618","#04030f","#020108"] },
  "Developer Toolkit Pro":    { gradients: ["linear-gradient(135deg,#16a34a,#15803d)","linear-gradient(135deg,#22c55e,#16a34a)","linear-gradient(135deg,#166534,#14532d)"], shadow:"rgba(22,163,74,0.6)",  icon:"terminal",    bgs:["#001a08","#001105","#000903"] },
  "Premium Stock Photos":     { gradients: ["linear-gradient(135deg,#0ea5e9,#0284c7)","linear-gradient(135deg,#38bdf8,#0ea5e9)","linear-gradient(135deg,#0369a1,#075985)"], shadow:"rgba(14,165,233,0.6)", icon:"photo",       bgs:["#001524","#000f18","#00080f"] },
  "Music Production Bundle":  { gradients: ["linear-gradient(135deg,#334155,#1e293b)","linear-gradient(135deg,#475569,#334155)","linear-gradient(135deg,#0f172a,#020617)"], shadow:"rgba(51,65,85,0.8)",   icon:"waveform",    bgs:["#07090c","#040507","#020304"] },
  "Business Template Pack":   { gradients: ["linear-gradient(135deg,#4f46e5,#4338ca)","linear-gradient(135deg,#6366f1,#4f46e5)","linear-gradient(135deg,#3730a3,#312e81)"], shadow:"rgba(79,70,229,0.6)",  icon:"briefcase",   bgs:["#060518","#030310","#020208"] },
  "Sound Effects Library":    { gradients: ["linear-gradient(135deg,#14b8a6,#0d9488)","linear-gradient(135deg,#2dd4bf,#14b8a6)","linear-gradient(135deg,#0f766e,#115e59)"], shadow:"rgba(20,184,166,0.6)", icon:"headphones",  bgs:["#001a18","#001210","#000c0b"] },
  "Travel Photography Pack":  { gradients: ["linear-gradient(135deg,#ea580c,#c2410c)","linear-gradient(135deg,#fb923c,#ea580c)","linear-gradient(135deg,#9a3412,#7c2d12)"], shadow:"rgba(234,88,12,0.6)",  icon:"camera",      bgs:["#1f0800","#130500","#0a0300"] },
  "Digital Illustration Kit": { gradients: ["linear-gradient(135deg,#a855f7,#9333ea)","linear-gradient(135deg,#c084fc,#a855f7)","linear-gradient(135deg,#7e22ce,#6b21a8)"], shadow:"rgba(168,85,247,0.6)", icon:"pen",         bgs:["#120029","#0a0019","#05000d"] },
};

const DEFAULT = {
  gradients: ["linear-gradient(135deg,#8358FF,#6d28d9)","linear-gradient(135deg,#9E7CFF,#8358FF)","linear-gradient(135deg,#7444FF,#5b21b6)"],
  shadow: "rgba(131,88,255,0.6)",
  icon: "layers",
  bgs: ["#100025","#080015","#04000a"],
};

export function getProductIcon(title) {
  return PRODUCT_ICONS[title] || DEFAULT;
}

export default function AppIcon({ title, slideIndex = 0, style = {}, className = "" }) {
  const config = getProductIcon(title);
  const gradient = config.gradients[slideIndex % config.gradients.length];
  const iconPath = PATHS[config.icon] || PATHS.layers;

  return (
    <div
      className={`relative flex items-center justify-center select-none ${className}`}
      style={{
        background: gradient,
        borderRadius: "22%",
        aspectRatio: "1",
        boxShadow: `0 16px 48px ${config.shadow}, 0 4px 16px rgba(0,0,0,0.4)`,
        ...style,
      }}
    >
      {/* glossy top-highlight for 3D depth */}
      <div style={{
        position: "absolute", inset: 0,
        borderRadius: "22%",
        background: "linear-gradient(160deg, rgba(255,255,255,0.25) 0%, transparent 55%)",
        pointerEvents: "none",
      }} />
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        style={{
          width: "50%",
          height: "50%",
          fill: "white",
          filter: "drop-shadow(0 2px 8px rgba(0,0,0,0.35))",
        }}
      >
        <path fill="none" d="M0 0h24v24H0z" />
        <path d={iconPath} />
      </svg>
    </div>
  );
}
