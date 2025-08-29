import React, { useState } from 'react';
import BookingsDashboard from '../components/BookingsDashboard';

const AdminPage = () => {
    // refreshKey is used to allow manually refreshing the dashboard if needed in the future
    const [refreshKey, setRefreshKey] = useState(0);

    return (
        <div>
            <header>
                <h1 style={{ textAlign: 'center' }}>لوحة تحكم المسؤول</h1>
            </header>
            <main>
                <BookingsDashboard refreshKey={refreshKey} />
            </main>
        </div>
    );
};

export default AdminPage;