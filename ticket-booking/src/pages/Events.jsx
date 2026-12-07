import React, { useEffect, useState } from 'react';
import MissionCard from '../components/MissionCard';
import events from '../data/events';
import { fetchAvailability } from '../api/bookings';

const Events = () => {
    const [availability, setAvailability] = useState({});

    useEffect(() => {
        let active = true;
        fetchAvailability()
            .then((data) => {
                if (active && data && typeof data === 'object') {
                    setAvailability(data);
                }
            })
            .catch(() => {
                // Keep static event capacities if backend is unreachable
            });
        return () => {
            active = false;
        };
    }, []);

    return (
        <div className="page-container">
            <h2 style={{ fontFamily: 'Anton', fontSize: '3rem', textAlign: 'center', marginBottom: '2rem', textTransform: 'uppercase', color: 'white', textShadow: '2px 2px #d32f2f' }}>Available Missions</h2>
            <div className="events-grid">
                {events.map((event) => {
                    const booked = availability[event.name] || 0;
                    const remaining = Math.max(0, event.available - booked);
                    return (
                        <MissionCard
                            key={event.id}
                            event={{ ...event, available: remaining }}
                        />
                    );
                })}
            </div>
        </div>
    );
};

export default Events;
