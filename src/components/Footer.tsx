export default function Footer() {
  return (
    <footer className="border-t border-trash-white/10 bg-trash-black py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 md:flex-row lg:px-8">
        <div>
          <p className="font-[family-name:var(--font-display)] text-2xl tracking-widest text-trash-white">
            KALU PUTIK
          </p>
          <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-trash-silver">
            Trash to Couture · Tigray, Ethiopia
          </p>
        </div>

        <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-trash-silver/60">
          © {new Date().getFullYear()} @kaluputics — Imagination is the only luxury.
        </p>

        <div className="flex gap-6">
          <a
            href="https://instagram.com/kaluputics"
            target="_blank"
            rel="noopener noreferrer"
            className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-trash-silver transition-colors hover:text-trash-red-bright"
          >
            IG
          </a>
          <a
            href="https://tiktok.com/@kaluputics"
            target="_blank"
            rel="noopener noreferrer"
            className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-trash-silver transition-colors hover:text-trash-red-bright"
          >
            TT
          </a>
        </div>
      </div>
    </footer>
  );
}
