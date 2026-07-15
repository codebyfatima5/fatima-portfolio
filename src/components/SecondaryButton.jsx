function SecondaryButton({ children, href }) {
  return (
    <a
      href={href}
      className="inline-flex items-center justify-center px-6 py-3 rounded-full
      border border-cyan-400 text-cyan-400 font-semibold
      hover:bg-cyan-400 hover:text-slate-900
      transition-all duration-300"
    >
      {children}
    </a>
  );
}

export default SecondaryButton;