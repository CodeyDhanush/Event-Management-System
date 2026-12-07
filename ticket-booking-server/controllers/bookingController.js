const { getDbType, getPool, getSqlite, sql } = require('../db/config');

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[0-9]{10}$/;

// @desc    Get all bookings
// @route   GET /api/bookings
// @access  Public (Admin)
const getBookings = async (req, res) => {
    try {
        const dbType = getDbType();

        if (dbType === 'mssql') {
            const pool = getPool();
            const result = await pool.request().query('SELECT * FROM Bookings ORDER BY BookingDate DESC, Id DESC');
            return res.json(result.recordset);
        }

        const db = getSqlite();
        const rows = db.prepare('SELECT * FROM Bookings ORDER BY BookingDate DESC, Id DESC').all();
        return res.json(rows);
    } catch (err) {
        console.error('GET /api/bookings error:', err.message);
        return res.status(500).json({ error: err.message });
    }
};

// @desc    Get total booked tickets grouped by event name
// @route   GET /api/bookings/availability
// @access  Public
const getBookingAvailability = async (req, res) => {
    try {
        const dbType = getDbType();
        let rows;

        if (dbType === 'mssql') {
            const pool = getPool();
            const result = await pool.request().query(
                'SELECT EventName, SUM(NumTickets) AS BookedTickets FROM Bookings GROUP BY EventName'
            );
            rows = result.recordset;
        } else {
            const db = getSqlite();
            rows = db.prepare(
                'SELECT EventName, SUM(NumTickets) AS BookedTickets FROM Bookings GROUP BY EventName'
            ).all();
        }

        const availability = {};
        for (const row of rows) {
            availability[row.EventName] = Number(row.BookedTickets) || 0;
        }
        return res.json(availability);
    } catch (err) {
        console.error('GET /api/bookings/availability error:', err.message);
        return res.status(500).json({ error: err.message });
    }
};

// @desc    Create a new booking
// @route   POST /api/bookings
// @access  Public
const createBooking = async (req, res) => {
    try {
        const { name, email, phone, college, dept, year, eventName, numTickets, totalAmount } = req.body;

        if (!name || !email || !phone || !college || !dept || !year || !eventName) {
            return res.status(400).json({ error: 'All booking fields are mandatory.' });
        }
        if (!EMAIL_REGEX.test(String(email).trim())) {
            return res.status(400).json({ error: 'Invalid email format.' });
        }
        if (!PHONE_REGEX.test(String(phone).trim())) {
            return res.status(400).json({ error: 'Phone number must be 10 digits.' });
        }

        const tickets = parseInt(numTickets, 10);
        const amount = parseInt(totalAmount, 10);
        if (!Number.isInteger(tickets) || tickets <= 0) {
            return res.status(400).json({ error: 'Number of tickets must be a positive integer.' });
        }
        if (!Number.isInteger(amount) || amount < 0) {
            return res.status(400).json({ error: 'Total amount must be a valid non-negative integer.' });
        }

        const bookingDate = new Date();
        const dbType = getDbType();

        if (dbType === 'mssql') {
            const pool = getPool();
            await pool.request()
                .input('name', sql.NVarChar, String(name).trim())
                .input('email', sql.NVarChar, String(email).trim())
                .input('phone', sql.NVarChar, String(phone).trim())
                .input('college', sql.NVarChar, String(college).trim())
                .input('dept', sql.NVarChar, String(dept).trim())
                .input('year', sql.NVarChar, String(year).trim())
                .input('eventName', sql.NVarChar, String(eventName).trim())
                .input('numTickets', sql.Int, tickets)
                .input('totalAmount', sql.Int, amount)
                .input('bookingDate', sql.DateTime, bookingDate)
                .query(`
                    INSERT INTO Bookings (UserName, Email, Phone, College, Dept, Year, EventName, NumTickets, TotalAmount, BookingDate)
                    VALUES (@name, @email, @phone, @college, @dept, @year, @eventName, @numTickets, @totalAmount, @bookingDate)
                `);
        } else {
            const db = getSqlite();
            const stmt = db.prepare(`
                INSERT INTO Bookings (UserName, Email, Phone, College, Dept, Year, EventName, NumTickets, TotalAmount, BookingDate)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            `);
            stmt.run(
                String(name).trim(),
                String(email).trim(),
                String(phone).trim(),
                String(college).trim(),
                String(dept).trim(),
                String(year).trim(),
                String(eventName).trim(),
                tickets,
                amount,
                bookingDate.toISOString()
            );
        }

        return res.status(201).json({
            message: 'Booking created successfully',
            booking: {
                UserName: String(name).trim(),
                Email: String(email).trim(),
                Phone: String(phone).trim(),
                College: String(college).trim(),
                Dept: String(dept).trim(),
                Year: String(year).trim(),
                EventName: String(eventName).trim(),
                NumTickets: tickets,
                TotalAmount: amount,
                BookingDate: bookingDate.toISOString(),
            }
        });
    } catch (err) {
        console.error('POST /api/bookings error:', err.message);
        return res.status(500).json({ error: err.message });
    }
};

module.exports = { getBookings, getBookingAvailability, createBooking };
