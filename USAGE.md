# USAGE

Once the application is running (via `npm run dev` or a production build), open your browser to `http://localhost:3000`.

## Dashboard (`/`)

The home page shows all your smart home devices grouped by room.

- **Room filter dropdown** – Select a single room to view only its devices, or leave it on “All Rooms”.
- **Device cards** – Each card displays the device name, type icon, and an on/off toggle switch. The toggle immediately turns the device on or off.
- **Online indicator** – The header bar shows how many devices are currently on.
- **Loading & error states** – Skeleton placeholders appear while data is loading. If an error occurs, a “Try again” button is shown.

## Device Page (`/devices/:id`)

Click a device card on the dashboard to navigate here. You’ll see:
- A breadcrumb link back to the dashboard.
- Detailed device information (name, room, type).
- A large **Power** toggle switch to control the device state.
- If a device ID is invalid, a “Device not found” message is displayed.

## Room Page (`/rooms/:id`)

Click a room section title or navigate directly to `/rooms/:id`. This page provides:
- Room name and summary statistics (total devices, online count, offline count).
- A list of all devices in that room, each with a toggle switch.
- A “Back to Dashboard” link.

## Light / Dark Mode

The interface automatically adapts to your operating system’s light/dark preference. (A manual toggle may be provided in the application header; behaviour depends on your configuration.)

## Seeded Demo Data

The project includes a set of demo rooms and devices (defined in `server/data/`). This data is loaded when the app starts, so you can explore the UI immediately without having to set up real IoT hardware.