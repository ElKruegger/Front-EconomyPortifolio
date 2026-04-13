import { type FormEvent, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '../../stores/authStore'
import { ProfileType } from '../../types'

type Step = 'credentials' | 'verify-code'
type Mode = 'login' | 'register'

const PROFILE_OPTIONS = [
  {
    value: ProfileType.PessoaFisica,
    label: 'Pessoa Física',
    description: 'Gestão financeira pessoal',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
  },
  {
    value: ProfileType.Empresa,
    label: 'Empresa',
    description: 'Para PMEs e microempresas',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
  {
    value: ProfileType.Contador,
    label: 'Contador',
    description: 'Gerencie múltiplos clientes',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
  },
] as const

function Spinner() {
  return (
    <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
    </svg>
  )
}

function ErrorAlert({ message }: { message: string }) {
  return (
    <div
      className="mb-4 flex items-start gap-2 rounded-xl p-3 text-sm"
      style={{
        background: 'rgba(192,57,43,0.08)',
        border: '1px solid rgba(192,57,43,0.20)',
        color: 'var(--ep-red)',
      }}
    >
      <svg className="w-4 h-4 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
      <span>{message}</span>
    </div>
  )
}

function FormField({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label
        className="block text-xs font-medium mb-1.5"
        style={{ color: 'var(--ep-text-muted)' }}
      >
        {label}
      </label>
      {children}
    </div>
  )
}

export function LoginPage() {
  const [mode, setMode] = useState<Mode>('login')
  const [step, setStep] = useState<Step>('credentials')

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [code, setCode] = useState('')
  const [profileType, setProfileType] = useState<typeof ProfileType[keyof typeof ProfileType]>(
    ProfileType.PessoaFisica
  )
  const [companyName, setCompanyName] = useState('')

  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const navigate = useNavigate()
  const { login, register, verifyCode, isAuthenticated, pendingEmail } = useAuthStore()

  if (isAuthenticated) {
    navigate('/', { replace: true })
    return null
  }

  async function handleCredentials(e: FormEvent) {
    e.preventDefault()
    setError('')
    setIsSubmitting(true)
    try {
      if (mode === 'login') {
        await login(email, password)
      } else {
        await register({
          name, email, password, profileType,
          companyName: profileType === ProfileType.Empresa ? companyName : undefined,
        })
      }
      setStep('verify-code')
    } catch (err) {
      setError((err as Error).message || 'Erro ao processar. Tente novamente.')
    } finally {
      setIsSubmitting(false)
    }
  }

  async function handleVerifyCode(e: FormEvent) {
    e.preventDefault()
    setError('')
    setIsSubmitting(true)
    try {
      await verifyCode(pendingEmail ?? email, code)
      navigate('/')
    } catch (err) {
      setError((err as Error).message || 'Código inválido.')
    } finally {
      setIsSubmitting(false)
    }
  }

  function switchMode(m: Mode) {
    setMode(m)
    setStep('credentials')
    setError('')
    setName('')
    setPassword('')
    setCode('')
    setProfileType(ProfileType.PessoaFisica)
    setCompanyName('')
  }

  return (
    <div className="min-h-screen flex" style={{ background: 'var(--ep-bg)' }}>

      {/* Painel esquerdo — branding */}
      <div
        className="hidden lg:flex lg:w-5/12 flex-col justify-between p-12"
        style={{
          background: 'var(--ep-surface)',
          borderRight: '1px solid var(--ep-border)',
        }}
      >
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"
            style={{ color: 'var(--ep-gold)' }}>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="text-sm font-semibold" style={{ color: 'var(--ep-text)' }}>Economy</span>
          <span className="text-sm font-medium" style={{ color: 'var(--ep-gold)' }}>Portfolio</span>
        </div>

        {/* Tagline central */}
        <div>
          <h1 className="text-3xl font-bold leading-tight mb-4" style={{ color: 'var(--ep-text)' }}>
            Gestão financeira
            <br />
            <span style={{ color: 'var(--ep-gold)' }}>inteligente.</span>
          </h1>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--ep-text-muted)' }}>
            Controle receitas, despesas e investimentos em um único lugar.
          </p>

          {/* Features */}
          <div className="mt-8 space-y-3.5">
            {[
              'Lançamentos manuais e via planilha',
              'Carteiras multi-moeda e portfólio de ativos',
              'Relatórios automáticos por e-mail',
              'Perfis: Pessoa Física, Empresa, Contador',
            ].map((feat) => (
              <div key={feat} className="flex items-center gap-3">
                <div
                  className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                  style={{ background: 'var(--ep-gold)' }}
                />
                <span className="text-sm" style={{ color: 'var(--ep-text-muted)' }}>{feat}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <p className="text-xs" style={{ color: 'var(--ep-text-faint)' }}>
          Economy Portfolio © {new Date().getFullYear()} · Prototype v0.3
        </p>
      </div>

      {/* Painel direito — formulário */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-sm">

          {/* Mobile: Logo */}
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"
              style={{ color: 'var(--ep-gold)' }}>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-sm font-semibold" style={{ color: 'var(--ep-text)' }}>
              Economy<span style={{ color: 'var(--ep-gold)' }}>Portfolio</span>
            </span>
          </div>

          {step === 'credentials' ? (
            <>
              {/* Título */}
              <div className="mb-7">
                <h2 className="text-2xl font-bold mb-1" style={{ color: 'var(--ep-text)' }}>
                  {mode === 'login' ? 'Bem-vindo de volta' : 'Criar conta'}
                </h2>
                <p className="text-sm" style={{ color: 'var(--ep-text-muted)' }}>
                  {mode === 'login'
                    ? 'Acesse sua conta para continuar'
                    : 'Escolha seu perfil e comece agora'}
                </p>
              </div>

              {/* Tabs login/cadastro — underline style */}
              <div className="ep-tabs mb-6">
                {(['login', 'register'] as Mode[]).map((m) => (
                  <button
                    key={m}
                    onClick={() => switchMode(m)}
                    className={`ep-tab ${mode === m ? 'active' : ''}`}
                    style={{ padding: '0.5rem 1.25rem' }}
                  >
                    {m === 'login' ? 'Login' : 'Cadastro'}
                  </button>
                ))}
              </div>

              {error && <ErrorAlert message={error} />}

              <form onSubmit={handleCredentials} className="space-y-4">
                {mode === 'register' && (
                  <>
                    <FormField label="Nome completo">
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        placeholder="Seu nome completo"
                        className="ep-input"
                      />
                    </FormField>

                    {/* Seleção de perfil */}
                    <div>
                      <label className="block text-xs font-medium mb-2" style={{ color: 'var(--ep-text-muted)' }}>
                        Tipo de perfil
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {PROFILE_OPTIONS.map((opt) => {
                          const isSel = profileType === opt.value
                          return (
                            <button
                              key={opt.value}
                              type="button"
                              onClick={() => {
                                setProfileType(opt.value)
                                if (opt.value !== ProfileType.Empresa) setCompanyName('')
                              }}
                              className="flex flex-col items-center gap-1.5 p-3 rounded-xl text-xs font-medium transition-all duration-150"
                              style={
                                isSel
                                  ? {
                                      background: 'var(--ep-gold-dim)',
                                      border: '1px solid var(--ep-gold-border)',
                                      color: 'var(--ep-gold)',
                                    }
                                  : {
                                      background: 'var(--ep-surface-2)',
                                      border: '1px solid var(--ep-border)',
                                      color: 'var(--ep-text-faint)',
                                    }
                              }
                            >
                              <span>{opt.icon}</span>
                              <span className="text-center leading-tight">{opt.label}</span>
                            </button>
                          )
                        })}
                      </div>
                      <p className="mt-1.5 text-xs" style={{ color: 'var(--ep-text-faint)' }}>
                        {PROFILE_OPTIONS.find((o) => o.value === profileType)?.description}
                      </p>
                    </div>

                    {profileType === ProfileType.Empresa && (
                      <FormField label="Nome da empresa">
                        <input
                          type="text"
                          value={companyName}
                          onChange={(e) => setCompanyName(e.target.value)}
                          required
                          placeholder="Razão social ou nome fantasia"
                          className="ep-input"
                        />
                      </FormField>
                    )}
                  </>
                )}

                <FormField label="E-mail">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="seu@email.com"
                    className="ep-input"
                  />
                </FormField>

                <FormField label="Senha">
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    placeholder="••••••••"
                    className="ep-input"
                  />
                </FormField>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="ep-btn ep-btn-gold w-full mt-2"
                  style={{ height: '2.75rem' }}
                >
                  {isSubmitting ? (
                    <><Spinner /><span>Processando...</span></>
                  ) : (
                    <span>{mode === 'login' ? 'Entrar' : 'Criar Conta'}</span>
                  )}
                </button>
              </form>

              {mode === 'login' && (
                <p className="text-center mt-4 text-xs" style={{ color: 'var(--ep-text-faint)' }}>
                  Um código de verificação será enviado ao seu e-mail.
                </p>
              )}
            </>
          ) : (
            /* ── Etapa 2: Verificação de código ── */
            <>
              <div className="text-center mb-8">
                <div
                  className="inline-flex w-14 h-14 items-center justify-center rounded-full mb-4"
                  style={{ background: 'var(--ep-gold-dim)', border: '1px solid var(--ep-gold-border)' }}
                >
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"
                    style={{ color: 'var(--ep-gold)' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h2 className="text-xl font-bold mb-1" style={{ color: 'var(--ep-text)' }}>
                  Verifique seu e-mail
                </h2>
                <p className="text-sm" style={{ color: 'var(--ep-text-muted)' }}>
                  Código enviado para{' '}
                  <span style={{ color: 'var(--ep-text)' }}>{pendingEmail ?? email}</span>
                </p>
              </div>

              {error && <ErrorAlert message={error} />}

              <form onSubmit={handleVerifyCode} className="space-y-4">
                <FormField label="Código de 6 dígitos">
                  <input
                    type="text"
                    value={code}
                    onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    required
                    maxLength={6}
                    placeholder="000000"
                    className="ep-input text-center text-2xl font-mono ep-num"
                    style={{ letterSpacing: '0.5em' }}
                  />
                </FormField>

                <button
                  type="submit"
                  disabled={isSubmitting || code.length !== 6}
                  className="ep-btn ep-btn-gold w-full"
                  style={{ height: '2.75rem' }}
                >
                  {isSubmitting ? (
                    <><Spinner /><span>Verificando...</span></>
                  ) : (
                    <span>Confirmar e Entrar</span>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => { setStep('credentials'); setError(''); setCode('') }}
                  className="w-full text-sm py-2 transition-colors"
                  style={{ color: 'var(--ep-text-faint)', background: 'transparent', border: 'none', cursor: 'pointer' }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--ep-text-muted)')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--ep-text-faint)')}
                >
                  ← Voltar
                </button>
              </form>

              <p className="text-center mt-6 text-xs" style={{ color: 'var(--ep-text-faint)' }}>
                O código expira em 15 minutos. Verifique também o spam.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
