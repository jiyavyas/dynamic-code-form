const mongoose = require("mongoose")

const fieldSchema = new mongoose.Schema({
  label: String,
  type: { type: String, enum: ["text", "dropdown", "checkbox", "radio"], required: true },
  required: Boolean,
  options: [String],
})

const formSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  fields: [fieldSchema],
  isActive: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
})

module.exports = mongoose.model("Form", formSchema)
