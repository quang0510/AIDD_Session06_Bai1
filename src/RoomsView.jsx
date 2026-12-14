import {useEffect, useState} from 'react';
import {formatDateVN} from './utils/date.js';

export default function RoomsView({selectedDate, onDateChange, onBookRoom}) {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError('');

    fetch(`/api/rooms?date=${encodeURIComponent(selectedDate)}`)
      .then((response) => {
        if (!response.ok) throw new Error('Không thể tải danh sách phòng họp');
        return response.json();
      })
      .then((data) => {
        if (!cancelled) {
          setRooms(data);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError('Không thể tải danh sách phòng họp');
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [selectedDate]);

  return (
    <section className="page-section">
      <h1 className="page-title">Phòng họp</h1>

      <div className="toolbar">
        <label className="date-pill">
          <span className="date-pill-text">Ngày: {formatDateVN(selectedDate)}</span>
          <input
            type="date"
            className="date-input-native"
            aria-label="Chọn ngày xem phòng họp"
            value={selectedDate}
            onChange={(event) => {
              if (event.target.value) {
                onDateChange(event.target.value);
              }
            }}
            onClick={(event) => {
              try {
                event.currentTarget.showPicker?.();
              } catch {
                // Ignore browsers that restrict programmatic showPicker
              }
            }}
          />
        </label>
      </div>

      {error && (
        <p className="feedback-error" role="alert">
          {error}
        </p>
      )}

      {loading ? (
        <p className="empty-state">Đang tải danh sách phòng họp...</p>
      ) : (
        <div className="card-grid">
          {rooms.map((room) => {
            const activeBookings = Array.isArray(room.bookings) ? room.bookings : [];
            return (
              <article key={room.id} className="card room-card">
                <h2 className="card-title">{room.name}</h2>
                <p className="card-meta">Sức chứa: {room.capacity} người</p>

                <div className="room-slots">
                  {activeBookings.length > 0 ? (
                    activeBookings.map((slot) => (
                      <p key={slot.id} className="room-slot">
                        {slot.startTime}–{slot.endTime} đã đặt
                      </p>
                    ))
                  ) : (
                    <p className="room-slot room-slot-empty">Còn trống cả ngày</p>
                  )}
                </div>

                <div className="card-actions">
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => onBookRoom(room.id, selectedDate)}
                  >
                    Đặt phòng này
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
