interface StartScreenProps {
  onStart: () => void;
}

export function StartScreen({ onStart }: StartScreenProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center px-6">
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-soft text-accent text-xs font-medium tracking-wide uppercase mb-6">
          Grammaire française
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-text-primary leading-tight">
          Passé composé
          <br />
          <span className="text-text-tertiary">ou</span> imparfait ?
        </h1>
        <p className="mt-4 text-lg text-text-secondary max-w-md mx-auto leading-relaxed">
          Testez votre maîtrise des temps du passé avec 25 questions de niveau B1–B2.
        </p>
      </div>

      <button
        onClick={onStart}
        className="px-8 py-3.5 rounded-xl bg-accent text-white font-medium text-lg hover:bg-accent-hover transition-all duration-200 shadow-sm hover:shadow-md cursor-pointer active:scale-[0.97]"
      >
        Commencer
      </button>

      <div className="mt-12 grid grid-cols-3 gap-6 text-center max-w-sm mx-auto">
        <div>
          <div className="text-2xl font-bold text-text-primary">25</div>
          <div className="text-xs text-text-tertiary mt-0.5">questions</div>
        </div>
        <div>
          <div className="text-2xl font-bold text-text-primary">9</div>
          <div className="text-xs text-text-tertiary mt-0.5">règles</div>
        </div>
        <div>
          <div className="text-2xl font-bold text-text-primary">B1–B2</div>
          <div className="text-xs text-text-tertiary mt-0.5">niveau</div>
        </div>
      </div>
    </div>
  );
}
