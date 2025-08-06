"use client"

const StyleEditor = ({ styling, onUpdate }) => {
  const fontOptions = [
    "Arial, sans-serif",
    "Georgia, serif",
    "Times New Roman, serif",
    "Helvetica, sans-serif",
    "Verdana, sans-serif",
    "Courier New, monospace",
  ]

  const alignmentOptions = [
    { value: "left", label: "Left" },
    { value: "center", label: "Center" },
    { value: "right", label: "Right" },
  ]

  return (
    <div className="style-editor">
      <h3>Form Styling</h3>

      <div className="style-section">
        <h4>Colors</h4>

        <div className="style-group">
          <label>Background Color:</label>
          <div className="color-input-group">
            <input
              type="color"
              value={styling.backgroundColor}
              onChange={(e) => onUpdate({ ...styling, backgroundColor: e.target.value })}
            />
            <input
              type="text"
              value={styling.backgroundColor}
              onChange={(e) => onUpdate({ ...styling, backgroundColor: e.target.value })}
              placeholder="#ffffff"
            />
          </div>
        </div>

        <div className="style-group">
          <label>Text Color:</label>
          <div className="color-input-group">
            <input
              type="color"
              value={styling.textColor}
              onChange={(e) => onUpdate({ ...styling, textColor: e.target.value })}
            />
            <input
              type="text"
              value={styling.textColor}
              onChange={(e) => onUpdate({ ...styling, textColor: e.target.value })}
              placeholder="#333333"
            />
          </div>
        </div>

        <div className="style-group">
          <label>Primary Color (Buttons):</label>
          <div className="color-input-group">
            <input
              type="color"
              value={styling.primaryColor}
              onChange={(e) => onUpdate({ ...styling, primaryColor: e.target.value })}
            />
            <input
              type="text"
              value={styling.primaryColor}
              onChange={(e) => onUpdate({ ...styling, primaryColor: e.target.value })}
              placeholder="#007bff"
            />
          </div>
        </div>
      </div>

      <div className="style-section">
        <h4>Typography</h4>

        <div className="style-group">
          <label>Font Family:</label>
          <select value={styling.fontFamily} onChange={(e) => onUpdate({ ...styling, fontFamily: e.target.value })}>
            {fontOptions.map((font) => (
              <option key={font} value={font}>
                {font.split(",")[0]}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="style-section">
        <h4>Layout</h4>

        <div className="style-group">
          <label>Field Alignment:</label>
          <select
            value={styling.fieldAlignment}
            onChange={(e) => onUpdate({ ...styling, fieldAlignment: e.target.value })}
          >
            {alignmentOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="style-preview">
        <h4>Preview</h4>
        <div
          className="preview-sample"
          style={{
            backgroundColor: styling.backgroundColor,
            color: styling.textColor,
            fontFamily: styling.fontFamily,
            textAlign: styling.fieldAlignment,
            padding: "20px",
            border: "1px solid #ddd",
            borderRadius: "4px",
          }}
        >
          <h3>Sample Form Title</h3>
          <p>This is how your form will look with the current styling.</p>
          <div className="sample-field">
            <label>Sample Field:</label>
            <input type="text" placeholder="Sample input" />
          </div>
          <button
            style={{
              backgroundColor: styling.primaryColor,
              color: "white",
              border: "none",
              padding: "10px 20px",
              borderRadius: "4px",
              marginTop: "10px",
            }}
          >
            Submit Button
          </button>
        </div>
      </div>
    </div>
  )
}

export default StyleEditor
