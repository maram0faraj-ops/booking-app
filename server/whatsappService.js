const twilio = require('twilio');

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;

// Initialize the Twilio client
const client = twilio(accountSid, authToken);

const sendBookingConfirmationWhatsApp = async (booking) => {
    const { user, ticketNumber, location, eventDate, startTime, endTime } = booking;
    const formattedDate = new Date(eventDate).toLocaleDateString('ar-EG', { day: 'numeric', month: 'long', year: 'numeric' });

    // Format the message string
    const messageBody = `
✅ *تأكيد حجز*

مرحباً ${user.name},
تم تأكيد حجزك بنجاح!

*رقم التذكرة:* ${ticketNumber}
*الموقع:* ${location}
*التاريخ:* ${formattedDate}
*الوقت:* من ${startTime} إلى ${endTime}

شكراً لاستخدامك نظامنا.
    `;

    try {
        await client.messages.create({
            body: messageBody,
            from: process.env.TWILIO_WHATSAPP_NUMBER, // Twilio Sandbox Number
            to: `whatsapp:${user.phone}` // User's phone number with country code
        });
        console.log(`WhatsApp confirmation sent successfully to: ${user.phone}`);
    } catch (error) {
        console.error('Error sending WhatsApp message:', error.message);
    }
};

module.exports = { sendBookingConfirmationWhatsApp };