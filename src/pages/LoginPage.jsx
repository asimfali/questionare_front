import { useState } from 'react'
import { authApi } from '../api/auth'
import { useAuth } from '../contexts/AuthContext'

export default function LoginPage({ onSuccess }) {
  const { login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [code, setCode] = useState('')
  const [tempToken, setTempToken] = useState(null)
  const [step, setStep] = useState('login') // login | confirm | 2fa
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    const res = await authApi.login(email, password)
    setLoading(false)
    if (res.success && res.data) {
      login(res.data.access)
      onSuccess()
    } else if (res.requires_2fa) {
      setTempToken(res.temp_token)
      setStep('2fa')
    } else {
      setError(res.error || 'Ошибка входа')
    }
  }

  const handle2fa = async (e) => {
    e.preventDefault()
    setLoading(true)
    const res = await authApi.verify2fa(tempToken, code)
    setLoading(false)
    if (res.success) {
      login(res.data.access)
      onSuccess()
    } else {
      setError(res.error || 'Неверный код')
    }
  }

  const inputClass = `w-full px-3 py-2 border border-gray-300 rounded-lg text-sm
    focus:outline-none focus:ring-2 focus:ring-blue-500`

  return (
    <div className="max-w-sm mx-auto px-4 py-16">
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h1 className="text-lg font-bold text-gray-900 mb-6">
          {step === '2fa' ? 'Двухфакторная аутентификация' : 'Вход'}
        </h1>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-3 py-2 rounded-lg mb-4">
            {error}
          </div>
        )}

        {step === 'login' && (
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input type="email" className={inputClass}
                value={email} onChange={e => setEmail(e.target.value)} required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Пароль</label>
              <input type="password" className={inputClass}
                value={password} onChange={e => setPassword(e.target.value)} required />
            </div>
            <button type="submit" disabled={loading}
              className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm
                         font-medium rounded-lg disabled:opacity-40 transition-colors">
              {loading ? 'Вход...' : 'Войти'}
            </button>
          </form>
        )}

        {step === '2fa' && (
          <form onSubmit={handle2fa} className="space-y-4">
            <p className="text-sm text-gray-600">
              Введите код из письма
            </p>
            <input type="text" className={inputClass}
              placeholder="123456" maxLength={6}
              value={code} onChange={e => setCode(e.target.value)} required />
            <button type="submit" disabled={loading}
              className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm
                         font-medium rounded-lg disabled:opacity-40 transition-colors">
              {loading ? 'Проверка...' : 'Подтвердить'}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}