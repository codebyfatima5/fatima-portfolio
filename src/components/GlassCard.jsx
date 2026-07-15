function GlassCard({ children }) {
  return (
    <div
      className="
      bg-white/5
      backdrop-blur-xl
      border border-white/10
      rounded-3xl
      shadow-xl
      p-6"
    >
      {children}
    </div>
  );
}

export default GlassCard;