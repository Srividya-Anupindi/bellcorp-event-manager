const router = require("express").Router();

let registrations = [];

// REGISTER FOR EVENT
router.post("/", (req, res) => {
  const { userId, eventId } = req.body;

  const alreadyRegistered = registrations.find(
    r => r.userId === userId && r.eventId === eventId
  );

  if (alreadyRegistered) {
    return res.json({ message: "Already registered" });
  }

  registrations.push({ userId, eventId });

  res.json({ message: "Registered successfully" });
});

module.exports = router;
