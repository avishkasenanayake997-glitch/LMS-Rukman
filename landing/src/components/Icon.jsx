const P = {
  code: "M8 8l-5 4 5 4M16 8l5 4-5 4M14 5l-4 14",
  video: "M3 7h12v10H3zM15 11l6-3v8l-6-3",
  cap: "M2 9l10-5 10 5-10 5zM6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5",
  award: "M12 14a6 6 0 100-12 6 6 0 000 12zM8.5 13L7 22l5-3 5 3-1.5-9",
  chat: "M4 5h16v11H9l-5 4z",
  chart: "M4 20V10M10 20V4M16 20v-7M22 20H2",
  clock: "M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3 2",
  users: "M9 11a4 4 0 100-8 4 4 0 000 8zM2 21v-1a6 6 0 0112 0v1M17 11a3 3 0 100-6M22 21v-1a5 5 0 00-4-5",
  arrow: "M5 19L19 5M8 5h11v11",
  play: "M8 5v14l11-7z",
  book: "M4 4h7a3 3 0 013 3v13a2 2 0 00-2-2H4zM20 4h-6M20 4v14h-6",
  palette: "M12 3a9 9 0 100 18c1.5 0 2-1 1.5-2.2S13 17 14.5 17H17a4 4 0 004-4c0-5-4-10-9-10z",
  db: "M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3",
  menu: "M4 7h16M4 12h16M4 17h10",
  x: "M5 5l14 14M19 5L5 19",
  wa: "M3 21l1.6-4.7A9 9 0 1 1 12 21a9 9 0 0 1-4.3-1.1zM8.5 8.5c0 3.5 3.5 7 7 7l1.5-1.8-2.2-1-1 1c-1.3-.5-2.5-1.7-3-3l1-1-1-2.2z",
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2",
  cal: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4",
  check: "M5 12l5 5L20 7",
  star: "M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z",
  scale: "M12 3v18M7 21h10M5 7h14M5 7l-3 6a3 3 0 0 0 6 0zM19 7l-3 6a3 3 0 0 0 6 0z",
};
export default function Icon({ name, size = 24, ...r }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...r}>
      <path d={P[name]} />
    </svg>
  );
}
