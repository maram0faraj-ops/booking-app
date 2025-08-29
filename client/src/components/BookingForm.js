import React, { useState } from 'react';
import axios from 'axios';

// Ensure this URL points to your deployed backend or localhost for testing
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001';

const BookingForm = ({ onBookingCreated }) => {
    const initialState = {
        section: 'بنين',
        stage: 'المتوسط',
        eventDate: '',
        startTime: '',
        endTime: '',
        location: 'المسرح',
        user: { name: '', title: '', phone: '', email: '' } // <-- Updated
    };
    const [formData, setFormData] = useState(initialState);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        // Updated to include 'email'
        if (['name', 'title', 'phone', 'email'].includes(name)) {
            setFormData(prev => ({ ...prev, user: { ...prev.user, [name]: value } }));
        } else {
            setFormData(prev => ({ ...prev, [name]: value }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setMessage('');

        if (!formData.eventDate || !formData.startTime || !formData.endTime || !formData.user.name || !formData.user.email) {
            setError('الرجاء تعبئة جميع الحقول المطلوبة.');
            return;
        }

        if (new Date(`1970-01-01T${formData.startTime}`) >= new Date(`1970-01-01T${formData.endTime}`)) {
            setError('وقت النهاية يجب أن يكون بعد وقت البداية.');
            return;
        }

        try {
            const response = await axios.post(`${API_URL}/api/bookings`, formData);
            setMessage(`تم الحجز بنجاح! رقم التذكرة: ${response.data.ticketNumber}`);
            setFormData(initialState); // Reset form after successful submission
            if (onBookingCreated) onBookingCreated(); 
        } catch (err) {
            setError(err.response?.data?.message || 'فشل في إنشاء الحجز.');
        }
    };

    return (
        <div className="form-container">
            <h2>إنشاء حجز جديد</h2>
            <form onSubmit={handleSubmit} className="booking-form">
                <div className="form-grid">
                    {/* Row 1 */}
                    <div className="form-group">
                        <label htmlFor="section">القسم</label>
                        <select id="section" name="section" value={formData.section} onChange={handleChange}>
                            <option value="بنين">بنين</option>
                            <option value="بنات">بنات</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label htmlFor="stage">المرحلة</label>
                        <select id="stage" name="stage" value={formData.stage} onChange={handleChange}>
                            <option value="رياض أطفال">رياض أطفال</option>
                            <option value="الابتدائية اختصاص">الابتدائية اختصاص</option>
                            <option value="الابتدائية عليا">الابتدائية عليا</option>
                            <option value="المتوسط">المتوسط</option>
                            <option value="الثانوي">الثانوي</option>
                        </select>
                    </div>

                    {/* Row 2 */}
                    <div className="form-group">
                        <label htmlFor="location">الموقع</label>
                        <select id="location" name="location" value={formData.location} onChange={handleChange}>
                            <option value="المسرح">المسرح</option>
                            <option value="الصالة متعددة الاغراض بنات">الصالة متعددة الاغراض بنات</option>
                            <option value="الصالة متعددة الاغراض بنين">الصالة متعددة الاغراض بنين</option>
                            <option value="قاعة بلنسية">قاعة بلنسية</option>
                            <option value="مصادر التعلم">مصادر التعلم</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label htmlFor="eventDate">تاريخ الفعالية</label>
                        <input type="date" id="eventDate" name="eventDate" value={formData.eventDate} onChange={handleChange} required />
                    </div>

                    {/* Row 3 */}
                    <div className="form-group">
                        <label htmlFor="startTime">من الساعة</label>
                        <input type="time" id="startTime" name="startTime" value={formData.startTime} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="endTime">إلى الساعة</label>
                        <input type="time" id="endTime" name="endTime" value={formData.endTime} onChange={handleChange} required />
                    </div>

                    {/* Row 4: User Details */}
                    <div className="form-group">
                        <label htmlFor="name">اسم المسؤول</label>
                        <input type="text" id="name" name="name" placeholder="الاسم الثلاثي" value={formData.user.name} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="title">المسمى الوظيفي</label>
                        <input type="text" id="title" name="title" placeholder="مثال: معلم" value={formData.user.title} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="phone">رقم الجوال</label>
                        <input type="tel" id="phone" name="phone" placeholder="05xxxxxxxx" value={formData.user.phone} onChange={handleChange} required />
                    </div>
                    {/* New Email Field */}
                    <div className="form-group">
                        <label htmlFor="email">البريد الإلكتروني</label>
                        <input type="email" id="email" name="email" placeholder="example@example.com" value={formData.user.email} onChange={handleChange} required />
                    </div>
                </div>

                <button type="submit" className="submit-btn">تأكيد الحجز</button>
                
                {message && <p className="success-message">{message}</p>}
                {error && <p className="error-message">{error}</p>}
            </form>
        </div>
    );
};

export default BookingForm;