import React from 'react';

const BookingSummary = ({ bookingDetails, onReset, event }) => {
    return (
        <div className="booking-summary card">
            <div className="success-icon">✓</div>
            <h3>Booking Confirmed!</h3>
            <div className="summary-details">
                <p><strong>Name:</strong> {bookingDetails.userName}</p>
                <p><strong>Event:</strong> {bookingDetails.eventName}</p>
                <p><strong>Venue:</strong> {event.venue}</p>
                <p><strong>Date:</strong> {event.dateTime}</p>
                <p><strong>Tickets:</strong> {bookingDetails.ticketsBooked}</p>
                <p className="total-amount"><strong>Total Amount:</strong> ₹{bookingDetails.totalAmount}</p>
            </div>
            <button className="btn-secondary" onClick={onReset}>Book Another Ticket</button>
        </div>
    );
};

export default BookingSummary;
