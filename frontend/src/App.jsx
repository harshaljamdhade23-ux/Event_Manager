import { useEffect, useMemo, useState } from "react";

const configuredApiUrl = import.meta.env.VITE_API_URL || "http://localhost:8000";
const API_URL = (
  /^https?:\/\//i.test(configuredApiUrl)
    ? configuredApiUrl
    : `https://${configuredApiUrl}`
).replace(/\/$/, "");
const CATEGORIES = ["All", "AI", "Robotics", "Open Source"];

function Icon({ name, size = 20 }) {
  const paths = {
    arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
    back: <path d="m15 18-6-6 6-6" />,
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M16 3v4M8 3v4M3 11h18" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    hub: (
      <>
        <circle cx="12" cy="12" r="3" />
        <circle cx="5" cy="5" r="2" />
        <circle cx="19" cy="5" r="2" />
        <circle cx="5" cy="19" r="2" />
        <circle cx="19" cy="19" r="2" />
        <path d="m7 6.5 3 3m7-3-3 3m-7 8 3-3m7 3-3-3" />
      </>
    ),
    pin: (
      <>
        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </>
    ),
    seat: (
      <>
        <path d="M5 12V6a2 2 0 0 1 4 0v5h8V6a2 2 0 0 1 4 0v8a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-2Z" />
        <path d="M7 16v4m12-4v4" />
      </>
    ),
    spark: (
      <>
        <path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z" />
        <path d="m19 14 1 2.5 2.5 1-2.5 1L19 21l-1-2.5-2.5-1 2.5-1L19 14Z" />
      </>
    ),
    ticket: (
      <>
        <path d="M3 8a2 2 0 0 0 0 4v4a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-4a2 2 0 0 1 0-4V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2Z" />
        <path d="M13 5v2m0 4v2m0 4v2" />
      </>
    ),
    user: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M5 21a7 7 0 0 1 14 0" />
      </>
    ),
  };

  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

async function apiRequest(path, options = {}) {
  let response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
    });
  } catch {
    throw new Error(
      `Could not connect to the CampusConnect API at ${API_URL}. Check that the backend is running.`,
    );
  }

  const body = await response.json().catch(() => null);
  if (!response.ok) {
    const detail = body?.detail;
    if (detail === "DUPLICATE_REGISTRATION") {
      throw new Error("You’re already registered for this event.");
    }
    if (detail === "EVENT_FULL") {
      throw new Error("This event has just filled up. Try another event.");
    }
    throw new Error(
      typeof detail === "string"
        ? detail
        : `The request failed (${response.status}). Please try again.`,
    );
  }
  return body;
}

function categoryFor(title = "") {
  const normalized = title.toLowerCase();
  if (normalized.includes("robot")) return "Robotics";
  if (normalized.includes("open source")) return "Open Source";
  if (normalized.includes("ai")) return "AI";
  return "Campus";
}

function categoryIcon(category) {
  if (category === "Robotics") return "hub";
  if (category === "Open Source") return "ticket";
  return "spark";
}

function formatDate(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
  }).format(date);
}

function Header({ page, onNavigate }) {
  return (
    <header className="topbar">
      <nav className="nav-shell" aria-label="Primary navigation">
        <button className="brand" onClick={() => onNavigate("explore")}>
          <span className="brand-mark">
            <Icon name="hub" size={21} />
          </span>
          <span>CampusConnect</span>
        </button>
        <div className="nav-links">
          <button
            className={page === "explore" || page === "details" ? "active" : ""}
            aria-label="Explore events"
            onClick={() => onNavigate("explore")}
          >
            <span className="nav-label">Explore Events</span>
          </button>
          <button
            className={page === "registrations" ? "active" : ""}
            aria-label="My registrations"
            onClick={() => onNavigate("registrations")}
          >
            <span className="nav-label">My Registrations</span>
          </button>
        </div>
        <div className="user-pill">
          <span className="user-icon">
            <Icon name="user" size={16} />
          </span>
          <span>student1@campus.edu</span>
        </div>
      </nav>
    </header>
  );
}

function EventArtwork({ category }) {
  return (
    <div className={`event-art art-${category.toLowerCase().replace(" ", "-")}`}>
      <div className="art-glow" />
      <span className="art-orbit orbit-one" />
      <span className="art-orbit orbit-two" />
      <span className="art-icon">
        <Icon name={categoryIcon(category)} size={35} />
      </span>
      <span className="art-label">{category} / CAMPUS LIFE</span>
    </div>
  );
}

function EventCard({ event, onSelect }) {
  const category = categoryFor(event.title);
  const isOpen = event.status === "open";

  return (
    <article className="event-card">
      <button
        className="card-open"
        onClick={() => onSelect(event)}
        aria-label={`View details for ${event.title}`}
      >
        <EventArtwork category={category} />
        <div className="event-card-content">
          <div className="card-topline">
            <span className="category-label">{category}</span>
            <span className={`seat-badge ${isOpen ? "" : "full"}`}>
              {isOpen ? `${event.capacity} places total` : "Registration closed"}
            </span>
          </div>
          <h2>{event.title}</h2>
          <p className="card-description">
            Meet your campus community and make something worth sharing.
          </p>
          <span className="card-link">
            View details <Icon name="arrow" size={16} />
          </span>
        </div>
      </button>
    </article>
  );
}

function EventDetails({ event, details, loading, isRegistered, busy, onBack, onRegister }) {
  const remaining =
    details?.seats_left ??
    Math.max(0, (event?.capacity || 0) - (event?.booked_seats || 0));
  const canRegister =
    details?.status === "open" && remaining > 0 && !isRegistered && !busy;

  return (
    <main className="page-shell detail-shell">
      <button className="back-link" onClick={onBack}>
        <Icon name="back" size={18} /> Explore events
      </button>
      {event && (
        <>
          <section className="detail-hero">
            <EventArtwork category={categoryFor(event.title)} />
            <div className="detail-copy">
              <span className="category-label">
                {categoryFor(event.title)} event
              </span>
              <h1>{event.title}</h1>
              <p>
                Join fellow students for an engaging campus experience. Find
                your people, learn something new, and bring your ideas to life.
              </p>
            </div>
          </section>
          <div className="detail-grid">
            <section className="detail-panel">
              <h2>Event details</h2>
              <p className="muted-copy">
                Event information is provided by the organizer. Check back for
                updates and save your place while registration is open.
              </p>
              <div className="detail-facts">
                <div className="detail-fact">
                  <span className="fact-icon">
                    <Icon name="seat" />
                  </span>
                  <span>
                    <strong>
                      {loading ? "Checking availability…" : `${remaining} seats left`}
                    </strong>
                    <small>{event.capacity} total places</small>
                  </span>
                </div>
                <div className="detail-fact">
                  <span className="fact-icon">
                    <Icon name="calendar" />
                  </span>
                  <span>
                    <strong>Campus event</strong>
                    <small>Open to students</small>
                  </span>
                </div>
              </div>
            </section>
            <aside className="register-panel">
              <span className="panel-kicker">Save your spot</span>
              <h2>Be part of it.</h2>
              <p>
                Registration is free. Reserve a place and get ready to connect
                with your campus community.
              </p>
              {isRegistered ? (
                <div className="registered-state">
                  <Icon name="check" size={18} /> You’re registered
                </div>
              ) : (
                <button
                  className="button button-primary register-button"
                  disabled={!canRegister}
                  onClick={onRegister}
                >
                  {busy
                    ? "Registering…"
                    : remaining === 0 || details?.status !== "open"
                      ? "Registration closed"
                      : "Register now"}
                  {!busy && canRegister && <Icon name="arrow" size={17} />}
                </button>
              )}
              {loading && <p className="inline-hint">Checking event availability…</p>}
            </aside>
          </div>
        </>
      )}
    </main>
  );
}

function RegistrationCard({ registration, onSelect }) {
  const event = registration.events;
  if (!event) return null;

  return (
    <button className="registration-card" onClick={() => onSelect(event)}>
      <span className="registration-icon">
        <Icon name={categoryIcon(categoryFor(event.title))} size={22} />
      </span>
      <span className="registration-info">
        <strong>{event.title}</strong>
        <small>
          {registration.created_at
            ? `Registered ${formatDate(registration.created_at)}`
            : "Your place is confirmed"}
        </small>
      </span>
      <span className="registered-badge">
        <Icon name="check" size={14} /> Registered
      </span>
      <Icon name="arrow" size={18} />
    </button>
  );
}

function App() {
  const [page, setPage] = useState("explore");
  const [events, setEvents] = useState([]);
  const [eventsLoading, setEventsLoading] = useState(true);
  const [eventsError, setEventsError] = useState("");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [eventDetails, setEventDetails] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [detailsError, setDetailsError] = useState("");
  const [registrations, setRegistrations] = useState([]);
  const [registrationsLoading, setRegistrationsLoading] = useState(false);
  const [registrationsError, setRegistrationsError] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [registering, setRegistering] = useState(false);
  const [actionError, setActionError] = useState("");

  async function loadEvents() {
    setEventsLoading(true);
    setEventsError("");
    try {
      const data = await apiRequest("/api/events");
      setEvents(data);
    } catch (error) {
      setEventsError(error.message);
    } finally {
      setEventsLoading(false);
    }
  }

  async function loadRegistrations() {
    setRegistrationsLoading(true);
    setRegistrationsError("");
    try {
      const data = await apiRequest("/api/me/registrations");
      setRegistrations(data);
    } catch (error) {
      setRegistrationsError(error.message);
    } finally {
      setRegistrationsLoading(false);
    }
  }

  useEffect(() => {
    loadEvents();
    loadRegistrations();
  }, []);

  useEffect(() => {
    if (page === "registrations") loadRegistrations();
  }, [page]);

  const filteredEvents = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return events.filter((event) => {
      const matchesQuery = event.title.toLowerCase().includes(normalizedQuery);
      const matchesCategory =
        category === "All" || categoryFor(event.title) === category;
      return matchesQuery && matchesCategory;
    });
  }, [events, query, category]);

  const isRegistered = registrations.some(
    (registration) =>
      registration.events?.id === selectedEvent?.id,
  );

  async function openEvent(event) {
    setSelectedEvent(event);
    setEventDetails(null);
    setDetailsError("");
    setActionError("");
    setPage("details");
    setDetailsLoading(true);
    try {
      const details = await apiRequest(`/api/events/${event.id}`);
      setEventDetails(details);
    } catch (error) {
      setDetailsError(error.message);
    } finally {
      setDetailsLoading(false);
    }
  }

  async function registerForEvent() {
    if (!selectedEvent || registering) return;
    setRegistering(true);
    setActionError("");
    try {
      await apiRequest("/api/registrations", {
        method: "POST",
        body: JSON.stringify({ event_id: selectedEvent.id }),
      });
      setConfirmation(selectedEvent.title);
      setPage("registrations");
      await loadEvents();
    } catch (error) {
      setActionError(error.message);
      if (error.message.includes("filled up")) {
        try {
          setEventDetails(await apiRequest(`/api/events/${selectedEvent.id}`));
        } catch (refreshError) {
          setDetailsError(refreshError.message);
        }
      }
    } finally {
      setRegistering(false);
    }
  }

  function navigate(nextPage) {
    setActionError("");
    setPage(nextPage);
  }

  return (
    <>
      <Header page={page} onNavigate={navigate} />
      {page === "explore" && (
        <main className="page-shell">
          <section className="welcome">
            <div className="welcome-copy">
              <span className="eyebrow">
                <Icon name="spark" size={15} /> YOUR CAMPUS, YOUR COMMUNITY
              </span>
              <h1>
                Find your next
                <br />
                <span>campus experience.</span>
              </h1>
              <p>
                Discover hands-on workshops, tech talks, and student-led events
                happening across campus.
              </p>
            </div>
            <div className="welcome-art" aria-hidden="true">
              <div className="welcome-ring ring-one" />
              <div className="welcome-ring ring-two" />
              <span className="welcome-spark spark-one">✳</span>
              <span className="welcome-spark spark-two">✦</span>
              <span className="welcome-orb" />
              <span className="welcome-caption">GOOD THINGS HAPPEN HERE</span>
            </div>
          </section>

          <section className="events-section" aria-label="Explore campus events">
            <div className="section-heading">
              <div>
                <span className="section-kicker">MADE FOR YOUR CURIOSITY</span>
                <h2>Explore events</h2>
              </div>
              <span className="event-count">
                {eventsLoading
                  ? "Loading events…"
                  : `${filteredEvents.length} ${filteredEvents.length === 1 ? "event" : "events"}`}
              </span>
            </div>
            <div className="event-controls">
              <label className="search-box">
                <Icon name="search" size={19} />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search events"
                  aria-label="Search events"
                />
                <kbd>/</kbd>
              </label>
              <div className="category-filters" aria-label="Filter by category">
                {CATEGORIES.map((item) => (
                  <button
                    key={item}
                    className={category === item ? "filter-chip selected" : "filter-chip"}
                    onClick={() => setCategory(item)}
                    aria-pressed={category === item}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
            {eventsError && (
              <div className="notice error-notice" role="alert">
                <p>{eventsError}</p>
                <button className="text-button" onClick={loadEvents}>
                  Try again
                </button>
              </div>
            )}
            {eventsLoading ? (
              <div className="loading-grid" aria-label="Loading events">
                {[1, 2, 3].map((item) => (
                  <div className="skeleton-card" key={item} />
                ))}
              </div>
            ) : !eventsError && filteredEvents.length > 0 ? (
              <div className="event-grid">
                {filteredEvents.map((event) => (
                  <EventCard key={event.id} event={event} onSelect={openEvent} />
                ))}
              </div>
            ) : !eventsError ? (
              <div className="empty-state">
                <span className="empty-icon">
                  <Icon name="search" size={24} />
                </span>
                <h3>No events found</h3>
                <p>Try a different search or choose another category.</p>
                <button
                  className="button button-subtle"
                  onClick={() => {
                    setQuery("");
                    setCategory("All");
                  }}
                >
                  Clear filters
                </button>
              </div>
            ) : null}
          </section>
        </main>
      )}
      {page === "details" && (
        <>
          <EventDetails
            event={selectedEvent}
            details={eventDetails}
            loading={detailsLoading}
            isRegistered={isRegistered}
            busy={registering}
            onBack={() => navigate("explore")}
            onRegister={registerForEvent}
          />
          {(detailsError || actionError) && (
            <div className="floating-error" role="alert">
              {actionError || detailsError}
            </div>
          )}
        </>
      )}
      {page === "registrations" && (
        <main className="page-shell registrations-shell">
          <div className="registration-heading">
            <span className="eyebrow">
              <Icon name="ticket" size={15} /> YOUR CAMPUS PLANS
            </span>
            <h1>My registrations</h1>
            <p>Your next great campus experience is on the calendar.</p>
          </div>
          {confirmation && (
            <section className="confirmation-card" aria-live="polite">
              <span className="confirmation-icon">
                <Icon name="check" size={27} />
              </span>
              <div>
                <span className="confirmed-label">YOU’RE CONFIRMED</span>
                <h2>You’re registered for {confirmation}!</h2>
                <p>Your place is saved. We’ll see you there.</p>
              </div>
              <button
                className="confirmation-close"
                onClick={() => setConfirmation("")}
                aria-label="Dismiss confirmation"
              >
                ×
              </button>
            </section>
          )}
          <section className="registration-list-section">
            <div className="section-heading">
              <div>
                <span className="section-kicker">ALL IN ONE PLACE</span>
                <h2>Your registered events</h2>
              </div>
              {!registrationsLoading && !registrationsError && (
                <span className="event-count">
                  {registrations.length}{" "}
                  {registrations.length === 1 ? "registration" : "registrations"}
                </span>
              )}
            </div>
            {registrationsError && (
              <div className="notice error-notice" role="alert">
                <p>{registrationsError}</p>
                <button className="text-button" onClick={loadRegistrations}>
                  Try again
                </button>
              </div>
            )}
            {registrationsLoading ? (
              <div className="registration-loading" />
            ) : registrations.length > 0 ? (
              <div className="registration-list">
                {registrations.map((registration) => (
                  <RegistrationCard
                    key={registration.id}
                    registration={registration}
                    onSelect={openEvent}
                  />
                ))}
              </div>
            ) : !registrationsError ? (
              <div className="empty-state">
                <span className="empty-icon">
                  <Icon name="ticket" size={24} />
                </span>
                <h3>No registrations yet</h3>
                <p>There’s something happening on campus. Find an event to join.</p>
                <button
                  className="button button-primary"
                  onClick={() => navigate("explore")}
                >
                  Explore events <Icon name="arrow" size={17} />
                </button>
              </div>
            ) : null}
          </section>
        </main>
      )}
      <footer className="site-footer">
        <span className="footer-brand">
          <Icon name="hub" size={17} /> CampusConnect
        </span>
        <span>Find your people. Find your next thing.</span>
      </footer>
    </>
  );
}

export default App;
