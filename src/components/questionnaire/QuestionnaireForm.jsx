import { useState } from 'react'
import QuestionField from './QuestionField'
import { questionnaireApi } from '../../api/questionnaire'
import { useAuth } from '../../contexts/AuthContext'

const CONTACT_FIELDS = [
  { name: 'organization', label: 'Название организации, ИНН' },
  { name: 'contact_name', label: 'Контактное лицо' },
  { name: 'contact_phone', label: 'Телефон / факс / e-mail' },
  { name: 'contact_email', label: 'E-mail' },
  { name: 'object_name', label: 'Наименование, адрес объекта' },
]

export default function QuestionnaireForm({ form, responseId = null, initialAnswers = {}, initialContact = {} }) {
  const { token } = useAuth()
  const [answers, setAnswers] = useState(initialAnswers)
  const [contact, setContact] = useState(initialContact)
  const [saving, setSaving] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [savedId, setSavedId] = useState(responseId)
  const [message, setMessage] = useState(null)

  const handleAnswer = (code, value) => {
    setAnswers(prev => ({ ...prev, [code]: value }))
  }

  const handleContact = (name, value) => {
    setContact(prev => ({ ...prev, [name]: value }))
  }

  const buildPayload = (status) => ({
    ...contact,
    status,
    response_id: savedId || undefined,
    answers,
  })

  const handleSaveDraft = async () => {
    setSaving(true)
    setMessage(null)
    const res = await questionnaireApi.respond(form.slug, buildPayload('draft'), token)
    setSaving(false)
    if (res.success) {
      setSavedId(res.data.id)
      setMessage({ type: 'success', text: `Черновик сохранён (id=${res.data.id})` })
    } else {
      setMessage({ type: 'error', text: res.error || 'Ошибка сохранения' })
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setMessage(null)
    const res = await questionnaireApi.respond(form.slug, buildPayload('submitted'), token)
    setSubmitting(false)
    if (res.success) {
      setMessage({ type: 'success', text: 'Опросный лист отправлен! Менеджер свяжется с вами.' })
    } else {
      setMessage({ type: 'error', text: res.error || 'Ошибка отправки' })
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-4">
          Контактные данные
        </h2>
        <div className="grid grid-cols-1 gap-4">
          {CONTACT_FIELDS.map(f => (
            <div key={f.name}>
              <label className="block text-sm font-medium text-gray-700 mb-1">{f.label}</label>
              <input type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={contact[f.name] || ''}
                onChange={e => handleContact(f.name, e.target.value)}
                placeholder={f.label} />
            </div>
          ))}
        </div>
      </div>

      {form.sections.map(section => (
        <div key={section.id}>
          {section.title && (
            <div className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold text-sm uppercase tracking-wide">
              {section.title}
            </div>
          )}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 divide-y divide-gray-100">
            {section.fields.map(field => (
              <QuestionField
                key={field.id}
                field={field}
                value={answers[field.code]}
                onChange={handleAnswer}
                answers={answers}
              />
            ))}
          </div>
        </div>
      ))}

      {message && (
        <div className={`px-4 py-3 rounded-lg text-sm ${
          message.type === 'success'
            ? 'bg-green-50 text-green-700 border border-green-200'
            : 'bg-red-50 text-red-700 border border-red-200'
        }`}>
          {message.text}
        </div>
      )}

      <div className="flex gap-3 pb-8">
        <button type="button" onClick={handleSaveDraft} disabled={saving}
          className="px-6 py-2.5 text-sm font-medium rounded-lg border border-gray-300
                     text-gray-700 hover:bg-gray-50 disabled:opacity-40 transition-colors">
          {saving ? 'Сохраняю...' : '💾 Сохранить черновик'}
        </button>
        <button type="submit" disabled={submitting}
          className="px-6 py-2.5 text-sm font-medium rounded-lg bg-blue-600
                     hover:bg-blue-700 disabled:opacity-40 text-white transition-colors">
          {submitting ? 'Отправка...' : '📤 Отправить'}
        </button>
      </div>
    </form>
  )
}
