const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
    section: { type: String, enum: ['بنين', 'بنات'], required: true },
    stage: { type: String, enum: ['رياض أطفال', 'الابتدائية اختصاص', 'الابتدائية عليا', 'المتوسط', 'الثانوي'], required: true },
    eventDate: { type: Date, required: true },
    startTime: { type: String, required: true }, // Format: "HH:MM" e.g., "09:30"
    endTime: { type: String, required: true },   // Format: "HH:MM" e.g., "11:00"
    location: {
        type: String,
        enum: ['المسرح', 'الصالة متعددة الاغراض بنات', 'الصالة متعددة الاغراض بنين', 'قاعة بلنسية', 'مصادر التعلم'],
        required: true
    },
    user: {
        name: { type: String, required: true },
        title: { type: String, required: true },
        phone: { type: String, required: true },
        email: { type: String, required: true } // <-- Added
    },
    ticketNumber: { type: String, unique: true, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Booking', bookingSchema);