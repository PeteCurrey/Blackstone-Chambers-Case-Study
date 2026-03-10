export default function Footer() {
  return (
    <footer className="border-t border-white/8 px-8 md:px-16 lg:px-24 py-12">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div className="flex items-center gap-4">
          <span className="font-mono text-xs text-ivory tracking-ultra-wide uppercase">Avorria</span>
          <span className="w-px h-4 bg-white/20" />
          <span className="font-body text-xs text-warm-gray">Digital Design & Brand Agency</span>
        </div>

        <div className="flex items-center gap-6">
          <a href="https://www.avorria.co" className="font-body text-xs text-warm-gray hover:text-ivory transition-colors">
            www.avorria.co
          </a>
          <span className="font-body text-xs text-warm-gray/40">·</span>
          <span className="font-body text-xs text-warm-gray/40">Confidential</span>
        </div>
      </div>
    </footer>
  );
}
