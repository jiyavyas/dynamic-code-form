const express = require("express")
const router = express.Router()
const Form = require("../models/Form")
const Response = require("../models/Response")

router.get("/", async (req, res) => {
  try {
    const forms = await Form.find().sort({ createdAt: -1 })
    res.json(forms)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

router.get("/:id", async (req, res) => {
  try {
    const form = await Form.findById(req.params.id)
    if (!form) return res.status(404).json({ error: "Form not found" })
    res.json(form)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

router.post("/", async (req, res) => {
  try {
    const form = new Form(req.body)
    await form.save()
    res.status(201).json(form)
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
})

router.put("/:id", async (req, res) => {
  try {
    const form = await Form.findByIdAndUpdate(req.params.id, { ...req.body, updatedAt: new Date() }, { new: true })
    if (!form) return res.status(404).json({ error: "Form not found" })
    res.json(form)
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
})

router.delete("/:id", async (req, res) => {
  try {
    const form = await Form.findByIdAndDelete(req.params.id)
    if (!form) return res.status(404).json({ error: "Form not found" })
    await Response.deleteMany({ formId: req.params.id })
    res.json({ message: "Form and related responses deleted" })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

router.post("/:id/duplicate", async (req, res) => {
  try {
    const originalForm = await Form.findById(req.params.id)
    if (!originalForm) return res.status(404).json({ error: "Form not found" })

    const duplicateForm = new Form({
      ...originalForm.toObject(),
      _id: undefined,
      title: `${originalForm.title} (Copy)`,
      createdAt: new Date(),
      updatedAt: new Date(),
    })

    await duplicateForm.save()
    res.status(201).json(duplicateForm)
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
})

module.exports = router
