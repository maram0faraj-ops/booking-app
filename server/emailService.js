const nodemailer = require('nodemailer');

// 1. Configure the email transporter using your Gmail account
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    },
});

// 2. Create a function to send the booking confirmation email
const sendBookingConfirmation = async (booking) => {
    const { user, ticketNumber, location, eventDate, startTime, endTime } = booking;
    const formattedDate = new Date(eventDate).toLocaleDateString('ar-EG', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

    const mailOptions = {
        from: `"نظام حجز القاعات" <${process.env.EMAIL_USER}>`,
        to: user.email,
        subject: `✅ تأكيد حجزك رقم: ${ticketNumber}`,
        html: `
            <div dir="rtl" style="font-family: Arial, sans-serif; text-align: right; line-height: 1.6;">
                <h2>مرحباً ${user.name},</h2>
                <p>تم تأكيد حجزك بنجاح. إليك التفاصيل:</p>
                <hr>
                <p><strong>رقم التذكرة:</strong> ${ticketNumber}</p>
                <p><strong>الموقع المحجوز:</strong> ${location}</p>
                <p><strong>تاريخ الفعالية:</strong> ${formattedDate}</p>
                <p><strong>الوقت:</strong> من الساعة ${startTime} إلى الساعة ${endTime}</p>
                <hr>
                <p>شكراً لاستخدامك نظام حجز القاعات.</p>
            </div>
        `,
    };

    try {
        await transporter.sendMail(mailOptions);
        console.log('Confirmation email sent successfully to:', user.email);
    } catch (error) {
        console.error('Error sending confirmation email:', error);
        // We re-throw the error to be caught by the calling function if needed
        throw new Error('Failed to send confirmation email.');
    }
};

module.exports = { sendBookingConfirmation };