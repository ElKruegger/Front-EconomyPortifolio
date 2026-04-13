import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <div
      className="flex min-h-screen flex-col items-center justify-center gap-3"
      style={{ background: 'var(--ep-bg)' }}
    >
      <p
        className="text-8xl font-bold leading-none tracking-tight"
        style={{
          background: 'linear-gradient(135deg, var(--ep-gold) 0%, var(--ep-gold-light) 70%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}
      >
        404
      </p>

      <h1 className="text-xl font-semibold mt-2" style={{ color: 'var(--ep-text)' }}>
        Pagina nao encontrada
      </h1>

      <p className="text-sm text-center max-w-xs" style={{ color: 'var(--ep-text-muted)' }}>
        A pagina que voce esta procurando nao existe ou foi removida.
      </p>

      <Link to="/" className="ep-btn ep-btn-gold mt-4">
        Voltar ao Dashboard
      </Link>
    </div>
  )
}
