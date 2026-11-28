# EventPulse — Event Management & Registration Portal

A modern, responsive full-stack **Event Management Portal** developed with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS**.

---

## 🌟 Key Features

### 1. Participant / Public Portal
- **Interactive Event Discovery**:
  - Filter events by categories (*Technology, Design, Business, Workshop, Networking, AI & Data*).
  - Search in real-time across titles, speaker names, locations, and descriptions.
  - Mode filter: View *All Modes*, *In-Person*, or *Virtual Webcast* events.
- **Dynamic Event Cards**:
  - High-res cover images and category tags.
  - Live capacity gauge (e.g. *184 / 250 registered*) that turns color-coded as events fill up.
  - Real-time "Sold Out" and "Draft" badge handling.
- **Detailed Event View**:
  - Full agenda overview, speaker biography, venue details, and live stream links.
- **Participant Registration System**:
  - Quick registration modal with full name, email, phone, organization, and ticket pass selector.
  - **Validation & Duplicate Protection**: Automatically validates required fields, email format, capacity limits, and blocks duplicate registrations with the same email.
  - **Digital Ticket Pass & Confetti**: Confetti celebration upon registration and generation of a digital event access pass with unique Ticket ID and printable format.
- **My Tickets**:
  - Participants can look up all their registered events using their email address, view details, print passes, or cancel tickets (which immediately returns capacity back to the event).

---

### 2. Administrator Dashboard
- **Real-Time Analytics & Key Metrics**:
  - Total Events count.
  - Total Registrations count & tickets reserved.
  - Total Capacity across events.
  - Average Capacity Fill Rate (%).
- **Full Event CRUD**:
  - **Create Event**: Add new event with title, description, category, date, time, physical venue, virtual stream link, max capacity, banner image preset selector, and speaker info.
  - **Update / Edit Event**: Modify any event details, adjust capacity, or update status (*published*, *draft*, *completed*, *cancelled*).
  - **Delete Event**: Permanent deletion with a safe confirmation dialog (also removes associated registrations).
- **Attendee & Registration Management**:
  - View all registrations in a dedicated table.
  - Search attendees by name or email.
  - Filter attendees by specific event.
  - **Export to CSV**: Download attendee roster into a `.csv` spreadsheet with one click.
  - **Revoke / Cancel Registration**: Cancel a participant's ticket and automatically restore available capacity.
- **One-Click Demo Reset**:
  - Reset button in the top navigation to restore initial rich sample events and registrations at any time.

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ (tested with v22)
- npm or yarn

### Installation & Run

1. Navigate to the project directory:
   ```bash
   cd event-management-portal
   ```

2. Install dependencies (if not already installed):
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your web browser.

---

## 🛠 Project Structure

```
event-management-portal/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── events/
│   │   │   │   ├── [id]/route.ts    # GET, PUT, DELETE single event
│   │   │   │   └── route.ts         # GET all events, POST create event
│   │   │   ├── registrations/
│   │   │   │   ├── [id]/route.ts    # DELETE cancel registration
│   │   │   │   └── route.ts         # GET registrations, POST new registration
│   │   │   └── reset/route.ts       # POST reset to initial seed data
│   │   ├── globals.css              # Tailwind CSS imports and theme variables
│   │   ├── layout.tsx               # Root layout and portal metadata
│   │   └── page.tsx                 # Main view with Participant & Admin switcher
│   ├── components/
│   │   ├── AdminDashboard.tsx       # Admin metrics, CRUD table, CSV export
│   │   ├── EventCard.tsx            # Event display card with live capacity bar
│   │   ├── EventDetailModal.tsx     # Full modal view of event synopsis & speaker
│   │   ├── EventFormModal.tsx       # Create & Edit Event modal with preset banners
│   │   ├── MyTicketsModal.tsx       # Participant email lookup for registered tickets
│   │   ├── Navbar.tsx               # Top header with role switcher & demo reset
│   │   └── RegistrationModal.tsx    # Participant registration form & digital pass
│   └── lib/
│       ├── db.ts                    # File-based JSON store with in-memory sync
│       ├── seed-data.ts             # Initial curated tech & business events
│       └── types.ts                 # TypeScript interfaces for Events and Registrations
├── data/
│   └── db.json                      # Persistent JSON storage for events and registrations
└── package.json
```

---

## 🔌 API Endpoints Reference

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/events` | List events (supports `?category=`, `?search=`, `?status=`) |
| `POST` | `/api/events` | Create a new event |
| `GET` | `/api/events/:id` | Get details for an individual event |
| `PUT` | `/api/events/:id` | Update an existing event |
| `DELETE` | `/api/events/:id` | Delete an event and its registrations |
| `GET` | `/api/registrations` | List registrations (supports `?eventId=`, `?email=`) |
| `POST` | `/api/registrations` | Register a participant (with capacity check & duplicate prevention) |
| `DELETE` | `/api/registrations/:id`| Cancel / revoke a registration and restore capacity |
| `POST` | `/api/reset` | Reset storage to default initial seed events |
