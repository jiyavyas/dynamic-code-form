const express = require("express")
const router = express.Router()
const Response = require("../models/Response")
const Form = require("../models/Form")

router.get("/:formId/analytics", async (req, res) => {
  try {
    const totalResponses = await Response.countDocuments({ formId: req.params.formId })
    const recentResponses = await Response.find({ formId: req.params.formId }).sort({ submittedAt: -1 }).limit(10)

    res.json({ totalResponses, recentResponses })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

router.get("/form/:formId", async (req, res) => {
  try {
    const responses = await Response.find({ formId: req.params.formId }).sort({ submittedAt: -1 })
    res.json(responses)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

router.post("/:formId", async (req, res) => {
  try {
    const form = await Form.findById(req.params.formId)
    if (!form || !form.isActive) return res.status(404).json({ error: "Form not found or inactive" })

    const response = new Response({
      formId: req.params.formId,
      responses: req.body.responses,
      ipAddress: req.ip,
      userAgent: req.get("User-Agent"),
    })

    await response.save()
    res.status(201).json({ message: "Response submitted successfully" })
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
})

module.exports = router
