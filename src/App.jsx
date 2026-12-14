import {useEffect, useState} from 'react';
import BookingForm from './BookingForm.jsx';
import MyBookingsView from './MyBookingsView.jsx';
import RoomsView from './RoomsView.jsx';
import {DEFAULT_ROOMS_DATE} from './utils/date.js';

const TABS = [
  {id: 'book', label: 'Đặt phòng', hash: '#dat-phong'},
  {id: 'rooms', label: 'Phòng họp', hash: '#phong-hop'},
  {id: 'my-bookings', label: 'Lịch của tôi', hash: '#lich-cua-toi'},
];

function getInitialTab() {
  const found = TABS.find((tab) => tab.hash === window.location.hash);
  return found ? found.id : 'book';
}

export default function App() {
  const [activeTab, setActiveTab] = useState(getInitialTab);
  const [selectedRoomsDate, setSelectedRoomsDate] = useState(DEFAULT_ROOMS_DATE);
  const [bookingPrefill, setBookingPrefill] = useState(null);

  useEffect(() => {
    const handleHashChange = () => {
      const found = TABS.find((tab) => tab.hash === window.location.hash);
      if (found) setActiveTab(found.id);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (tabId) => {
    setActiveTab(tabId);
    const tab = TABS.find((item) => item.id === tabId);
    if (tab && window.location.hash !== tab.hash) {
      window.history.replaceState(null, '', tab.hash);
    }
  };

  const handleBookRoom = (roomId, date) => {
    setBookingPrefill({roomId, date, _ts: Date.now()});
    navigate('book');
  };

  return (
    <div className="app-shell">
      <header className="top-nav">
        <div className="top-nav-inner">
          <span className="brand-title">Đặt phòng họp</span>
          <nav className="nav-links" aria-label="Điều hướng chính">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`nav-link ${activeTab === tab.id ? 'is-active' : ''}`}
                aria-current={activeTab === tab.id ? 'page' : undefined}
                onClick={() => navigate(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="main-content">
        {activeTab === 'book' && <BookingForm prefill={bookingPrefill} />}
        {activeTab === 'rooms' && (
          <RoomsView
            selectedDate={selectedRoomsDate}
            onDateChange={setSelectedRoomsDate}
            onBookRoom={handleBookRoom}
          />
        )}
        {activeTab === 'my-bookings' && <MyBookingsView />}
      </main>
    </div>
  );
}
