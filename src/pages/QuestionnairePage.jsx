import { useState, useEffect } from 'react'
import { questionnaireApi } from '../api/questionnaire'
import QuestionnaireForm from '../components/questionnaire/QuestionnaireForm'

export default function QuestionnairePage({ slug, onBack }) {
  const [form, setForm] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    questionnaireApi.getForm(slug)
      .then(res => {
        if (res.success) setForm(res.data)
        else setError(res.error)
      })
      .catch(() => setError('Ошибка загрузки'))
      .finally(() => setLoading(false))
  }, [slug])

  if (loading) return (
    <div className="flex items-center justify-center py-24 text-gray-400 text-sm">
      Загрузка...
    </div>
  )

  if (error) return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-600 text-sm">
        {error}
      </div>
    </div>
  )

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
        {onBack && (
        <button onClick={onBack}
          className="text-sm text-gray-500 hover:text-gray-700 mb-4 flex items-center gap-1">
          ← Назад к списку
        </button>
      )}
      {/* Шапка */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold text-gray-900">{form.name}</h1>
          <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full capitalize">
            {form.form_type}
          </span>
        </div>
        {form.description && (
          <p className="text-sm text-gray-500 mt-2">{form.description}</p>
        )}
      </div>

      <QuestionnaireForm form={form} />
    </div>
  )
}