const router = require('express').Router();
const Booking = require('../models/Booking');
const { v4: uuidv4 } = require('uuid');
const { sendBookingConfirmation } = require('../emailService');
const { sendBookingConfirmationWhatsApp } = require('../whatsappService');

/**
 * @route   GET /api/bookings
 * @desc    Get all bookings, sorted by most recent
 * @access  Public
 */
router.get('/', async (req, res) => {
    try {
        const bookings = await Booking.find().sort({ createdAt: -1 });
        res.status(200).json(bookings);
    } catch (error) {
        res.status(500).json({ message: 'خطأ في جلب بيانات الحجوزات' });
    }
});

/**
 * @route   POST /api/bookings
 * @desc    Create a new booking with conflict check and send notifications
 * @access  Public
 */
router.post('/', async (req, res) => {
    const { eventDate, startTime, endTime, location } = req.body;

    try {
        // Helper function to convert time string (HH:MM) to minutes
        const timeToMinutes = (time) => {
            const [hours, minutes] = time.split(':').map(Number);
            return hours * 60 + minutes;
        };

        const newBookingStart = timeToMinutes(startTime);
        const newBookingEnd = timeToMinutes(endTime);

        // Find all bookings for the same location on the same day
        const bookingsOnSameDay = await Booking.find({
            location,
            eventDate: new Date(new Date(eventDate).setUTCHours(0, 0, 0, 0))
        });

        // Check for any time overlap with existing bookings
        const isConflict = bookingsOnSameDay.some(existingBooking => {
            const existingStart = timeToMinutes(existingBooking.startTime);
            const existingEnd = timeToMinutes(existingBooking.endTime);
            // Overlap condition: (StartA < EndB) and (EndA > StartB)
            return newBookingStart < existingEnd && newBookingEnd > existingStart;
        });

        if (isConflict) {
            return res.status(409).json({ message: 'عذراً، هذا الوقت محجوز بالفعل في نفس المكان والتاريخ.' });
        }

        // If no conflict, create and save the new booking
        const newBooking = new Booking({
            ...req.body,
            ticketNumber: `TICKET-${uuidv4().slice(0, 8).toUpperCase()}`
        });
        await newBooking.save();

        // --- Send Notifications (Email & WhatsApp) ---
        // We run these after the booking is saved successfully.
        // Errors in sending notifications will be logged but won't cause the request to fail.

        // Send confirmation email
        try {
           await sendBookingConfirmation(newBooking);
        } catch (emailError) {
           console.error("Booking saved, but the confirmation email could not be sent:", emailError.message);
        }
        
        // Send WhatsApp confirmation
        try {
            await sendBookingConfirmationWhatsApp(newBooking);
        } catch (whatsappError) {
            console.error("Booking saved, but the WhatsApp message could not be sent:", whatsappError.message);
        }
        
        // Respond to the client with the successful booking data
        res.status(201).json(newBooking);

    } catch (error) {
        console.error("Error creating booking:", error);
        res.status(500).json({ message: 'حدث خطأ أثناء إنشاء الحجز', error: error.message });
    }
});

module.exports = router;