export function evaluateCondition(condition, answers) {
    if (!condition) return true
    const current = answers[condition.field]
    if (current === undefined || current === null || current === '') return false
    switch (condition.op) {
      case 'eq':  return current === condition.val
      case 'neq': return current !== condition.val
      case 'in':  return condition.val.includes(current)
      case 'gt':  return parseFloat(current) > parseFloat(condition.val)
      case 'gte': return parseFloat(current) >= parseFloat(condition.val)
      case 'lt':  return parseFloat(current) < parseFloat(condition.val)
      case 'lte': return parseFloat(current) <= parseFloat(condition.val)
      default:    return true
    }
  }
  
  export function useVisibility(fields, answers) {
    return (fieldCode) => {
      const field = fields.find(f => f.code === fieldCode)
      if (!field) return true
      return evaluateCondition(field.visibility_condition, answers)
    }
  }