import React from 'react';
import BookingForm from '../components/BookingForm';

const HomePage = () => {
    // We can pass a dummy function as onBookingCreated since the dashboard is not on this page
    const handleBookingCreated = () => {
        // Optional: You can add logic here if needed after a booking is made on the home page
        console.log('Booking created!');
    };

    return (
        <div>
            <header>
                <h1>نظام حجز قاعات المدرسة</h1>
            </header>
            <main>
                <BookingForm onBookingCreated={handleBookingCreated} />
            </main>
        </div>
    );
};

export default HomePage;