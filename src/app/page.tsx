import Link from "next/link";

export default function CalendarHome() {
  return (
    <main className="flex-1 flex flex-col items-center justify-center p-6 w-full h-full relative">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none opacity-[0.03] overflow-hidden">
        <div className="absolute top-[-10%] left-[20%] w-[2px] h-[120%] bg-primary rotate-12"></div>
        <div className="absolute top-[-10%] right-[30%] w-[2px] h-[120%] bg-primary -rotate-12"></div>
        <div className="absolute top-[30%] left-[-10%] w-[120%] h-[2px] bg-primary rotate-3"></div>
      </div>

      <div className="relative z-10 w-full max-w-[600px] flex flex-col gap-10">
        <div className="text-center space-y-4">
          <h1 className="font-display font-bold text-4xl md:text-5xl text-primary leading-tight tracking-tight">
            Qual foi sua escala <br className="md:hidden" />
            <span className="highlight-mint">de ontem</span>?
          </h1>
          <p className="font-body text-text-muted text-lg font-medium max-w-md mx-auto">
            Selecione para gerar sua previsão mensal.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
          <Link href="/summary?shift=0" className="group card-interaction hover-night relative flex flex-col justify-between p-6 bg-surface border border-gray-200 rounded-xl h-[140px] text-left w-full">
            <div className="flex items-start justify-between w-full">
              <div className="p-2 rounded-lg bg-shift-night/10 text-shift-night group-hover:bg-shift-night group-hover:text-white transition-colors">
                <span className="material-symbols-outlined text-[28px]">bedtime</span>
              </div>
              <div className="h-2 w-2 rounded-full bg-shift-night"></div>
            </div>
            <div className="flex items-end justify-between w-full mt-auto">
              <span className="font-display font-bold text-xl text-primary">Escala 1</span>
              <span className="font-mono text-sm font-medium text-text-muted group-hover:text-shift-night transition-colors">18:00 - 00:00</span>
            </div>
          </Link>

          <Link href="/summary?shift=1" className="group card-interaction hover-afternoon relative flex flex-col justify-between p-6 bg-surface border border-gray-200 rounded-xl h-[140px] text-left w-full">
            <div className="flex items-start justify-between w-full">
              <div className="p-2 rounded-lg bg-shift-afternoon/10 text-shift-afternoon group-hover:bg-shift-afternoon group-hover:text-white transition-colors">
                <span className="material-symbols-outlined text-[28px]">sunny</span>
              </div>
              <div className="h-2 w-2 rounded-full bg-shift-afternoon"></div>
            </div>
            <div className="flex items-end justify-between w-full mt-auto">
              <span className="font-display font-bold text-xl text-primary">Escala 2</span>
              <span className="font-mono text-sm font-medium text-text-muted group-hover:text-shift-afternoon transition-colors">12:00 - 18:00</span>
            </div>
          </Link>

          <Link href="/summary?shift=2" className="group card-interaction hover-morning relative flex flex-col justify-between p-6 bg-surface border border-gray-200 rounded-xl h-[140px] text-left w-full">
            <div className="flex items-start justify-between w-full">
              <div className="p-2 rounded-lg bg-shift-morning/10 text-shift-morning group-hover:bg-shift-morning group-hover:text-white transition-colors">
                <span className="material-symbols-outlined text-[28px]">wb_twilight</span>
              </div>
              <div className="h-2 w-2 rounded-full bg-shift-morning"></div>
            </div>
            <div className="flex items-end justify-between w-full mt-auto">
              <span className="font-display font-bold text-xl text-primary">Escala 3</span>
              <span className="font-mono text-sm font-medium text-text-muted group-hover:text-shift-morning transition-colors">06:00 - 12:00</span>
            </div>
          </Link>

          <Link href="/summary?shift=3" className="group card-interaction hover-off relative flex flex-col justify-between p-6 bg-surface border border-gray-200 rounded-xl h-[140px] text-left w-full">
            <div className="flex items-start justify-between w-full">
              <div className="p-2 rounded-lg bg-shift-off/10 text-shift-off group-hover:bg-shift-off group-hover:text-white transition-colors">
                <span className="material-symbols-outlined text-[28px]">weekend</span>
              </div>
              <div className="h-2 w-2 rounded-full bg-shift-off"></div>
            </div>
            <div className="flex items-end justify-between w-full mt-auto">
              <span className="font-display font-bold text-xl text-primary">Folga</span>
              <span className="font-mono text-sm font-medium text-text-muted group-hover:text-shift-off transition-colors">Livre</span>
            </div>
          </Link>
        </div>

        <div className="text-center pt-6">
          <p className="text-xs text-text-muted font-body">
            A previsão será calculada automaticamente.
          </p>
        </div>
      </div>
    </main>
  );
}
