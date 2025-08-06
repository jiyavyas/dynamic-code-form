"use client"

import { useState, useEffect } from "react"
import { formAPI } from "../services/api"

const FormManager = ({ onCreateForm, onEditForm, onViewForm, onViewResponses }) => {
  const [forms, setForms] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadForms()
  }, [])

  const loadForms = async () => {
    try {
      const data = await formAPI.getForms()
      setForms(data)
    } catch (error) {
      console.error("Error loading forms:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this form?")) {
      try {
        await formAPI.deleteForm(id)
        loadForms()
      } catch (error) {
        console.error("Error deleting form:", error)
      }
    }
  }

  const handleDuplicate = async (id) => {
    try {
      await formAPI.duplicateForm(id)
      loadForms()
    } catch (error) {
      console.error("Error duplicating form:", error)
    }
  }

  if (loading) {
    return <div className="loading">Loading forms...</div>
  }

  return (
    <div className="form-manager">
      <div className="manager-header">
        <h2>Form Dashboard</h2>
        <button className="btn btn-primary" onClick={onCreateForm}>
          Create New Form
        </button>
      </div>

      {forms.length === 0 ? (
        <div className="empty-state">
          <h3>No forms created yet</h3>
          <p>Create your first form to get started!</p>
          <button className="btn btn-primary" onClick={onCreateForm}>
            Create Form
          </button>
        </div>
      ) : (
        <div className="forms-grid">
          {forms.map((form) => (
            <div key={form._id} className="form-card">
              <div className="form-card-header">
                <h3>{form.title}</h3>
                <span className={`status ${form.isActive ? "active" : "inactive"}`}>
                  {form.isActive ? "Active" : "Inactive"}
                </span>
              </div>

              <p className="form-description">{form.description}</p>

              <div className="form-stats">
                <span>{form.fields.length} fields</span>
                <span>Created: {new Date(form.createdAt).toLocaleDateString()}</span>
              </div>

              <div className="form-actions">
                <button className="btn btn-sm btn-primary" onClick={() => onEditForm(form._id)}>
                  Edit
                </button>
                <button className="btn btn-sm btn-secondary" onClick={() => onViewForm(form._id)}>
                  Preview
                </button>
                <button className="btn btn-sm btn-info" onClick={() => onViewResponses(form._id)}>
                  Responses
                </button>
                <button className="btn btn-sm btn-outline" onClick={() => handleDuplicate(form._id)}>
                  Duplicate
                </button>
                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(form._id)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default FormManager
