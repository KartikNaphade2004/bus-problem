const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());
// Assuming frontend is served from another port (e.g., 8080 or 3000)

/**
 * Generates the MINIMUM boarding time sequence (Back-to-Front).
 * The logic is to sort passengers so those with seats farther back board first.
 * For this simplified example, we'll sort primarily by ROW (reverse alphabetical)
 * and secondarily by SEAT NUMBER (ascending).
 * * @param {Array} bookings - Array of booking objects, e.g., [{ Booking_ID: 'B101', Seats: 'A1,A2' }, ...]
 * @returns {Array} - The sorted sequence, e.g., [{ Seq: 1, Booking_ID: 'B101' }, ...]
 */
function generateMinBoardingSequence(bookings) {
  let seatMappings = [];

  // Flatten the bookings to individual seats and assign a sorting value
  bookings.forEach(b => {
    const seatsValue = Array.isArray(b.Seats) ? b.Seats.join(',') : b.Seats;
    const seats = String(seatsValue || '')
      .split(",")
      .map(s => s.trim().toUpperCase())
      .filter(Boolean);
    
    // Find the farthest seat for each booking to determine the boarding priority
    const seatRanks = seats.map(s => {
      // Split into Row (e.g., 'A') and Number (e.g., '1')
      const match = s.match(/([A-Z]+)(\d+)/);
      if (!match) return null;
      
      const row = match[1];
      const number = parseInt(match[2]);
      
      // Calculate a rank: Farthest back row gets a high rank.
      // Use charCodeAt to assign an ascending value (A=65, B=66, etc.)
      const rowValue = row.charCodeAt(0); 
      
      // We want to sort REVERSE ALPHABETICAL (D > C > B > A). 
      // Farthest row has the highest rowValue, which is good.
      return { seat: s, rowValue, number };
    }).filter(s => s !== null);

    // Get the seat with the HIGHEST rowValue (farthest back) for the booking's priority
    if (seatRanks.length > 0) {
        // Find the maximum row value (back-most row)
        const maxRowValue = Math.max(...seatRanks.map(r => r.rowValue));
        
        // Find the seat with the highest row value, then the lowest seat number (window priority)
        const prioritySeat = seatRanks
            .filter(r => r.rowValue === maxRowValue)
            .sort((a, b) => a.number - b.number)[0];
            
        seatMappings.push({
            Booking_ID: b.Booking_ID,
            priorityRowValue: prioritySeat.rowValue,
            prioritySeatNumber: prioritySeat.number 
        });
    }
  });

  // Sort: 
  // 1. Primary: Descending Row Value (Back rows first: Z > A)
  // 2. Secondary: Ascending Seat Number (Window seats first: 1 < 4)
  seatMappings.sort((a, b) => {
    if (b.priorityRowValue !== a.priorityRowValue) {
      return b.priorityRowValue - a.priorityRowValue; // Back rows first
    }
    return a.prioritySeatNumber - b.prioritySeatNumber; // Window seats first
  });

  // Assign sequence numbers
  return seatMappings.map((r, i) => ({ Seq: i + 1, Booking_ID: r.Booking_ID }));
}

// API endpoint is updated to /min
app.post("/api/boarding-sequence/min", (req, res) => {
  const bookings = req.body.bookings;
  if (!bookings || !Array.isArray(bookings)) return res.status(400).send({ error: "Invalid bookings data provided. Expected array." });

  const sequence = generateMinBoardingSequence(bookings);
  res.json(sequence);
});

// Simple health and root routes for convenience
app.get('/', (_req, res) => {
  res.send('Backend is running. POST bookings to /api/boarding-sequence/min');
});

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`🚍 Server running on http://localhost:${PORT}`));