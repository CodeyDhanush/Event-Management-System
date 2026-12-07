import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const MissionCard = ({ event }) => {
    const [showDetails, setShowDetails] = useState(false);
    const isSoldOut = event.available <= 0;

    return (
        <div className="event-card" style={{ position: 'relative', overflow: 'hidden' }}>
            <h3>{event.name}</h3>
            <p><strong>Date:</strong> {event.dateTime}</p>
            <p><strong>Price:</strong> ₹{event.price}</p>
            <p><strong>Spots Left:</strong> {isSoldOut ? 'Sold Out' : event.available}</p>
            <p style={{ margin: '1rem 0', color: '#ccc' }}>{event.description}</p>

            {showDetails && (
                <div style={{
                    background: 'rgba(0,0,0,0.8)',
                    padding: '1rem',
                    margin: '1rem 0',
                    borderLeft: '2px solid #d32f2f',
                    animation: 'fadeIn 0.3s ease-in'
                }}>
                    <h4 style={{ color: '#d32f2f', marginTop: 0 }}>Mission Brief:</h4>
                    <p style={{ fontSize: '0.9rem' }}>{event.details}</p>

                    <div style={{ marginTop: '1rem' }}>
                        <p style={{ marginBottom: '0.2rem' }}><strong>Coordinator:</strong> {event.coordinator}</p>
                        <p style={{ marginBottom: '0' }}><strong>Comms:</strong> {event.phone}</p>
                    </div>
                </div>
            )}

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <button
                    className="btn-secondary"
                    onClick={() => setShowDetails(!showDetails)}
                    style={{ marginTop: 0, flex: 1, padding: '0.8rem' }}
                >
                    {showDetails ? 'Hide Intel' : 'View Intel'}
                </button>

                <Link to={`/book/${event.id}`} style={{ flex: 1, textDecoration: 'none' }}>
                    <button
                        className="btn-primary"
                        style={{ width: '100%', padding: '1rem', opacity: isSoldOut ? 0.6 : 1 }}
                        disabled={isSoldOut}
                    >
                        {isSoldOut ? 'Sold Out' : 'Accept Mission'}
                    </button>
                </Link>
            </div>
        </div>
    );
};

export default MissionCard;
