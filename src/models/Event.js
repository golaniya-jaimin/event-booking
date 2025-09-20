const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  name: { type: String, required: true },
  date: { type: Date, required: true },
  capacity: { type: Number, required: true },
  availableSeats: { type: Number, required: true }
}, { timestamps: true });

// When creating, ensure availableSeats defaults to capacity if not provided
eventSchema.pre('validate', function(next){
  if (this.isNew && (this.availableSeats === undefined || this.availableSeats === null)) {
    this.availableSeats = this.capacity;
  }
  next();
});

module.exports = mongoose.model('Event', eventSchema);
