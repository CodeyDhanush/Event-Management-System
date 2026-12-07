import React, { useState } from 'react';

const BookingForm = ({ event, onBook, isSubmitting = false }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        college: '',
        dept: '',
        year: '',
        numTickets: 1,
    });
    const [error, setError] = useState('');
    const isSoldOut = event.available <= 0;

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (isSoldOut) {
            setError('Sorry, this mission is sold out.');
            return;
        }
        if (!formData.name || !formData.email || !formData.phone || !formData.college || !formData.dept || !formData.year || !formData.numTickets) {
            setError('All fields are mandatory');
            return;
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            setError('Invalid Email ID format');
            return;
        }
        const phoneRegex = /^[0-9]{10}$/;
        if (!phoneRegex.test(formData.phone)) {
            setError('Phone number must be 10 digits');
            return;
        }
        const tickets = parseInt(formData.numTickets, 10);
        if (isNaN(tickets) || tickets <= 0) {
            setError('Number of tickets must be a positive number');
            return;
        }
        if (tickets > event.available) {
            setError(`Only ${event.available} tickets are available`);
            return;
        }

        setError('');
        try {
            await onBook(formData);
        } catch (err) {
            setError(err.message || 'Failed to complete booking. Please try again.');
        }
    };

    return (
        <form className="booking-form card" onSubmit={handleSubmit}>
            <h3>Book Your Tickets</h3>
            {error && <p className="error-message">{error}</p>}
            <div className="form-group">
                <label>Name</label>
                <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Enter your name" />
            </div>
            <div className="form-group">
                <label>Email ID</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Enter your email" />
            </div>
            <div className="form-group">
                <label>Phone Number</label>
                <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="Enter 10-digit number" maxLength="10" />
            </div>
            <div className="form-group">
                <label>College Name</label>
                <input type="text" name="college" value={formData.college} onChange={handleChange} placeholder="Enter your college name" />
            </div>
            <div className="form-group">
                <label>Department</label>
                <input type="text" name="dept" value={formData.dept} onChange={handleChange} placeholder="Your department" />
            </div>
            <div className="form-group">
                <label>Year of Study</label>
                <select name="year" value={formData.year} onChange={handleChange} style={{ width: '100%', padding: '1rem', background: '#000', color: 'white', border: '1px solid #444', fontFamily: 'Jura, sans-serif' }}>
                    <option value="">Select Year</option>
                    <option value="1">1st Year</option>
                    <option value="2">2nd Year</option>
                    <option value="3">3rd Year</option>
                    <option value="4">4th Year</option>
                </select>
            </div>
            <div className="form-group">
                <label>Number of Tickets</label>
                <input type="number" name="numTickets" value={formData.numTickets} onChange={handleChange} min="1" max={Math.max(1, event.available)} disabled={isSoldOut} />
            </div>
            <button type="submit" className="btn-primary" disabled={isSubmitting || isSoldOut}>
                {isSoldOut ? 'Sold Out' : isSubmitting ? 'Booking...' : 'Book Now'}
            </button>
        </form>
    );
};

export default BookingForm;
