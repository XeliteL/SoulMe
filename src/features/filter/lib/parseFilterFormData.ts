import { parseFilter } from "../model/filterSchema"

export const parseFilterFormData = (formData: FormData) => {
  const params: Record<string, unknown> = {}

  for (const key of new Set(formData.keys())) {
    const values = formData.getAll(key)

    params[key] = values.length === 1 ? values[0] : values
  }

  return parseFilter(params)
}
