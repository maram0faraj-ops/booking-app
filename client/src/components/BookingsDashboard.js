import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001';

const BookingsDashboard = ({ refreshKey }) => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                setLoading(true);
                const response = await axios.get(`${API_URL}/api/bookings`);
                setBookings(response.data);
            } catch (error) {
                console.error('Failed to fetch bookings', error);
            } finally {
                setLoading(false);
            }
        };
        fetchBookings();
    }, [refreshKey]); // يتم التحديث عند تغيير هذا المفتاح

    if (loading) return <p>جاري تحميل الحجوزات...</p>;

    return (
        <div className="dashboard">
            <h2>لوحة تحكم الحجوزات</h2>
            <table>
                <thead>
                    <tr>
                        <th>رقم التذكرة</th>
                        <th>الموقع</th>
                        <th>التاريخ والوقت</th>
                        <th>المستخدم</th>
                        <th>القسم</th>
                    </tr>
                </thead>
                <tbody>
                    {bookings.map(booking => (
                        <tr key={booking._id}>
                            <td>{booking.ticketNumber}</td>
                            <td>{booking.location}</td>
                            <td>{`${new Date(booking.eventDate).toLocaleDateString()} من ${booking.startTime} إلى ${booking.endTime}`}</td>
                            <td>{booking.user.name}</td>
                            <td>{booking.section}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default BookingsDashboard;