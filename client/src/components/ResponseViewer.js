"use client"

import { useState, useEffect } from "react"
import { responseAPI, formAPI } from "../services/api"

const ResponseViewer = ({ formId, onBack }) => {
  const [form, setForm] = useState(null)
  const [responses, setResponses] = useState([])
  const [analytics, setAnalytics] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadData()
  }, [formId])

  const loadData = async () => {
    try {
      const [formData, responsesData, analyticsData] = await Promise.all([
        formAPI.getForm(formId),
        responseAPI.getResponses(formId),
        responseAPI.getAnalytics(formId),
      ])

      setForm(formData)
      setResponses(responsesData)
      setAnalytics(analyticsData)
    } catch (error) {
      console.error("Error loading data:", error)
    } finally {
      setLoading(false)
    }
  }

  const exportToCSV = () => {
    if (responses.length === 0) return

    const headers = form.fields.map((field) => field.label)
    const csvContent = [
      ["Submission Date", ...headers].join(","),
      ...responses.map((response) =>
        [
          new Date(response.submittedAt).toLocaleString(),
          ...form.fields.map((field) => {
            const value = response.responses.get ? response.responses.get(field.id) : response.responses[field.id]
            return Array.isArray(value) ? value.join("; ") : value || ""
          }),
        ]
          .map((cell) => `"${cell}"`)
          .join(","),
      ),
    ].join("\n")

    const blob = new Blob([csvContent], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${form.title}_responses.csv`
    a.click()
    window.URL.revokeObjectURL(url)
  }

  if (loading) {
    return <div className="loading">Loading responses...</div>
  }

  if (!form) {
    return <div className="error">Form not found</div>
  }

  return (
    <div className="response-viewer">
      <div className="response-header">
        <h2>{form.title} - Responses</h2>
        <div className="response-actions">
          <button className="btn btn-secondary" onClick={exportToCSV}>
            Export CSV
          </button>
          <button className="btn btn-primary" onClick={onBack}>
            Back to Dashboard
          </button>
        </div>
      </div>

      {analytics && (
        <div className="analytics-summary">
          <div className="stat-card">
            <h3>Total Responses</h3>
            <div className="stat-number">{analytics.totalResponses}</div>
          </div>
        </div>
      )}

      {responses.length === 0 ? (
        <div className="empty-responses">
          <h3>No responses yet</h3>
          <p>Share your form to start collecting responses!</p>
        </div>
      ) : (
        <div className="responses-table">
          <table>
            <thead>
              <tr>
                <th>Submitted</th>
                {form.fields.map((field) => (
                  <th key={field.id}>{field.label}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {responses.map((response, index) => (
                <tr key={index}>
                  <td>{new Date(response.submittedAt).toLocaleString()}</td>
                  {form.fields.map((field) => {
                    const value = response.responses.get
                      ? response.responses.get(field.id)
                      : response.responses[field.id]
                    return <td key={field.id}>{Array.isArray(value) ? value.join(", ") : value || "-"}</td>
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default ResponseViewer
