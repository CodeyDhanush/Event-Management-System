const API_BASE = import.meta.env.VITE_API_URL || '/api';

const parseResponse = async (response) => {
    const contentType = response.headers.get('content-type') || '';
    const data = contentType.includes('application/json')
        ? await response.json()
        : await response.text();

    if (!response.ok) {
        const message = typeof data === 'object' && data?.error
            ? data.error
            : `Request failed with status ${response.status}`;
        throw new Error(message);
    }

    return data;
};

export const fetchBookings = async () => {
    const response = await fetch(`${API_BASE}/bookings`);
    return parseResponse(response);
};

export const fetchAvailability = async () => {
    const response = await fetch(`${API_BASE}/bookings/availability`);
    return parseResponse(response);
};

export const createBooking = async (bookingData) => {
    const response = await fetch(`${API_BASE}/bookings`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(bookingData),
    });
    return parseResponse(response);
};
