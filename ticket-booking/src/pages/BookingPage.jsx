import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import events from '../data/events';
import EventDetails from '../components/EventDetails';
import BookingForm from '../components/BookingForm';
import BookingSummary from '../components/BookingSummary';
import { useAuth } from '../context/useAuth';
import { createBooking, fetchAvailability } from '../api/bookings';

const BookingPage = () => {
    const { id } = useParams();
    const { user } = useAuth();
    const navigate = useNavigate();
    const baseEvent = events.find(e => e.id === parseInt(id, 10));

    const [bookedCount, setBookedCount] = useState(0);
    const [booking, setBooking] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if (!user) {
            navigate('/login');
        }
    }, [user, navigate]);

    useEffect(() => {
        if (!baseEvent) return;
        let active = true;
        fetchAvailability()
            .then((availability) => {
                if (active && availability && typeof availability === 'object') {
                    setBookedCount(availability[baseEvent.name] || 0);
                }
            })
            .catch(() => {
                // Fallback to static availability if backend is unreachable
            });
        return () => {
            active = false;
        };
    }, [baseEvent]);

    if (!baseEvent) {
        return <div className="page-container"><h2>Mission Not Found</h2></div>;
    }

    const event = {
        ...baseEvent,
        available: Math.max(0, baseEvent.available - bookedCount),
    };

    const handleBook = async (details) => {
        const tickets = parseInt(details.numTickets, 10);
        const totalAmount = tickets * event.price;

        setIsSubmitting(true);
        try {
            await createBooking({
                ...details,
                eventName: event.name,
                numTickets: tickets,
                totalAmount,
            });

            setBookedCount((prev) => prev + tickets);
            setBooking({
                userName: details.name,
                eventName: event.name,
                ticketsBooked: tickets,
                totalAmount,
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    if (!user) return null;

    return (
        <div className="page-container">
            <div className="content">
                <EventDetails event={event} />

                <div className="interaction-panel">
                    {booking ? (
                        <div>
                            <BookingSummary bookingDetails={booking} onReset={() => setBooking(null)} event={event} />
                            <Link to="/events">
                                <button className="btn-secondary" style={{ marginTop: '1rem' }}>Back to Missions</button>
                            </Link>
                        </div>
                    ) : (
                        <BookingForm event={event} onBook={handleBook} isSubmitting={isSubmitting} />
                    )}
                </div>
            </div>
        </div>
    );
};

export default BookingPage;
