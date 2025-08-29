const mongoose = require('mongoose');

const mediaSchema = new mongoose.Schema({
  url: { type: String, required: true },
  type: { type: String, enum: ['image', 'video'], required: true }
}, { timestamps: true, versionKey: false });

module.exports = mongoose.model('Media', mediaSchema);
