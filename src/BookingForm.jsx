import {useEffect, useState} from 'react';
import {CURRENT_USER, DEFAULT_BOOKING_DATE, formatDateVN} from './utils/date.js';

const createEmptyForm = (prefill) => ({
  roomId: prefill?.roomId ? String(prefill.roomId) : '1',
  owner: CURRENT_USER,
  title: '',
  date: prefill?.date || DEFAULT_BOOKING_DATE,
  startTime: '09:00',
  endTime: '10:00',
});

export default function BookingForm({prefill}) {
  const [rooms, setRooms] = useState([]);
  const [form, setForm] = useState(() => createEmptyForm(prefill));
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetch('/api/rooms')
      .then((response) => response.json())
      .then((data) => {
        setRooms(data);
        if (data.length > 0 && !prefill?.roomId) {
          setForm((prev) => ({
            ...prev,
            roomId: prev.roomId || String(data[0].id),
          }));
        }
      })
      .catch(() => {
        setIsError(true);
        setMessage('Không thể tải danh sách phòng họp');
      });
  }, []);

  useEffect(() => {
    if (prefill) {
      setForm((prev) => ({
        ...prev,
        roomId: prefill.roomId ? String(prefill.roomId) : prev.roomId,
        date: prefill.date || prev.date,
      }));
      setMessage('');
      setIsError(false);
    }
  }, [prefill]);

  const field = (name) => ({
    value: form[name],
    onChange: (event) => setForm({...form, [name]: event.target.value}),
  });

  const submit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setMessage('');
    setIsError(false);
    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: {'content-type': 'application/json'},
        body: JSON.stringify(form),
      });
      const result = await response.json();
      if (response.ok) {
        setIsError(false);
        setMessage('Đã đặt phòng');
        setForm((prev) => ({...prev, title: ''}));
      } else {
        setIsError(true);
        setMessage(result.error || 'Không thể đặt phòng');
      }
    } catch {
      setIsError(true);
      setMessage('Không thể kết nối đến máy chủ');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="page-section">
      <h1 className="page-title">Đặt phòng</h1>
      <div className="card form-card">
        <form onSubmit={submit} className="booking-form">
          <label className="form-field">
            <span>Phòng</span>
            <select {...field('roomId')}>
              {rooms.map((room) => (
                <option key={room.id} value={room.id}>
                  {room.name}
                </option>
              ))}
            </select>
          </label>

          <label className="form-field">
            <span>Nội dung</span>
            <input
              type="text"
              placeholder="Nhập nội dung cuộc họp"
              {...field('title')}
            />
          </label>

          <label className="form-field">
            <span>Ngày</span>
            <span className="date-input-box">
              <span className="date-input-display">{formatDateVN(form.date)}</span>
              <input
                type="date"
                className="date-input-native"
                aria-label="Ngày"
                value={form.date}
                onChange={(event) => {
                  if (event.target.value) {
                    setForm({...form, date: event.target.value});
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
            </span>
          </label>

          <div className="time-row">
            <label className="form-field">
              <span>Từ</span>
              <input type="time" {...field('startTime')} />
            </label>

            <label className="form-field">
              <span>Đến</span>
              <input type="time" {...field('endTime')} />
            </label>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? 'Đang đặt...' : 'Đặt phòng'}
            </button>
          </div>

          {message && (
            <p className={`form-message ${isError ? 'is-error' : 'is-success'}`} role="status">
              {message}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
