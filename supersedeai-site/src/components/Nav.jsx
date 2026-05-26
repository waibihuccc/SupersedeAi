import { navItems } from '../content/siteContent';

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/95 text-white backdrop-blur-xl">
      <nav className="mx-auto flex h-11 max-w-6xl items-center justify-between px-5 text-xs">
        <a href="#top" className="font-semibold tracking-[-0.01em]">
          SupersedeAI
        </a>
        <div className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="text-white/80 transition hover:text-white">
              {item.label}
            </a>
          ))}
        </div>
        <a
          href="#booking"
          className="rounded-full bg-action px-4 py-1.5 text-xs font-medium text-white transition active:scale-95"
        >
          预约
        </a>
      </nav>
    </header>
  );
}
