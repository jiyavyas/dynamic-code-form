"use client"

import { useState } from "react"

const FieldEditor = ({ field, index, onUpdate, onDelete, onMove, canMoveUp, canMoveDown }) => {
  const [isExpanded, setIsExpanded] = useState(false)

  const handleOptionChange = (optionIndex, value) => {
    const newOptions = [...field.options]
    newOptions[optionIndex] = value
    onUpdate({ options: newOptions })
  }

  const addOption = () => {
    const newOptions = [...(field.options || []), `Option ${(field.options?.length || 0) + 1}`]
    onUpdate({ options: newOptions })
  }

  const removeOption = (optionIndex) => {
    const newOptions = field.options.filter((_, i) => i !== optionIndex)
    onUpdate({ options: newOptions })
  }

  return (
    <div className="field-editor">
      <div className="field-header">
        <div className="field-info">
          <span className="field-type">{field.type}</span>
          <span className="field-label">{field.label}</span>
        </div>
        <div className="field-controls">
          <button className="btn btn-sm" onClick={() => onMove("up")} disabled={!canMoveUp}>
            ↑
          </button>
          <button className="btn btn-sm" onClick={() => onMove("down")} disabled={!canMoveDown}>
            ↓
          </button>
          <button className="btn btn-sm" onClick={() => setIsExpanded(!isExpanded)}>
            {isExpanded ? "−" : "+"}
          </button>
          <button className="btn btn-sm btn-danger" onClick={onDelete}>
            ×
          </button>
        </div>
      </div>

      {isExpanded && (
        <div className="field-settings">
          <div className="setting-group">
            <label>Label:</label>
            <input type="text" value={field.label} onChange={(e) => onUpdate({ label: e.target.value })} />
          </div>

          <div className="setting-group">
            <label>Placeholder:</label>
            <input
              type="text"
              value={field.placeholder || ""}
              onChange={(e) => onUpdate({ placeholder: e.target.value })}
            />
          </div>

          <div className="setting-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={field.required}
                onChange={(e) => onUpdate({ required: e.target.checked })}
              />
              Required field
            </label>
          </div>

          {(field.type === "dropdown" || field.type === "radio" || field.type === "checkbox") && (
            <div className="setting-group">
              <label>Options:</label>
              {field.options?.map((option, i) => (
                <div key={i} className="option-input">
                  <input type="text" value={option} onChange={(e) => handleOptionChange(i, e.target.value)} />
                  <button className="btn btn-sm btn-danger" onClick={() => removeOption(i)}>
                    Remove
                  </button>
                </div>
              ))}
              <button className="btn btn-sm btn-secondary" onClick={addOption}>
                Add Option
              </button>
            </div>
          )}

          {(field.type === "text" || field.type === "textarea") && (
            <div className="validation-settings">
              <h4>Validation</h4>
              <div className="setting-group">
                <label>Min Length:</label>
                <input
                  type="number"
                  value={field.validation?.minLength || ""}
                  onChange={(e) =>
                    onUpdate({
                      validation: { ...field.validation, minLength: Number.parseInt(e.target.value) || undefined },
                    })
                  }
                />
              </div>
              <div className="setting-group">
                <label>Max Length:</label>
                <input
                  type="number"
                  value={field.validation?.maxLength || ""}
                  onChange={(e) =>
                    onUpdate({
                      validation: { ...field.validation, maxLength: Number.parseInt(e.target.value) || undefined },
                    })
                  }
                />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default FieldEditor
