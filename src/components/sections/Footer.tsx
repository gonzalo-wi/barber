export function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="font-[var(--font-heading)] text-lg">
          <span className="text-gradient">Studio</span>
          <span className="text-[var(--color-text)]"> Torres</span>
        </div>
        <div className="text-sm text-[var(--color-muted)] text-center">
          Av. Corrientes 1234, Buenos Aires · Lun–Sáb 9:00–19:00
        </div>
        <div className="text-xs text-[var(--color-muted)]">
          © {new Date().getFullYear()} Studio Torres
        </div>
      </div>
    </footer>
  );
}
