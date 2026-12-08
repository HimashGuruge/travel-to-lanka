/**
  Renders text where *wrapped* segments become bold — mirrors the <b> emphasis
  used in the original static page (seed data keeps *asterisk* markers).
 */
export default function RichText({ text }) {
  if (!text) return null;
  const parts = String(text).split(/\*([^*]+)\*/g);
  return parts.map((part, i) => (i % 2 === 1 ? <b key={i}>{part}</b> : part));
}