import { useState, useEffect } from 'react'
import { questionnaireApi } from '../api/questionnaire'

const TYPE_LABELS = {
  questionnaire: 'Опросный лист',
  configurator:  'Конфигуратор',
  request:       'Заявка',
}

const TYPE_COLORS = {
  questionnaire: 'bg-blue-100 text-blue-700',
  configurator:  'bg-purple-100 text-purple-700',
  request:       'bg-green-100 text-green-700',
}

const TYPE_ICONS = {
  questionnaire: '📋',
  configurator:  '⚙️',
  request:       '📝',
}

export default function FormsListPage({ onSelect }) {
  const [forms, setForms] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    questionnaireApi.list()
      .then(res => { if (res.success) setForms(res.data) })
      .finally(() => setLoading(false))
  }, [])

  const filtered = filter === 'all'
    ? forms
    : forms.filter(f => f.form_type === filter)

  const types = [...new Set(forms.map(f => f.form_type))]

  if (loading) return (
    <div className="flex items-center justify-center py-24 text-gray-400 text-sm">
      Загрузка...
    </div>
  )

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Опросные листы</h1>
        <p className="text-sm text-gray-500">
          Выберите тип оборудования для подбора
        </p>
      </div>

      {/* Фильтр по типу */}
      {types.length > 1 && (
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
              filter === 'all'
                ? 'bg-gray-900 text-white'
                : 'bg-white border border-gray-300 text-gray-600 hover:bg-gray-50'
            }`}>
            Все
          </button>
          {types.map(type => (
            <button key={type}
              onClick={() => setFilter(type)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                filter === type
                  ? 'bg-gray-900 text-white'
                  : 'bg-white border border-gray-300 text-gray-600 hover:bg-gray-50'
              }`}>
              {TYPE_LABELS[type] || type}
            </button>
          ))}
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-200 p-12 text-center text-gray-400 text-sm">
          Нет доступных форм
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {filtered.map(form => (
            <button key={form.id}
              onClick={() => onSelect(form.slug)}
              className="bg-white rounded-xl border border-gray-200 p-6 text-left
                         hover:border-blue-300 hover:shadow-md transition-all group">
              <div className="flex items-start justify-between mb-3">
                <span className="text-2xl">{TYPE_ICONS[form.form_type] || '📄'}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${TYPE_COLORS[form.form_type] || 'bg-gray-100 text-gray-600'}`}>
                  {TYPE_LABELS[form.form_type] || form.form_type}
                </span>
              </div>
              <h2 className="text-sm font-semibold text-gray-900 group-hover:text-blue-600 transition-colors leading-snug">
                {form.name}
              </h2>
              {form.description && (
                <p className="text-xs text-gray-500 mt-1.5 line-clamp-2">
                  {form.description}
                </p>
              )}
              <div className="mt-4 text-xs text-blue-600 font-medium group-hover:underline">
                Заполнить →
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}