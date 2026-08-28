export default function WindowFrame({ children, className = '' }) {
  return (
    <div className={`border-2 border-olive-600 bg-cream relative ${className}`}>
      {/* Barra superior con puntos decorativos */}
      <div className="flex justify-end items-center gap-2 px-6 py-3 border-b-2 border-olive-600">
        <span className="w-3 h-3 rounded-full bg-salmon" />
        <span className="w-3 h-3 rounded-full bg-lavanda" />
        <span className="w-3 h-3 rounded-full bg-sage" />
      </div>
      {children}
    </div>
  );
}

