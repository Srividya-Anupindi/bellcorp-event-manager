const router = require("express").Router();

let events = [
  {
    id: 1,
    name: "Tech Conference",
    location: "Chennai",
    date: "2026-03-10",
    category: "Technology",
    capacity: 50
  },
  {
    id: 2,
    name: "Music Fest",
    location: "Bangalore",
    date: "2026-04-05",
    category: "Music",
    capacity: 100
  }
];

// GET EVENTS
router.get("/", (req, res) => {
  res.json(events);
});

module.exports = router;
