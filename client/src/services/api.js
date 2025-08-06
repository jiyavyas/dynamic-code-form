const API_BASE = process.env.REACT_APP_API_URL || "http://localhost:5000/api"

const apiRequest = async (endpoint, options = {}) => {
  const url = `${API_BASE}${endpoint}`
  const config = {
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  }

  if (config.body && typeof config.body === "object") {
    config.body = JSON.stringify(config.body)
  }

  const response = await fetch(url, config)

  if (!response.ok) {
    throw new Error(`API Error: ${response.status}`)
  }

  return response.json()
}

export const formAPI = {
  getForms: () => apiRequest("/forms"),
  getForm: (id) => apiRequest(`/forms/${id}`),
  createForm: (form) => apiRequest("/forms", { method: "POST", body: form }),
  updateForm: (id, form) => apiRequest(`/forms/${id}`, { method: "PUT", body: form }),
  deleteForm: (id) => apiRequest(`/forms/${id}`, { method: "DELETE" }),
  duplicateForm: (id) => apiRequest(`/forms/${id}/duplicate`, { method: "POST" }),
}

export const responseAPI = {
  submitResponse: (formId, response) => apiRequest(`/responses/${formId}`, { method: "POST", body: response }),
  getResponses: (formId) => apiRequest(`/responses/${formId}`),
  getAnalytics: (formId) => apiRequest(`/responses/${formId}/analytics`),
}
