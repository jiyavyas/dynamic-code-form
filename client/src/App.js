"use client"

import { useState } from "react"
import FormBuilder from "./components/FormBuilder"
import FormManager from "./components/FormManager"
import FormViewer from "./components/FormViewer"
import ResponseViewer from "./components/ResponseViewer"
import "./App.css"

function App() {
  const [currentView, setCurrentView] = useState("manager")
  const [selectedFormId, setSelectedFormId] = useState(null)

  const renderView = () => {
    switch (currentView) {
      case "builder":
        return <FormBuilder formId={selectedFormId} onBack={() => setCurrentView("manager")} />
      case "viewer":
        return <FormViewer formId={selectedFormId} onBack={() => setCurrentView("manager")} />
      case "responses":
        return <ResponseViewer formId={selectedFormId} onBack={() => setCurrentView("manager")} />
      default:
        return (
          <FormManager
            onCreateForm={() => {
              setSelectedFormId(null)
              setCurrentView("builder")
            }}
            onEditForm={(id) => {
              setSelectedFormId(id)
              setCurrentView("builder")
            }}
            onViewForm={(id) => {
              setSelectedFormId(id)
              setCurrentView("viewer")
            }}
            onViewResponses={(id) => {
              setSelectedFormId(id)
              setCurrentView("responses")
            }}
          />
        )
    }
  }

  return (
    <div className="App">
      <header className="app-header">
        <h1>Dynamic Form Builder</h1>
        {currentView !== "manager" && (
          <button className="btn btn-secondary" onClick={() => setCurrentView("manager")}>
            Back to Dashboard
          </button>
        )}
      </header>
      <main className="app-main">{renderView()}</main>
    </div>
  )
}

export default App
