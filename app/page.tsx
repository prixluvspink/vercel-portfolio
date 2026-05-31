"use client";
import { useState, useEffect } from "react";
import { useInView } from "react-intersection-observer";

const COLORS = {
  pink: "#FF2D78",
  pinkLight: "#FF6BA8",
  pinkDark: "#C41558",
  pinkGlow: "rgba(255,45,120,0.15)",
};

const projects = [
  {
    title: "Numeric Shift",
    desc: "A 2D pixel platformer where you switch numbers to reveal hidden platforms guarded by skeletons. Navigate your way to the next stage!",
    url: "https://github.com/prixluvspink/NumericShift",
    tags: ["Python", "2D", "Platformer", "Pixel Art"],
    accent: "#b44fff",
    bgImage: "/images/numeric-shift-bg.jpg",
    fallbackBg: "linear-gradient(135deg, #1a0a2e 0%, #2d0f4e 50%, #1a0a2e 100%)",
  },
  {
    title: "Super, Pacquiao",
    desc: "A 2D platformer where you play as a janitor — not the hero. Collect and dispose of the hero's trash across chaotic levels.",
    url: "https://github.com/prixluvspink/SuperPacquiao",
    tags: ["C#", "2D", "Platformer", "Comedy"],
    accent: "#2d9fff",
    bgImage: "/images/super-pacquiao-bg.jpg",
    fallbackBg: "linear-gradient(135deg, #0a1a2e 0%, #0f2a4e 50%, #0a1a2e 100%)",
  },
  {
    title: "CommunityScore",
    desc: "A barangay platform connecting residents and officials — rate services, vote on polls, and share feedback for a more responsive local government.",
    url: "https://github.com/prixluvspink/CommunityScore",
    tags: ["Java", "Web", "Community", "Civic Tech"],
    accent: "#1dcc70",
    bgImage: "/images/community-score-bg.jpg",
    fallbackBg: "linear-gradient(135deg, #0a2e1a 0%, #0f4e2a 50%, #0a2e1a 100%)",
  },
];

const education = [
  { period: "Aug 2023 – Present", school: "STI College Global City", level: "Tertiary", detail: "Bachelor of Science in Information Technology", current: true },
  { period: "Aug 2021 – Jul 2023", school: "Nemesio I. Yabut Senior High School", level: "Senior High", detail: "Humanities and Social Sciences (HUMSS) Strand", current: false },
  { period: "Jun 2017 – Jul 2021", school: "Pitogo High School", level: "High School", detail: "", current: false },
  { period: "Jun 2011 – Apr 2017", school: "Nemesio I. Yabut Elementary School", level: "Elementary", detail: "", current: false },
];

/* ── Mobile hook ── */
function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);
  return isMobile;
}

/* ── SVG Icons ── */
function IconPalette({ size = 20, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="13.5" cy="6.5" r=".5" fill={color} stroke="none"/>
      <circle cx="17.5" cy="10.5" r=".5" fill={color} stroke="none"/>
      <circle cx="8.5" cy="7.5" r=".5" fill={color} stroke="none"/>
      <circle cx="6.5" cy="12.5" r=".5" fill={color} stroke="none"/>
      <path d="M12 2C6.5 2 2 6.5 2 12a10 10 0 0 0 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>
    </svg>
  );
}
function IconCode({ size = 20, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
    </svg>
  );
}
function IconTool({ size = 20, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
    </svg>
  );
}
function IconDatabase({ size = 20, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="12" cy="5" rx="9" ry="3"/>
      <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/>
      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>
    </svg>
  );
}
function IconBlender({ size = 24, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <path d="M12.51 13.214c.046-.8.438-1.538 1.094-2.04a3.274 3.274 0 0 1 2.367-.604 3.272 3.272 0 0 1 2.097 1.08 3.258 3.258 0 0 1 .803 2.186c-.006.63-.195 1.24-.544 1.763a3.27 3.27 0 0 1-1.42 1.17 3.278 3.278 0 0 1-3.535-.662 3.258 3.258 0 0 1-.862-2.893zm-2.259.282a5.593 5.593 0 0 0 1.588 4.113 5.61 5.61 0 0 0 4.12 1.571 5.61 5.61 0 0 0 4.04-1.78 5.581 5.581 0 0 0 1.42-4.207 5.593 5.593 0 0 0-1.891-3.894 5.615 5.615 0 0 0-4.008-1.4c-.36.012-.713.06-1.06.14l4.774-5.38H9.592v2.86H13.7l-3.615 4.152a5.6 5.6 0 0 0-1.793 2.372 5.576 5.576 0 0 0-.04 3.453zm-5.24-7.673v2.544h2.467L2 14.847h5.21v2.545h8.066l-1.188-2.138a7.959 7.959 0 0 1-1.85.217 8.024 8.024 0 0 1-5.924-2.566 7.98 7.98 0 0 1-2.08-6.082z"/>
    </svg>
  );
}
function IconVSCode({ size = 24, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <path d="M23.15 2.587L18.21.21a1.494 1.494 0 0 0-1.705.29l-9.46 8.63-4.12-3.128a.999.999 0 0 0-1.276.057L.327 7.261A1 1 0 0 0 .326 8.74L3.899 12 .326 15.26a1 1 0 0 0 .001 1.479L1.65 17.94a.999.999 0 0 0 1.276.057l4.12-3.128 9.46 8.63a1.492 1.492 0 0 0 1.704.29l4.942-2.377A1.5 1.5 0 0 0 24 19.86V4.14a1.5 1.5 0 0 0-.85-1.553zm-5.146 14.861L10.826 12l7.178-5.448v10.896z"/>
    </svg>
  );
}
function IconAndroid({ size = 24, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <path d="M17.523 15.341a.513.513 0 1 1-.001-1.025.513.513 0 0 1 .001 1.025zm-11.046 0a.513.513 0 1 1 0-1.026.513.513 0 0 1 0 1.026zm11.4-6.645l1.96-3.393a.408.408 0 0 0-.149-.557.408.408 0 0 0-.557.15l-1.984 3.437A11.807 11.807 0 0 0 12 7.746c-1.79 0-3.488.404-5.147 1.087L4.869 5.396a.408.408 0 0 0-.557-.15.408.408 0 0 0-.149.557l1.96 3.393C3.361 10.63 1.567 13.166 1.567 16.12h20.866c0-2.954-1.794-5.49-4.556-7.424z"/>
    </svg>
  );
}
function IconMySQL({ size = 24, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <path d="M16.405 5.501c-.115 0-.193.014-.274.033v.013h.014c.054.104.146.18.214.273.054.107.1.214.154.32l.014-.015c.094-.066.14-.172.14-.333-.04-.047-.046-.094-.08-.133-.04-.04-.107-.06-.18-.06l-.002.002zM5.77 18.695h-.927a50.854 50.854 0 0 0-.27-4.41h-.008l-1.41 4.41H2.45l-1.4-4.41h-.01a72.892 72.892 0 0 0-.195 4.41H0c.055-1.966.2-3.97.5-5.9h1.15l1.335 4.064h.008l1.347-4.064h1.095c.324 1.975.5 3.977.536 5.9zm4.71 0h-.79v-.41h-.015c-.26.33-.638.5-1.13.5-.46 0-.825-.14-1.074-.43-.25-.29-.373-.683-.373-1.175 0-.534.15-.955.45-1.26.3-.307.705-.46 1.22-.46.44 0 .767.15.97.45v-2.175h.75l-.008 4.96zm-2.254-1.028c.31 0 .548-.11.715-.33.167-.22.254-.514.254-.884v-.29c0-.36-.087-.645-.254-.85-.167-.208-.405-.31-.715-.31-.31 0-.548.12-.72.37-.17.25-.255.59-.255 1.02 0 .42.085.745.255.975.17.23.41.3.72.3zm7.665 1.028h-.925v-2.44c0-.67-.268-.997-.81-.997-.523 0-.787.27-.787.81v2.627h-.925v-4.965h.888v.44h.014c.25-.344.615-.516 1.088-.516.74 0 1.46.57 1.457 1.744v3.297zm2.5-3.974c-.46-.053-.785-.38-.785-.832 0-.49.41-.885.92-.885.5 0 .91.395.91.885 0 .452-.325.78-.785.832l-.26 3.13h-.26l-.26-3.13h.52z"/>
    </svg>
  );
}
function IconPython({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24">
      <path d="M11.914 0C5.82 0 6.2 2.656 6.2 2.656l.007 2.752h5.814v.826H3.9S0 5.789 0 11.969c0 6.18 3.403 5.963 3.403 5.963h2.03v-2.868s-.109-3.402 3.35-3.402h5.766s3.24.052 3.24-3.13V3.248S18.28 0 11.914 0zm-3.21 1.875a1.051 1.051 0 1 1 0 2.103 1.051 1.051 0 0 1 0-2.103z" fill="#3776AB"/>
      <path d="M12.086 24c6.094 0 5.714-2.656 5.714-2.656l-.007-2.752h-5.814v-.826h8.121S24 18.211 24 12.031c0-6.18-3.403-5.963-3.403-5.963h-2.03v2.868s.109 3.402-3.35 3.402H9.451s-3.24-.052-3.24 3.13v5.264S5.72 24 12.086 24zm3.21-1.875a1.051 1.051 0 1 1 0-2.103 1.051 1.051 0 0 1 0 2.103z" fill="#FFD43B"/>
    </svg>
  );
}
function IconCSharp({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24">
      <path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.109c-3.92 0-7.109-3.189-7.109-7.109S8.08 4.891 12 4.891a7.133 7.133 0 0 1 6.156 3.552l-3.076 1.781A3.567 3.567 0 0 0 12 8.445c-1.96 0-3.554 1.595-3.554 3.555S10.04 15.555 12 15.555a3.57 3.57 0 0 0 3.08-1.778l3.077 1.78A7.135 7.135 0 0 1 12 19.109zm7.109-6.714h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79v.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79v.79z" fill="#9B4F96"/>
    </svg>
  );
}
function IconJava({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24">
      <path d="M8.851 18.56s-.917.534.653.714c1.902.218 2.874.187 4.969-.211 0 0 .552.346 1.321.646-4.699 2.013-10.633-.118-6.943-1.149zm-.575-2.627s-1.028.761.542.924c2.032.209 3.636.227 6.413-.308 0 0 .384.389.987.602-5.679 1.661-12.007.13-7.942-1.218zm4.84-4.458c1.158 1.333-.304 2.533-.304 2.533s2.939-1.518 1.589-3.418c-1.261-1.772-2.228-2.652 3.007-5.688 0 0-8.216 2.051-4.292 6.573zm4.922 10.705s.679.559-.747.991c-2.712.822-11.288 1.069-13.669.033-.856-.373.75-.89 1.254-.998.527-.114.828-.93.828-.93-1.015.714-1.646 1.74 0 2.09C9.45 24.5 18.27 23.527 18.038 22.18zm-9.945-7.32s-4.64 1.103-1.642 1.503c1.264.166 3.784.129 6.131-.064 1.919-.159 2.843-.496 2.843-.496s-.499.214-1.27.472c-4.122 1.082-12.08.575-9.79-.457 1.957-.872 3.728-.958 3.728-.958zm6.177 3.454c4.185-2.174 2.25-4.265.899-3.985-.33.069-.477.129-.477.129s.123-.191.356-.274c2.662-.936 4.711 2.759-.859 4.222 0 0 .065-.058.081-.092zm-5.988 5.691c4.016.257 10.18-.143 10.33-2.043 0 0-.28 1.719-3.322 2.179-3.437.513-7.671.453-10.18-.124 0 0 .516.427 3.172-.012z" fill="#ED8B00"/>
    </svg>
  );
}
function IconPixilart({ size = 24, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8">
      <rect x="3" y="3" width="4" height="4" rx="0.5" fill={color} stroke="none" opacity="0.9"/>
      <rect x="10" y="3" width="4" height="4" rx="0.5" fill={color} stroke="none" opacity="0.6"/>
      <rect x="17" y="3" width="4" height="4" rx="0.5" fill={color} stroke="none" opacity="0.3"/>
      <rect x="3" y="10" width="4" height="4" rx="0.5" fill={color} stroke="none" opacity="0.6"/>
      <rect x="10" y="10" width="4" height="4" rx="0.5" fill={color} stroke="none" opacity="1"/>
      <rect x="17" y="10" width="4" height="4" rx="0.5" fill={color} stroke="none" opacity="0.6"/>
      <rect x="3" y="17" width="4" height="4" rx="0.5" fill={color} stroke="none" opacity="0.3"/>
      <rect x="10" y="17" width="4" height="4" rx="0.5" fill={color} stroke="none" opacity="0.6"/>
      <rect x="17" y="17" width="4" height="4" rx="0.5" fill={color} stroke="none" opacity="0.9"/>
    </svg>
  );
}
function IconGitHub({ size = 18, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
    </svg>
  );
}
function IconFacebook({ size = 18, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
    </svg>
  );
}
function IconInstagram({ size = 18, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
    </svg>
  );
}
function IconMapPin({ size = 14, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
      <circle cx="12" cy="10" r="3"/>
    </svg>
  );
}
function IconDownload({ size = 14, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
      <polyline points="7 10 12 15 17 10"/>
      <line x1="12" y1="15" x2="12" y2="3"/>
    </svg>
  );
}
function IconArrowRight({ size = 14, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12"/>
      <polyline points="12 5 19 12 12 19"/>
    </svg>
  );
}
function IconSun({ size = 16, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="5"/>
      <line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/>
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
      <line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/>
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
    </svg>
  );
}
function IconMoon({ size = 16, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
    </svg>
  );
}
function IconMail({ size = 18, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
      <polyline points="22,6 12,13 2,6"/>
    </svg>
  );
}
function IconPhone({ size = 18, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.81a16 16 0 0 0 6.13 6.13l.86-.86a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
    </svg>
  );
}
function IconCheck({ size = 14, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12"/>
    </svg>
  );
}
function IconChevronDown({ size = 18, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="6 9 12 15 18 9"/>
    </svg>
  );
}
function IconExternalLink({ size = 12, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
      <polyline points="15 3 21 3 21 9"/>
      <line x1="10" y1="14" x2="21" y2="3"/>
    </svg>
  );
}
/* Hamburger icon */
function IconMenu({ size = 20, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round">
      <line x1="3" y1="6" x2="21" y2="6"/>
      <line x1="3" y1="12" x2="21" y2="12"/>
      <line x1="3" y1="18" x2="21" y2="18"/>
    </svg>
  );
}
function IconX({ size = 20, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round">
      <line x1="18" y1="6" x2="6" y2="18"/>
      <line x1="6" y1="6" x2="18" y2="18"/>
    </svg>
  );
}

const techStack = [
  {
    id: "assets", label: "Asset Creation", Icon: IconPalette,
    color: "#FF2D78", bg: "rgba(255,45,120,0.08)", border: "rgba(255,45,120,0.28)",
    items: [
      { name: "Pixilart", sub: "2D Pixel Art", Icon: IconPixilart },
      { name: "Blender", sub: "3D Modeling", Icon: IconBlender },
    ],
  },
  {
    id: "languages", label: "Languages", Icon: IconCode,
    color: "#b44fff", bg: "rgba(180,79,255,0.08)", border: "rgba(180,79,255,0.28)",
    items: [
      { name: "Python", sub: "Game Development", Icon: IconPython },
      { name: "C#", sub: "Game Development", Icon: IconCSharp },
      { name: "Java", sub: "Software Dev", Icon: IconJava },
    ],
  },
  {
    id: "tools", label: "Tools", Icon: IconTool,
    color: "#2d9fff", bg: "rgba(45,159,255,0.08)", border: "rgba(45,159,255,0.28)",
    items: [
      { name: "VS Code", sub: "Code Editor", Icon: IconVSCode },
      { name: "Android Studio", sub: "Mobile Dev", Icon: IconAndroid },
      { name: "Blender", sub: "3D Modeling", Icon: IconBlender },
    ],
  },
  {
    id: "database", label: "Database", Icon: IconDatabase,
    color: "#1dcc70", bg: "rgba(29,204,112,0.08)", border: "rgba(29,204,112,0.28)",
    items: [{ name: "MySQL", sub: "Relational Database", Icon: IconMySQL }],
  },
];

/* ── Section Label ── */
function SectionLabel({ label }: { label: string }) {
  return (
    <p style={{ color: COLORS.pink, fontFamily: "'DM Mono', monospace", fontSize: 11, letterSpacing: 3, textTransform: "uppercase", margin: "0 0 4px" }}>
      — {label}
    </p>
  );
}

/* ── Nav ── */
function Nav({ active, setActive, dark, setDark }: {
  active: string; setActive: (v: string) => void; dark: boolean; setDark: (v: boolean) => void;
}) {
  const isMobile = useIsMobile();
  const [menuOpen, setMenuOpen] = useState(false);
  const links = ["Home", "About", "Education", "Projects", "Contact"];

  const scrollTo = (l: string) => {
    setActive(l);
    setMenuOpen(false);
    document.getElementById(l.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: dark ? "rgba(8,0,14,0.95)" : "rgba(255,255,255,0.95)",
        backdropFilter: "blur(16px)",
        borderBottom: `1px solid ${dark ? "rgba(255,45,120,0.18)" : "rgba(255,45,120,0.2)"}`,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: isMobile ? "0 1.2rem" : "0 2rem",
        height: 60, transition: "background 0.3s",
      }}>
        <span style={{ fontFamily: "'DM Mono', monospace", fontWeight: 600, fontSize: 13, color: dark ? "#bbb" : "#555", letterSpacing: 1 }}>
          Online <span style={{ color: COLORS.pink }}>Portfolio</span>
        </span>

        {isMobile ? (
          /* Mobile: theme toggle + hamburger */
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <button onClick={() => setDark(!dark)} style={{
              background: "transparent",
              border: `1px solid ${dark ? "rgba(255,45,120,0.3)" : "rgba(0,0,0,0.15)"}`,
              borderRadius: 6, padding: "6px 10px", cursor: "pointer",
              color: dark ? "#fff" : "#111", display: "flex", alignItems: "center",
            }}>
              {dark ? <IconSun size={15} color="#fff" /> : <IconMoon size={15} color="#111" />}
            </button>
            <button onClick={() => setMenuOpen(!menuOpen)} style={{
              background: menuOpen ? COLORS.pinkGlow : "transparent",
              border: `1px solid ${menuOpen ? COLORS.pink : (dark ? "rgba(255,45,120,0.3)" : "rgba(0,0,0,0.15)")}`,
              borderRadius: 6, padding: "6px 10px", cursor: "pointer",
              color: dark ? "#fff" : "#111", display: "flex", alignItems: "center",
            }}>
              {menuOpen ? <IconX size={18} color={COLORS.pink} /> : <IconMenu size={18} color={dark ? "#fff" : "#111"} />}
            </button>
          </div>
        ) : (
          /* Desktop: full nav links */
          <div style={{ display: "flex", gap: 2, alignItems: "center" }}>
            {links.map(l => (
              <button key={l} onClick={() => scrollTo(l)} style={{
                background: active === l ? COLORS.pinkGlow : "transparent",
                border: active === l ? `1px solid ${COLORS.pink}` : "1px solid transparent",
                borderRadius: 6, padding: "5px 13px", cursor: "pointer",
                color: active === l ? COLORS.pink : (dark ? "#bbb" : "#555"),
                fontFamily: "'DM Mono', monospace", fontSize: 12, fontWeight: 500,
                transition: "all 0.2s", letterSpacing: 0.5,
              }}
                onMouseEnter={e => { if (active !== l) e.currentTarget.style.color = COLORS.pink; }}
                onMouseLeave={e => { if (active !== l) e.currentTarget.style.color = dark ? "#bbb" : "#555"; }}
              >{l}</button>
            ))}
            <button onClick={() => setDark(!dark)} style={{
              marginLeft: 6, background: "transparent",
              border: `1px solid ${dark ? "rgba(255,45,120,0.3)" : "rgba(0,0,0,0.15)"}`,
              borderRadius: 6, padding: "6px 10px", cursor: "pointer",
              color: dark ? "#fff" : "#111", display: "flex", alignItems: "center", transition: "all 0.2s",
            }}>
              {dark ? <IconSun size={15} color="#fff" /> : <IconMoon size={15} color="#111" />}
            </button>
          </div>
        )}
      </nav>

      {/* Mobile dropdown menu */}
      {isMobile && menuOpen && (
        <div style={{
          position: "fixed", top: 60, left: 0, right: 0, zIndex: 99,
          background: dark ? "rgba(8,0,14,0.98)" : "rgba(255,255,255,0.98)",
          backdropFilter: "blur(16px)",
          borderBottom: `1px solid ${dark ? "rgba(255,45,120,0.18)" : "rgba(255,45,120,0.2)"}`,
          padding: "12px 1.2rem 16px",
          display: "flex", flexDirection: "column", gap: 4,
        }}>
          {links.map(l => (
            <button key={l} onClick={() => scrollTo(l)} style={{
              background: active === l ? COLORS.pinkGlow : "transparent",
              border: active === l ? `1px solid ${COLORS.pink}` : `1px solid transparent`,
              borderRadius: 8, padding: "12px 16px", cursor: "pointer", textAlign: "left",
              color: active === l ? COLORS.pink : (dark ? "#ccc" : "#444"),
              fontFamily: "'DM Mono', monospace", fontSize: 14, fontWeight: 500,
              transition: "all 0.2s", letterSpacing: 0.5,
            }}>{l}</button>
          ))}
        </div>
      )}
    </>
  );
}

/* ── Social Icon ── */
function SocialIcon({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  const [hov, setHov] = useState(false);
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        display: "flex", alignItems: "center", justifyContent: "center",
        width: 40, height: 40, borderRadius: 8,
        border: `1px solid ${hov ? COLORS.pink : "rgba(255,45,120,0.3)"}`,
        background: hov ? COLORS.pinkGlow : "transparent",
        transition: "all 0.22s", color: hov ? COLORS.pink : "#888",
        textDecoration: "none",
      }}>
      {children}
    </a>
  );
}

/* ── Home ── */
function Home({ dark }: { dark: boolean }) {
  const { ref, inView: vis } = useInView({ threshold: 0.05 });
  const isMobile = useIsMobile();
  const [hovProj, setHovProj] = useState(false);
  const [hovCV, setHovCV] = useState(false);

  return (
    <section id="home" ref={ref} style={{
      minHeight: "100vh", display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      padding: isMobile ? "100px 1.2rem 60px" : "80px 2rem 60px",
      position: "relative", overflow: "hidden",
    }}>
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        background: dark
          ? "radial-gradient(ellipse 60% 50% at 50% 60%, rgba(255,45,120,0.08) 0%, transparent 70%)"
          : "radial-gradient(ellipse 60% 50% at 50% 60%, rgba(255,45,120,0.05) 0%, transparent 70%)",
      }} />
      <div style={{
        opacity: vis ? 1 : 0, transform: vis ? "none" : "translateY(32px)",
        transition: "all 0.8s", display: "flex", flexDirection: "column", alignItems: "center",
        width: "100%",
      }}>
        {/* Profile photo */}
        <div style={{
          width: isMobile ? 96 : 112, height: isMobile ? 96 : 112,
          borderRadius: "50%", marginBottom: 22,
          border: `3px solid ${COLORS.pink}`,
          boxShadow: `0 0 32px rgba(255,45,120,0.3)`,
          overflow: "hidden",
          background: dark ? "#1a0a2e" : "#f5e6f0",
          display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
        }}>
          <img
            src="/images/profile.jpg"
            alt="Dyanne Angelica B. Tabuso"
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
            onError={e => {
              const t = e.currentTarget;
              t.style.display = "none";
              if (t.parentElement) t.parentElement.style.background = dark ? "#2a0a1e" : "#f5d6e8";
            }}
          />
        </div>

        <div style={{ textAlign: "center", maxWidth: isMobile ? "100%" : 680, padding: isMobile ? "0 0.2rem" : 0 }}>
          <div style={{
            display: "inline-block", fontFamily: "'DM Mono', monospace",
            fontSize: isMobile ? 9 : 11, letterSpacing: isMobile ? 1.5 : 3,
            color: COLORS.pink, background: COLORS.pinkGlow, border: `1px solid ${COLORS.pink}`,
            borderRadius: 20, padding: isMobile ? "4px 10px" : "4px 14px",
            marginBottom: 18, textTransform: "uppercase",
          }}>Available for Internship &amp; Collaboration</div>

          <h1 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: isMobile ? "2rem" : "clamp(2.4rem, 6vw, 4rem)",
            fontWeight: 700, lineHeight: 1.1, margin: "0 0 14px",
            color: dark ? "#fff" : "#0a0012", letterSpacing: -1,
          }}>
            Dyanne Angelica<br />
            <span style={{ color: COLORS.pink }}>B. Tabuso</span>
          </h1>

          <p style={{
            fontFamily: "'DM Mono', monospace", fontSize: isMobile ? "0.78rem" : "clamp(0.8rem, 2vw, 0.95rem)",
            color: dark ? "#aaa" : "#666", marginBottom: 8, letterSpacing: 1,
          }}>IT Student &amp; Aspiring Game Developer</p>

          <p style={{
            fontFamily: "'DM Mono', monospace", fontSize: isMobile ? 11 : 12, color: dark ? "#666" : "#aaa",
            letterSpacing: 1.5, marginBottom: 24,
            display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
          }}>
            <IconMapPin size={13} color={COLORS.pink} />
            Taguig City, Philippines
          </p>

          <div style={{ display: "flex", gap: 10, justifyContent: "center", marginBottom: 28 }}>
            <SocialIcon href="https://www.facebook.com/dyanneangelica.tabuso.56" label="Facebook">
              <IconFacebook size={17} color="currentColor" />
            </SocialIcon>
            <SocialIcon href="https://www.instagram.com/prixluvscats" label="Instagram">
              <IconInstagram size={17} color="currentColor" />
            </SocialIcon>
            <SocialIcon href="https://github.com/prixluvspink" label="GitHub">
              <IconGitHub size={17} color="currentColor" />
            </SocialIcon>
          </div>

          {/* Buttons: stack on mobile */}
          <div style={{
            display: "flex",
            flexDirection: isMobile ? "column" : "row",
            gap: isMobile ? 10 : 14,
            justifyContent: "center",
            alignItems: "center",
            width: "100%",
          }}>
            <button
              onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
              onMouseEnter={() => setHovProj(true)}
              onMouseLeave={() => setHovProj(false)}
              style={{
                background: hovProj ? COLORS.pinkDark : COLORS.pink,
                color: "#fff", border: "none", borderRadius: 8,
                padding: "12px 26px",
                width: isMobile ? "100%" : "auto",
                fontFamily: "'DM Mono', monospace", fontSize: 13,
                cursor: "pointer", fontWeight: 600, letterSpacing: 0.5, transition: "all 0.2s",
                display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
              }}>
              View Projects
              <IconArrowRight size={14} color="#fff" />
            </button>

            <a href="/files/dyanne-cv.pdf" download="Dyanne_Tabuso_CV.pdf"
              onMouseEnter={() => setHovCV(true)}
              onMouseLeave={() => setHovCV(false)}
              style={{
                background: "transparent",
                color: hovCV ? COLORS.pink : (dark ? "#fff" : "#111"),
                border: `1px solid ${hovCV ? COLORS.pink : (dark ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0.2)")}`,
                borderRadius: 8, padding: "12px 26px",
                width: isMobile ? "100%" : "auto",
                fontFamily: "'DM Mono', monospace",
                fontSize: 13, cursor: "pointer", fontWeight: 500, letterSpacing: 0.5,
                transition: "all 0.2s", textDecoration: "none",
                display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8,
                boxSizing: "border-box" as const,
              }}>
              <IconDownload size={14} color={hovCV ? COLORS.pink : (dark ? "#fff" : "#111")} />
              Download CV
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Tech Card ── */
function TechCard({ stack, dark }: { stack: any; dark: boolean }) {
  const [hov, setHov] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const { Icon } = stack;
  return (
    <div
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      onClick={() => setExpanded(!expanded)}
      style={{
        background: expanded ? stack.bg : (dark ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.02)"),
        border: `1px solid ${expanded || hov ? stack.border : (dark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.09)")}`,
        borderRadius: 14, padding: "18px 20px", cursor: "pointer",
        transition: "all 0.25s",
        transform: hov ? "translateY(-3px)" : "none",
        boxShadow: hov ? `0 8px 28px ${stack.color}22` : "none",
      }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: expanded ? 14 : 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{
            width: 42, height: 42, borderRadius: 10,
            background: stack.bg, border: `1px solid ${stack.border}`,
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <Icon size={20} color={stack.color} />
          </div>
          <div>
            <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: 14, color: dark ? "#fff" : "#111", margin: 0 }}>{stack.label}</p>
            <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: stack.color, margin: 0, letterSpacing: 1 }}>{stack.items.length} item{stack.items.length > 1 ? "s" : ""}</p>
          </div>
        </div>
        <div style={{ transition: "transform 0.25s", transform: expanded ? "rotate(180deg)" : "none" }}>
          <IconChevronDown size={18} color={stack.color} />
        </div>
      </div>
      {expanded && (
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {stack.items.map((item: any) => {
            const ItemIcon = item.Icon;
            return (
              <div key={item.name} style={{
                display: "flex", alignItems: "center", gap: 12,
                background: dark ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.8)",
                border: `1px solid ${dark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.07)"}`,
                borderRadius: 8, padding: "10px 14px",
              }}>
                <div style={{ width: 32, height: 32, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <ItemIcon size={26} color={dark ? "#ddd" : "#333"} />
                </div>
                <div>
                  <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 13, fontWeight: 500, color: dark ? "#fff" : "#111", margin: 0 }}>{item.name}</p>
                  <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: dark ? "#888" : "#aaa", margin: 0, letterSpacing: 1 }}>{item.sub}</p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* ── About ── */
function About({ dark }: { dark: boolean }) {
  const { ref, inView: vis } = useInView({ threshold: 0.1 });
  const isMobile = useIsMobile();
  return (
    <section id="about" style={{ padding: isMobile ? "60px 1.2rem" : "80px 2rem", maxWidth: 1000, margin: "0 auto" }}>
      <div ref={ref} style={{ opacity: vis ? 1 : 0, transform: vis ? "none" : "translateY(24px)", transition: "all 0.7s" }}>
        <SectionLabel label="About Me" />
        <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(1.6rem,4vw,2.2rem)", fontWeight: 700, color: dark ? "#fff" : "#0a0012", margin: "8px 0 24px", letterSpacing: -0.5 }}>Who I Am</h2>

        <div style={{
          background: dark ? "rgba(255,45,120,0.04)" : "rgba(255,45,120,0.03)",
          border: `1px solid ${dark ? "rgba(255,45,120,0.15)" : "rgba(255,45,120,0.12)"}`,
          borderRadius: 14, padding: isMobile ? "20px 18px" : "28px 32px", marginBottom: 44,
        }}>
          <p style={{ color: dark ? "#c8c8c8" : "#444", lineHeight: 1.9, fontSize: isMobile ? 14 : 14.5, fontFamily: "'DM Sans', sans-serif", margin: "0 0 16px" }}>
            I am a third-year college student studying for a <strong style={{ color: COLORS.pink }}>Bachelor of Science in Information Technology (BSIT)</strong>. My main goal is to become a <strong style={{ color: dark ? "#fff" : "#111" }}>game developer</strong>. During my time in college, I have learned how to make simple games using <strong style={{ color: COLORS.pink }}>Python</strong> and <strong style={{ color: COLORS.pink }}>C#</strong>, using Visual Studio Code as my editor. I want to be clear — I am still a beginner at making games with these tools. I am not an expert yet, but I understand how to use them to make basic games work.
          </p>
          <p style={{ color: dark ? "#c8c8c8" : "#444", lineHeight: 1.9, fontSize: isMobile ? 14 : 14.5, fontFamily: "'DM Sans', sans-serif", margin: "0 0 16px" }}>
            In my college classes, I also learned a third language called <strong style={{ color: dark ? "#ddd" : "#333" }}>Java</strong>. Knowing Java helps me understand how different kinds of computer software work. However, out of all the languages I know, I like Python and C# the best. In my experience, Java is very hard to use because it is too big and has too many parts, which makes it difficult for my goals.
          </p>
          <p style={{ color: dark ? "#c8c8c8" : "#444", lineHeight: 1.9, fontSize: isMobile ? 14 : 14.5, fontFamily: "'DM Sans', sans-serif", margin: 0 }}>
            Right now, I want to be completely honest: I am not an expert in any language or game tool yet. I am still at the very beginning of my journey. But even though I am a beginner, I have a <strong style={{ color: COLORS.pink }}>very strong desire to learn</strong>. I am excited to find out more about how to create games from start to finish, and I am ready to work hard and practice as much as I can — moving from a basic level to an advanced level in game development.
          </p>
        </div>

        <SectionLabel label="Technical Stack" />
        <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(1.3rem,3vw,1.8rem)", fontWeight: 700, color: dark ? "#fff" : "#0a0012", margin: "8px 0 6px", letterSpacing: -0.5 }}>Technical Stack</h2>
        <p style={{ color: dark ? "#666" : "#bbb", fontFamily: "'DM Mono', monospace", fontSize: 11, letterSpacing: 1.5, marginBottom: 18, textTransform: "uppercase" }}>Click any card to expand</p>
        {/* On mobile: 1 column; tablet+: 2 columns; desktop: auto-fit */}
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fit, minmax(210px, 1fr))", gap: 12 }}>
          {techStack.map(s => <TechCard key={s.id} stack={s} dark={dark} />)}
        </div>
      </div>
    </section>
  );
}

/* ── Education ── */
function Education({ dark }: { dark: boolean }) {
  const { ref, inView: vis } = useInView({ threshold: 0.1 });
  const isMobile = useIsMobile();
  return (
    <section id="education" style={{ padding: isMobile ? "60px 1.2rem" : "80px 2rem", maxWidth: 1000, margin: "0 auto" }}>
      <div ref={ref} style={{ opacity: vis ? 1 : 0, transform: vis ? "none" : "translateY(24px)", transition: "all 0.7s" }}>
        <SectionLabel label="Education" />
        <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(1.6rem,4vw,2.2rem)", fontWeight: 700, color: dark ? "#fff" : "#0a0012", margin: "8px 0 32px", letterSpacing: -0.5 }}>Academic Journey</h2>
        <div style={{ position: "relative", paddingLeft: 30 }}>
          <div style={{ position: "absolute", left: 7, top: 14, bottom: 14, width: 1.5, background: `linear-gradient(to bottom, ${COLORS.pink}, transparent)` }} />
          {education.map((e, i) => (
            <div key={i} style={{ position: "relative", marginBottom: i < education.length - 1 ? 22 : 0 }}>
              <div style={{
                position: "absolute", left: -30 + 1, top: 8, width: 14, height: 14, borderRadius: "50%",
                background: e.current ? COLORS.pink : (dark ? "#333" : "#ddd"),
                border: `2px solid ${e.current ? COLORS.pinkDark : (dark ? "#555" : "#ccc")}`,
                boxShadow: e.current ? `0 0 12px rgba(255,45,120,0.4)` : "none",
              }} />
              <div style={{
                background: dark ? (e.current ? "rgba(255,45,120,0.07)" : "rgba(255,255,255,0.03)") : (e.current ? "rgba(255,45,120,0.05)" : "rgba(0,0,0,0.02)"),
                border: `1px solid ${e.current ? (dark ? "rgba(255,45,120,0.3)" : "rgba(255,45,120,0.25)") : (dark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.08)")}`,
                borderRadius: 10, padding: isMobile ? "12px 14px" : "14px 20px",
              }}>
                {/* On mobile stack school name and badge/date vertically */}
                <div style={{ display: "flex", alignItems: isMobile ? "flex-start" : "center", justifyContent: "space-between", flexDirection: isMobile ? "column" : "row", gap: isMobile ? 6 : 0, flexWrap: "wrap" }}>
                  <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: isMobile ? 13.5 : 15, fontWeight: 600, color: dark ? "#fff" : "#111", margin: 0 }}>{e.school}</h3>
                  <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
                    {e.current && (
                      <span style={{
                        background: COLORS.pinkGlow, color: COLORS.pink,
                        border: `1px solid ${COLORS.pink}`, borderRadius: 20,
                        padding: "2px 10px", fontSize: 10,
                        fontFamily: "'DM Mono', monospace", letterSpacing: 1,
                      }}>CURRENT</span>
                    )}
                    <span style={{ color: dark ? "#888" : "#aaa", fontFamily: "'DM Mono', monospace", fontSize: isMobile ? 10 : 11 }}>{e.period}</span>
                  </div>
                </div>
                <p style={{ color: dark ? "#aaa" : "#777", fontFamily: "'DM Mono', monospace", fontSize: isMobile ? 10 : 11, margin: "4px 0 0", letterSpacing: 0.8 }}>
                  {e.level}{e.detail ? ` — ${e.detail}` : ""}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Project Card ── */
function ProjectCard({ p, dark }: { p: any; dark: boolean }) {
  const [hov, setHov] = useState(false);
  return (
    <a href={p.url} target="_blank" rel="noopener noreferrer"
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        display: "block", textDecoration: "none",
        border: `1px solid ${hov ? p.accent : (dark ? "rgba(255,255,255,0.09)" : "rgba(0,0,0,0.1)")}`,
        borderRadius: 14, overflow: "hidden", transition: "all 0.28s",
        transform: hov ? "translateY(-5px)" : "none",
        boxShadow: hov ? `0 16px 42px ${p.accent}28` : "none",
        background: dark ? "rgba(255,255,255,0.02)" : "#fff",
      }}>
      <div style={{ height: 155, position: "relative", overflow: "hidden", background: p.fallbackBg }}>
        <img
          src={p.bgImage} alt={p.title}
          style={{
            width: "100%", height: "100%", objectFit: "cover",
            opacity: hov ? 0.9 : 0.65,
            transition: "opacity 0.3s, transform 0.4s",
            transform: hov ? "scale(1.06)" : "scale(1)", display: "block",
          }}
          onError={e => { e.currentTarget.style.display = "none"; }}
        />
        <div style={{ position: "absolute", inset: 0, background: `linear-gradient(to top, ${dark ? "rgba(8,0,14,0.88)" : "rgba(0,0,0,0.55)"} 0%, transparent 65%)` }} />
        <div style={{
          position: "absolute", top: 10, right: 10,
          background: p.accent + "2a", border: `1px solid ${p.accent}77`,
          borderRadius: 6, padding: "4px 10px",
          fontFamily: "'DM Mono', monospace", fontSize: 10, color: p.accent, letterSpacing: 1,
          display: "flex", alignItems: "center", gap: 5,
        }}>
          <IconExternalLink size={11} color={p.accent} />
          GitHub
        </div>
      </div>
      <div style={{ padding: "16px 18px" }}>
        <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 16, fontWeight: 700, color: dark ? "#fff" : "#0a0012", margin: "0 0 7px", letterSpacing: -0.3 }}>{p.title}</h3>
        <p style={{ color: dark ? "#aaa" : "#666", fontSize: 13, lineHeight: 1.7, margin: "0 0 12px", fontFamily: "'DM Sans', sans-serif" }}>{p.desc}</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
          {p.tags.map((t: string) => (
            <span key={t} style={{
              background: dark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)",
              color: dark ? "#999" : "#777", borderRadius: 4, padding: "3px 8px",
              fontSize: 11, fontFamily: "'DM Mono', monospace",
              border: `1px solid ${dark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.07)"}`,
            }}>{t}</span>
          ))}
        </div>
      </div>
    </a>
  );
}

/* ── Projects ── */
function Projects({ dark }: { dark: boolean }) {
  const { ref, inView: vis } = useInView({ threshold: 0.1 });
  const isMobile = useIsMobile();
  return (
    <section id="projects" style={{ padding: isMobile ? "60px 1.2rem" : "80px 2rem", maxWidth: 1000, margin: "0 auto" }}>
      <div ref={ref} style={{ opacity: vis ? 1 : 0, transform: vis ? "none" : "translateY(24px)", transition: "all 0.7s" }}>
        <SectionLabel label="Projects" />
        <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(1.6rem,4vw,2.2rem)", fontWeight: 700, color: dark ? "#fff" : "#0a0012", margin: "8px 0 32px", letterSpacing: -0.5 }}>Projects</h2>
        {/* Single column on mobile, auto-fit on larger screens */}
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fit, minmax(280px, 1fr))", gap: 18 }}>
          {projects.map(p => <ProjectCard key={p.title} p={p} dark={dark} />)}
        </div>
      </div>
    </section>
  );
}

/* ── Contact ── */
function Contact({ dark }: { dark: boolean }) {
  const { ref, inView: vis } = useInView({ threshold: 0.1 });
  const isMobile = useIsMobile();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [focused, setFocused] = useState<{ name?: boolean; email?: boolean; message?: boolean }>({});

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.message) return;
    setSent(true);
    setTimeout(() => setSent(false), 3500);
    setForm({ name: "", email: "", message: "" });
  };

  const inputStyle: React.CSSProperties = {
    width: "100%", background: dark ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.03)",
    border: `1px solid ${dark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.12)"}`,
    borderRadius: 8, padding: "11px 14px", color: dark ? "#fff" : "#111",
    fontFamily: "'DM Mono', monospace", fontSize: 13, outline: "none",
    transition: "border 0.2s", boxSizing: "border-box",
  };

  const contactInfo = [
    { IconComp: IconMail, label: "Email", val: "acilegnaennayd@gmail.com", href: "mailto:acilegnaennayd@gmail.com" },
    { IconComp: IconPhone, label: "Phone", val: "+63 935 178 9276", href: "tel:+639351789276" },
    { IconComp: IconMapPin, label: "Location", val: "Taguig City, Philippines", href: null as string | null },
  ];

  return (
    <section id="contact" style={{ padding: isMobile ? "60px 1.2rem 80px" : "80px 2rem 100px", maxWidth: 1000, margin: "0 auto" }}>
      <div ref={ref} style={{ opacity: vis ? 1 : 0, transform: vis ? "none" : "translateY(24px)", transition: "all 0.7s" }}>
        <SectionLabel label="Contact" />
        <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(1.6rem,4vw,2.2rem)", fontWeight: 700, color: dark ? "#fff" : "#0a0012", margin: "8px 0 32px", letterSpacing: -0.5 }}>Get In Touch</h2>

        {/* Single column on mobile, 2 columns on desktop */}
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: isMobile ? 20 : 32 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {contactInfo.map(c => {
              const CI = c.IconComp;
              return (
                <div key={c.label} style={{
                  display: "flex", alignItems: "center", gap: 14,
                  background: dark ? "rgba(255,45,120,0.05)" : "rgba(255,45,120,0.04)",
                  border: `1px solid ${dark ? "rgba(255,45,120,0.18)" : "rgba(255,45,120,0.14)"}`,
                  borderRadius: 10, padding: "13px 16px",
                }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: 8,
                    background: COLORS.pinkGlow, border: `1px solid rgba(255,45,120,0.25)`,
                    display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                  }}>
                    <CI size={17} color={COLORS.pink} />
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: COLORS.pink, letterSpacing: 2, margin: "0 0 2px", textTransform: "uppercase" }}>{c.label}</p>
                    {c.href
                      ? <a href={c.href} style={{ color: dark ? "#ddd" : "#333", fontSize: isMobile ? 12.5 : 13.5, fontFamily: "'DM Sans', sans-serif", textDecoration: "none", wordBreak: "break-all" }}>{c.val}</a>
                      : <p style={{ color: dark ? "#ddd" : "#333", fontSize: isMobile ? 12.5 : 13.5, fontFamily: "'DM Sans', sans-serif", margin: 0 }}>{c.val}</p>}
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {sent && (
              <div style={{
                background: "rgba(29,204,112,0.1)", border: "1px solid rgba(29,204,112,0.3)",
                borderRadius: 8, padding: "10px 16px", color: "#1dcc70",
                fontFamily: "'DM Mono', monospace", fontSize: 12,
                display: "flex", alignItems: "center", gap: 8,
              }}>
                <IconCheck size={14} color="#1dcc70" />
                Message noted! I will get back to you soon.
              </div>
            )}
            {(["name", "email"] as const).map(field => (
              <input key={field}
                placeholder={field === "name" ? "Your Name" : "your@email.com"}
                value={form[field]}
                onChange={e => setForm(f => ({ ...f, [field]: e.target.value }))}
                onFocus={() => setFocused(f => ({ ...f, [field]: true }))}
                onBlur={() => setFocused(f => ({ ...f, [field]: false }))}
                style={{ ...inputStyle, ...(focused[field] ? { borderColor: COLORS.pink } : {}) }} />
            ))}
            <textarea
              placeholder="Your message..."
              rows={isMobile ? 4 : 5}
              value={form.message}
              onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
              onFocus={() => setFocused(f => ({ ...f, message: true }))}
              onBlur={() => setFocused(f => ({ ...f, message: false }))}
              style={{ ...inputStyle, ...(focused.message ? { borderColor: COLORS.pink } : {}), resize: "vertical" }} />
            <button onClick={handleSubmit}
              style={{
                background: COLORS.pink, color: "#fff", border: "none", borderRadius: 8,
                padding: "12px", fontFamily: "'DM Mono', monospace", fontSize: 13,
                cursor: "pointer", fontWeight: 600, letterSpacing: 0.5, transition: "all 0.2s",
                display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
              }}
              onMouseEnter={e => e.currentTarget.style.background = COLORS.pinkDark}
              onMouseLeave={e => e.currentTarget.style.background = COLORS.pink}
            >
              Send Message
              <IconArrowRight size={14} color="#fff" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Root ── */
export default function Portfolio() {
  const [dark, setDark] = useState(true);
  const [active, setActive] = useState("Home");

  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500&display=swap";
    document.head.appendChild(link);

    // Inject responsive meta tag if missing
    if (!document.querySelector("meta[name='viewport']")) {
      const meta = document.createElement("meta");
      meta.name = "viewport";
      meta.content = "width=device-width, initial-scale=1";
      document.head.appendChild(meta);
    }

    const sections = ["home", "about", "education", "projects", "contact"];
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          const id = e.target.id;
          setActive(id.charAt(0).toUpperCase() + id.slice(1));
        }
      });
    }, { threshold: 0.3 });
    sections.forEach(s => { const el = document.getElementById(s); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  const divider = (
    <div style={{ height: 1, background: dark ? "rgba(255,45,120,0.12)" : "rgba(255,45,120,0.1)", maxWidth: 1000, margin: "0 auto" }} />
  );

  return (
    <div style={{ background: dark ? "#08000e" : "#fafafa", color: dark ? "#e8e8e8" : "#0a0012", minHeight: "100vh", transition: "background 0.3s, color 0.3s" }}>
      <Nav active={active} setActive={setActive} dark={dark} setDark={setDark} />
      <Home dark={dark} />
      {divider}
      <About dark={dark} />
      {divider}
      <Education dark={dark} />
      {divider}
      <Projects dark={dark} />
      {divider}
      <Contact dark={dark} />
      <footer style={{
        textAlign: "center", padding: "24px 1.5rem",
        borderTop: `1px solid ${dark ? "rgba(255,45,120,0.1)" : "rgba(255,45,120,0.12)"}`,
        fontFamily: "'DM Mono', monospace", fontSize: 12,
        color: dark ? "#444" : "#ccc",
      }}>
        2025 Dyanne Angelica B. Tabuso
        <span style={{ margin: "0 10px", color: COLORS.pink }}>—</span>
        Taguig City, Philippines
      </footer>
    </div>
  );
}