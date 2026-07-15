function PrimaryButton({ children, href }) {
  return (
    <a
      href={href}
      className="inline-flex items-center justify-center px-6 py-3 rounded-full
      bg-cyan-400 text-slate-900 font-semibold
      hover:bg-cyan-300 transition-all duration-300"
    >
      {children}
    </a>
  );
}

export default PrimaryButton;