"use client"

import { useState, useEffect } from "react"
import { formAPI, responseAPI } from "../services/api"

const FormViewer = ({ formId, onBack }) => {
  const [form, setForm] = useState(null)
  const [responses, setResponses] = useState({})
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    loadForm()
  }, [formId])

  const loadForm = async () => {
    try {
      const data = await formAPI.getForm(formId)
      setForm(data)
    } catch (error) {
      console.error("Error loading form:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (fieldId, value) => {
    setResponses({ ...responses, [fieldId]: value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    // Validate required fields
    const missingFields = form.fields
      .filter((field) => field.required && !responses[field.id])
      .map((field) => field.label)

    if (missingFields.length > 0) {
      alert(`Please fill in the following required fields: ${missingFields.join(", ")}`)
      return
    }

    setSubmitting(true)
    try {
      await responseAPI.submitResponse(formId, { responses })
      setSubmitted(true)
    } catch (error) {
      console.error("Error submitting form:", error)
      alert("Error submitting form. Please try again.")
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return <div className="loading">Loading form...</div>
  }

  if (!form) {
    return <div className="error">Form not found</div>
  }

  if (submitted) {
    return (
      <div className="form-viewer">
        <div className="success-message">
          <h2>Thank you!</h2>
          <p>Your response has been submitted successfully.</p>
          <button className="btn btn-primary" onClick={onBack}>
            Back to Dashboard
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="form-viewer">
      <div
        className="form-container"
        style={{
          backgroundColor: form.styling.backgroundColor,
          color: form.styling.textColor,
          fontFamily: form.styling.fontFamily,
        }}
      >
        <div className="form-header">
          <h1>{form.title}</h1>
          {form.description && <p className="form-description">{form.description}</p>}
        </div>

        <form onSubmit={handleSubmit} className="dynamic-form">
          {form.fields.map((field) => (
            <div key={field.id} className="form-field" style={{ textAlign: form.styling.fieldAlignment }}>
              <label className="field-label">
                {field.label}
                {field.required && <span className="required">*</span>}
              </label>

              {field.type === "text" || field.type === "email" || field.type === "number" ? (
                <input
                  type={field.type}
                  placeholder={field.placeholder}
                  value={responses[field.id] || ""}
                  onChange={(e) => handleInputChange(field.id, e.target.value)}
                  required={field.required}
                  minLength={field.validation?.minLength}
                  maxLength={field.validation?.maxLength}
                />
              ) : field.type === "textarea" ? (
                <textarea
                  placeholder={field.placeholder}
                  value={responses[field.id] || ""}
                  onChange={(e) => handleInputChange(field.id, e.target.value)}
                  required={field.required}
                  minLength={field.validation?.minLength}
                  maxLength={field.validation?.maxLength}
                />
              ) : field.type === "dropdown" ? (
                <select
                  value={responses[field.id] || ""}
                  onChange={(e) => handleInputChange(field.id, e.target.value)}
                  required={field.required}
                >
                  <option value="">Select an option</option>
                  {field.options?.map((option, i) => (
                    <option key={i} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              ) : field.type === "radio" ? (
                <div className="radio-group">
                  {field.options?.map((option, i) => (
                    <label key={i} className="radio-option">
                      <input
                        type="radio"
                        name={field.id}
                        value={option}
                        checked={responses[field.id] === option}
                        onChange={(e) => handleInputChange(field.id, e.target.value)}
                        required={field.required}
                      />
                      {option}
                    </label>
                  ))}
                </div>
              ) : field.type === "checkbox" ? (
                <div className="checkbox-group">
                  {field.options?.map((option, i) => (
                    <label key={i} className="checkbox-option">
                      <input
                        type="checkbox"
                        value={option}
                        checked={(responses[field.id] || []).includes(option)}
                        onChange={(e) => {
                          const currentValues = responses[field.id] || []
                          const newValues = e.target.checked
                            ? [...currentValues, option]
                            : currentValues.filter((v) => v !== option)
                          handleInputChange(field.id, newValues)
                        }}
                      />
                      {option}
                    </label>
                  ))}
                </div>
              ) : field.type === "date" ? (
                <input
                  type="date"
                  value={responses[field.id] || ""}
                  onChange={(e) => handleInputChange(field.id, e.target.value)}
                  required={field.required}
                />
              ) : null}
            </div>
          ))}

          <button
            type="submit"
            className="btn btn-primary submit-btn"
            style={{ backgroundColor: form.styling.primaryColor }}
            disabled={submitting}
          >
            {submitting ? "Submitting..." : "Submit"}
          </button>
        </form>
      </div>
    </div>
  )
}

export default FormViewer
