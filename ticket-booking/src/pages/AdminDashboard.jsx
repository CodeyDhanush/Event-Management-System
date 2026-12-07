import React, { useEffect, useState, useCallback } from 'react';
import { useAuth } from '../context/useAuth';
import { useNavigate } from 'react-router-dom';
import { fetchBookings } from '../api/bookings';

const AdminDashboard = () => {
    const { isAdmin, logout } = useAuth();
    const navigate = useNavigate();
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const loadBookings = useCallback(async () => {
        setLoading(true);
        setError('');
        try {
            const data = await fetchBookings();
            setBookings(Array.isArray(data) ? data : []);
        } catch (err) {
            setError(err.message || 'Failed to load bookings from server.');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        if (!isAdmin) {
            navigate('/login');
            return;
        }
        loadBookings();
    }, [isAdmin, navigate, loadBookings]);

    return (
        <div className="page-container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
                <h2 style={{ fontFamily: 'Anton', fontSize: '2.5rem', textTransform: 'uppercase', color: 'white', margin: 0 }}>Admin Dashboard</h2>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button className="btn-secondary" onClick={loadBookings} style={{ marginTop: 0, width: 'auto', padding: '0.8rem 1.5rem' }} disabled={loading}>
                        {loading ? 'Refreshing...' : 'Refresh'}
                    </button>
                    <button className="btn-secondary" onClick={logout} style={{ marginTop: 0, width: 'auto', padding: '0.8rem 1.5rem' }}>Logout</button>
                </div>
            </div>

            {error && <p className="error-message">{error}</p>}

            {loading ? (
                <div className="card" style={{ textAlign: 'center', padding: '3rem', maxWidth: '100%' }}>
                    <h3>Loading booking records...</h3>
                </div>
            ) : bookings.length === 0 ? (
                <div className="card" style={{ textAlign: 'center', padding: '3rem', maxWidth: '100%' }}>
                    <h3>No bookings records found.</h3>
                </div>
            ) : (
                <div className="card" style={{ overflowX: 'auto', maxWidth: '100%' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', color: 'white' }}>
                        <thead>
                            <tr style={{ background: 'rgba(211, 47, 47, 0.2)', textAlign: 'left' }}>
                                <th style={{ padding: '1rem', borderBottom: '2px solid #d32f2f' }}>Time</th>
                                <th style={{ padding: '1rem', borderBottom: '2px solid #d32f2f' }}>Agent Name</th>
                                <th style={{ padding: '1rem', borderBottom: '2px solid #d32f2f' }}>Mission</th>
                                <th style={{ padding: '1rem', borderBottom: '2px solid #d32f2f' }}>Tickets</th>
                                <th style={{ padding: '1rem', borderBottom: '2px solid #d32f2f' }}>Total</th>
                                <th style={{ padding: '1rem', borderBottom: '2px solid #d32f2f' }}>Details</th>
                            </tr>
                        </thead>
                        <tbody>
                            {bookings.map((booking, index) => {
                                const bookingTime = booking.BookingDate || booking.timestamp;
                                const userName = booking.UserName || booking.name;
                                const email = booking.Email || booking.email;
                                const eventName = booking.EventName || booking.eventName;
                                const numTickets = booking.NumTickets ?? booking.numTickets;
                                const totalAmount = booking.TotalAmount ?? booking.totalAmount;
                                const dept = booking.Dept || booking.dept;
                                const year = booking.Year || booking.year;
                                const college = booking.College || booking.college;
                                const phone = booking.Phone || booking.phone;

                                return (
                                    <tr key={booking.Id ?? index} style={{ borderBottom: '1px solid #333' }}>
                                        <td style={{ padding: '1rem' }}>{bookingTime ? new Date(bookingTime).toLocaleString() : '-'}</td>
                                        <td style={{ padding: '1rem' }}>{userName}<br /><span style={{ fontSize: '0.8rem', color: '#888' }}>{email}</span></td>
                                        <td style={{ padding: '1rem' }}>{eventName}</td>
                                        <td style={{ padding: '1rem' }}>{numTickets}</td>
                                        <td style={{ padding: '1rem' }}>₹{totalAmount}</td>
                                        <td style={{ padding: '1rem' }}>
                                            <div style={{ fontSize: '0.9rem' }}>
                                                Dept: {dept}{year ? ` (Year ${year})` : ''}<br />
                                                College: {college}<br />
                                                Phone: {phone}
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
