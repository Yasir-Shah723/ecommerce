export function ProductCardSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="aspect-[3/4] bg-cream-dark dark:bg-espresso-light rounded-sm mb-4" />
      <div className="h-3 bg-cream-dark dark:bg-espresso-light w-3/4 mb-2" />
      <div className="h-3 bg-cream-dark dark:bg-espresso-light w-1/2" />
    </div>
  )
}

export function PageLoader() {
  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-cream dark:bg-charcoal">
      <div className="text-center">
        <h1 className="font-display text-4xl md:text-5xl tracking-[0.3em] text-gradient-gold mb-6">
          YASIRO
        </h1>
        <div className="w-48 h-px bg-espresso/10 dark:bg-cream/10 mx-auto overflow-hidden">
          <div className="h-full bg-bronze animate-[loading_1.5s_ease-in-out_infinite]" style={{ width: '40%' }} />
        </div>
      </div>
      <style>{`@keyframes loading { 0% { transform: translateX(-100%); } 100% { transform: translateX(350%); } }`}</style>
    </div>
  )
}
