import { useState, useEffect } from 'react'
import { questionnaireApi } from '../api/questionnaire'
import { useAuth } from '../contexts/AuthContext'

export default function MyResponsesPage({ onOpen }) {
  const { token } = useAuth()
  const [responses, setResponses] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!token) return
    questionnaireApi.myResponses(token)
      .then(res => { if (res.success) setResponses(res.data) })
      .finally(() => setLoading(false))
  }, [token])

  const handleCopy = async (id) => {
    const res = await questionnaireApi.copy(id, token)
    if (res.success) {
      setResponses(prev => [res.data, ...prev])
    }
  }

  if (loading) return <div className="text-center py-12 text-gray-400 text-sm">Загрузка...</div>

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-xl font-bold text-gray-900 mb-6">Мои опросные листы</h1>

      {responses.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-200 p-8 text-center text-gray-400 text-sm">
          Нет сохранённых опросных листов
        </div>
      ) : (
        <div className="space-y-3">
          {responses.map(r => (
            <div key={r.id}
              className="bg-white rounded-xl border border-gray-200 p-4 flex items-center justify-between">
              <div>
                <div className="text-sm font-medium text-gray-900">{r.form_name}</div>
                <div className="text-xs text-gray-500 mt-0.5">
                  {r.object_name || r.organization || '—'} ·{' '}
                  {new Date(r.created_at).toLocaleDateString('ru')}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className={`text-xs px-2 py-0.5 rounded-full ${
                  r.status === 'submitted'
                    ? 'bg-green-100 text-green-700'
                    : 'bg-yellow-100 text-yellow-700'
                }`}>
                  {r.status === 'submitted' ? 'Отправлен' : 'Черновик'}
                </span>
                <button onClick={() => onOpen(r.form_slug, r.id)}
                  className="text-xs text-blue-600 hover:underline">
                  Открыть
                </button>
                <button onClick={() => handleCopy(r.id)}
                  className="text-xs text-gray-500 hover:text-gray-700">
                  Копировать
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}