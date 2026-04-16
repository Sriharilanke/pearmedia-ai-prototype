const mongoose = require('mongoose');

const GenerationSchema = new mongoose.Schema(
  {
    type: { type: String, enum: ['text', 'image'], required: true },
    inputPrompt: { type: String },
    enhancedPrompt: { type: String },
    analysis: { type: Object },
    images: { type: [String], default: [] } // data URLs
  },
  { timestamps: true }
);

const Generation = mongoose.model('Generation', GenerationSchema);

module.exports = { Generation };

