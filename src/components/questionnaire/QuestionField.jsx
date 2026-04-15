import { evaluateCondition } from '../../hooks/useVisibility'

export default function QuestionField({ field, value, onChange, answers }) {
  const visible = evaluateCondition(field.visibility_condition, answers)
  if (!visible) return null

  const inputClass = `w-full px-3 py-2 border border-gray-300 rounded-lg text-sm
    focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`

  return (
    <div className="p-5 border-b border-gray-100 last:border-0">
      {field.field_type !== 'heading' && (
        <div className="flex items-start justify-between mb-3">
          <label className="text-sm font-medium text-gray-800 leading-snug">
            {field.label}
            {field.is_required && <span className="text-red-500 ml-0.5">*</span>}
          </label>
          {field.unit && (
            <span className="text-xs text-gray-400 ml-2 shrink-0">{field.unit}</span>
          )}
        </div>
      )}

      {field.field_type === 'text' && (
        <input type="text" className={inputClass}
          placeholder={field.placeholder}
          value={value || ''}
          onChange={e => onChange(field.code, e.target.value)} />
      )}

      {field.field_type === 'number' && (
        <div className="flex items-center gap-2">
          <input type="number" className="w-40 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder={field.placeholder || '0'}
            value={value || ''}
            onChange={e => onChange(field.code, e.target.value)} />
          {field.unit && <span className="text-sm text-gray-500">{field.unit}</span>}
        </div>
      )}

      {field.field_type === 'textarea' && (
        <textarea rows={3} className={inputClass + ' resize-none'}
          placeholder={field.placeholder}
          value={value || ''}
          onChange={e => onChange(field.code, e.target.value)} />
      )}

      {field.field_type === 'radio' && (
        <div className="flex flex-wrap gap-3">
          {field.options.map(opt => (
            <label key={opt.value} className="flex items-center gap-2 cursor-pointer group">
              <input type="radio" name={field.code} value={opt.value}
                checked={value === opt.value}
                onChange={() => onChange(field.code, opt.value)}
                className="w-4 h-4 text-blue-600" />
              <span className="text-sm text-gray-700 group-hover:text-gray-900">
                {opt.label}
              </span>
            </label>
          ))}
        </div>
      )}

      {field.field_type === 'checkbox' && (
        <div className="flex flex-wrap gap-3">
          {field.options.map(opt => {
            const checked = Array.isArray(value) && value.includes(opt.value)
            return (
              <label key={opt.value} className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" value={opt.value}
                  checked={checked}
                  onChange={e => {
                    const cur = Array.isArray(value) ? value : []
                    onChange(field.code, e.target.checked
                      ? [...cur, opt.value]
                      : cur.filter(v => v !== opt.value))
                  }}
                  className="w-4 h-4 text-blue-600 rounded" />
                <span className="text-sm text-gray-700">{opt.label}</span>
              </label>
            )
          })}
        </div>
      )}

      {field.field_type === 'select' && (
        <select className={inputClass + ' bg-white'}
          value={value || ''}
          onChange={e => onChange(field.code, e.target.value)}>
          <option value="">— Выберите —</option>
          {field.options.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      )}

      {field.field_type === 'group' && field.extra?.fields && (
        <div className="flex flex-wrap gap-4">
          {field.extra.fields.map(sub => (
            <div key={sub.code} className="flex items-center gap-2">
              <label className="text-sm text-gray-600">{sub.label}</label>
              <input type="number"
                className="w-28 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={value?.[sub.code] || ''}
                onChange={e => onChange(field.code, { ...(value || {}), [sub.code]: e.target.value })} />
              {sub.unit && <span className="text-sm text-gray-500">{sub.unit}</span>}
            </div>
          ))}
        </div>
      )}

      {field.field_type === 'file' && (
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-blue-400 transition-colors">
          <input type="file" id={`file_${field.code}`} className="hidden"
            onChange={e => onChange(field.code, e.target.files[0]?.name)} />
          <label htmlFor={`file_${field.code}`} className="cursor-pointer text-sm text-gray-500">
            <span className="text-blue-600 hover:underline">Выберите файл</span> или перетащите
            {value && <div className="mt-1 text-blue-600">{value}</div>}
          </label>
          {field.help_text && <p className="text-xs text-gray-400 mt-1">{field.help_text}</p>}
        </div>
      )}

      {field.field_type === 'heading' && (
        <div className="font-semibold text-gray-800">{field.label}</div>
      )}

      {field.help_text && field.field_type !== 'file' && (
        <p className="text-xs text-gray-400 mt-1.5">{field.help_text}</p>
      )}
    </div>
  )
}