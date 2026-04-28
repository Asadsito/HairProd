export default function SectionLabel({ children }) {
  return (
    <div className="flex items-center justify-center gap-3 mb-4">
      <div className="h-px w-8 bg-primary/40" />
      <span className="font-body text-[10px] tracking-[0.35em] uppercase text-primary/70">
        {children}
      </span>
      <div className="h-px w-8 bg-primary/40" />
    </div>
  );
}