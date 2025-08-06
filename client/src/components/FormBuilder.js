"use client"

import { useState, useEffect } from "react"
import FieldEditor from "./FieldEditor"
import StyleEditor from "./StyleEditor"
import { formAPI } from "../services/api"

const FormBuilder = ({ formId, onBack }) => {
  const [form, setForm] = useState({
    title: "",
    description: "",
    fields: [],
    styling: {
      backgroundColor: "#ffffff",
      textColor: "#333333",
      primaryColor: "#007bff",
      fontFamily: "Arial, sans-serif",
      fieldAlignment: "left",
    },
    isActive: true,
  })
  const [activeTab, setActiveTab] = useState("fields")
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (formId) {
      loadForm()
    }
  }, [formId])

  const loadForm = async () => {
    try {
      const data = await formAPI.getForm(formId)
      setForm(data)
    } catch (error) {
      console.error("Error loading form:", error)
    }
  }

  const handleSave = async () => {
    setSaving(true)
    try {
      if (formId) {
        await formAPI.updateForm(formId, form)
      } else {
        await formAPI.createForm(form)
      }
      alert("Form saved successfully!")
    } catch (error) {
      console.error("Error saving form:", error)
      alert("Error saving form")
    } finally {
      setSaving(false)
    }
  }

  const addField = (type) => {
    const newField = {
      id: `field_${Date.now()}`,
      type,
      label: `New ${type} field`,
      placeholder: "",
      required: false,
      options: type === "dropdown" || type === "radio" || type === "checkbox" ? ["Option 1"] : undefined,
    }
    setForm({ ...form, fields: [...form.fields, newField] })
  }

  const updateField = (fieldId, updates) => {
    setForm({
      ...form,
      fields: form.fields.map((field) => (field.id === fieldId ? { ...field, ...updates } : field)),
    })
  }

  const deleteField = (fieldId) => {
    setForm({
      ...form,
      fields: form.fields.filter((field) => field.id !== fieldId),
    })
  }

  const moveField = (fieldId, direction) => {
    const currentIndex = form.fields.findIndex((field) => field.id === fieldId)
    const newIndex = direction === "up" ? currentIndex - 1 : currentIndex + 1

    if (newIndex >= 0 && newIndex < form.fields.length) {
      const newFields = [...form.fields]
      ;[newFields[currentIndex], newFields[newIndex]] = [newFields[newIndex], newFields[currentIndex]]
      setForm({ ...form, fields: newFields })
    }
  }

  return (
    <div className="form-builder">
      <div className="builder-header">
        <div className="form-info">
          <input
            type="text"
            placeholder="Form Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="form-title-input"
          />
          <textarea
            placeholder="Form Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="form-description-input"
          />
        </div>
        <div className="builder-actions">
          <button className="btn btn-secondary" onClick={onBack}>
            Cancel
          </button>
          <button className="btn btn-primary" onClick={handleSave} disabled={saving || !form.title}>
            {saving ? "Saving..." : "Save Form"}
          </button>
        </div>
      </div>

      <div className="builder-tabs">
        <button className={`tab ${activeTab === "fields" ? "active" : ""}`} onClick={() => setActiveTab("fields")}>
          Fields
        </button>
        <button className={`tab ${activeTab === "style" ? "active" : ""}`} onClick={() => setActiveTab("style")}>
          Style
        </button>
        <button className={`tab ${activeTab === "preview" ? "active" : ""}`} onClick={() => setActiveTab("preview")}>
          Preview
        </button>
      </div>

      <div className="builder-content">
        {activeTab === "fields" && (
          <div className="fields-editor">
            <div className="field-types">
              <h3>Add Field</h3>
              <div className="field-type-buttons">
                <button onClick={() => addField("text")}>Text</button>
                <button onClick={() => addField("email")}>Email</button>
                <button onClick={() => addField("number")}>Number</button>
                <button onClick={() => addField("textarea")}>Textarea</button>
                <button onClick={() => addField("dropdown")}>Dropdown</button>
                <button onClick={() => addField("radio")}>Radio</button>
                <button onClick={() => addField("checkbox")}>Checkbox</button>
                <button onClick={() => addField("date")}>Date</button>
              </div>
            </div>

            <div className="fields-list">
              <h3>Form Fields</h3>
              {form.fields.length === 0 ? (
                <p>No fields added yet. Add some fields to get started!</p>
              ) : (
                form.fields.map((field, index) => (
                  <FieldEditor
                    key={field.id}
                    field={field}
                    index={index}
                    onUpdate={(updates) => updateField(field.id, updates)}
                    onDelete={() => deleteField(field.id)}
                    onMove={(direction) => moveField(field.id, direction)}
                    canMoveUp={index > 0}
                    canMoveDown={index < form.fields.length - 1}
                  />
                ))
              )}
            </div>
          </div>
        )}

        {activeTab === "style" && (
          <StyleEditor styling={form.styling} onUpdate={(styling) => setForm({ ...form, styling })} />
        )}

        {activeTab === "preview" && (
          <div className="form-preview">
            <div
              className="preview-container"
              style={{
                backgroundColor: form.styling.backgroundColor,
                color: form.styling.textColor,
                fontFamily: form.styling.fontFamily,
              }}
            >
              <h2>{form.title || "Untitled Form"}</h2>
              {form.description && <p>{form.description}</p>}

              {form.fields.map((field) => (
                <div key={field.id} className="preview-field" style={{ textAlign: form.styling.fieldAlignment }}>
                  <label>
                    {field.label} {field.required && <span className="required">*</span>}
                  </label>
                  {field.type === "text" || field.type === "email" || field.type === "number" ? (
                    <input type={field.type} placeholder={field.placeholder} disabled />
                  ) : field.type === "textarea" ? (
                    <textarea placeholder={field.placeholder} disabled />
                  ) : field.type === "dropdown" ? (
                    <select disabled>
                      <option>Select an option</option>
                      {field.options?.map((option, i) => (
                        <option key={i}>{option}</option>
                      ))}
                    </select>
                  ) : field.type === "radio" ? (
                    <div className="radio-group">
                      {field.options?.map((option, i) => (
                        <label key={i} className="radio-option">
                          <input type="radio" name={field.id} disabled />
                          {option}
                        </label>
                      ))}
                    </div>
                  ) : field.type === "checkbox" ? (
                    <div className="checkbox-group">
                      {field.options?.map((option, i) => (
                        <label key={i} className="checkbox-option">
                          <input type="checkbox" disabled />
                          {option}
                        </label>
                      ))}
                    </div>
                  ) : field.type === "date" ? (
                    <input type="date" disabled />
                  ) : null}
                </div>
              ))}

              <button className="btn btn-primary" style={{ backgroundColor: form.styling.primaryColor }} disabled>
                Submit
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default FormBuilder
